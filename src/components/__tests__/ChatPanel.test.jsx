// CRITICAL regression guard (eng-review iron rule): the send→reply round-trip,
// retries and error handling must keep working. If these fail, the live demo is
// broken. The Firebase assistant itself is mocked; its pure parts are tested in
// src/lib/__tests__/assistant.test.js.
import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ChatPanel from '../ChatPanel';
import { askAssistant } from '../../lib/assistant';

vi.mock('../../lib/assistant', () => ({ askAssistant: vi.fn() }));

const typeAndSend = async (user, text) => {
    await user.type(screen.getByPlaceholderText(/ask about the work/i), text);
    await user.click(screen.getByRole('button', { name: /send message/i }));
};

describe('ChatPanel (regression guard)', () => {
    beforeEach(() => {
        vi.restoreAllMocks();
        askAssistant.mockReset();
        localStorage.clear();
    });

    it('renders the welcome message when opened with no history', () => {
        render(<ChatPanel isOpen={true} onClose={() => {}} />);
        expect(screen.getByText(/ask me anything about his experience/i)).toBeInTheDocument();
    });

    it('picks up a saved conversation after a reload, and survives unreadable history', () => {
        const saved = [{ id: 1, sender: 'user', text: 'Earlier question' }];
        localStorage.setItem('chat_messages', JSON.stringify(saved));
        const { unmount } = render(<ChatPanel isOpen={true} onClose={() => {}} />);
        expect(screen.getByText('Earlier question')).toBeInTheDocument();
        expect(JSON.parse(localStorage.getItem('chat_messages'))).toEqual(saved);
        unmount();

        localStorage.setItem('chat_messages', '{not json');
        render(<ChatPanel isOpen={true} onClose={() => {}} />);
        expect(screen.getByText(/ask me anything about his experience/i)).toBeInTheDocument();
    });

    it('completes a send→reply round-trip and persists to localStorage', async () => {
        const user = userEvent.setup();
        askAssistant.mockResolvedValue({ text: 'He led the AI Foundry.', actions: [] });

        render(<ChatPanel isOpen={true} onClose={() => {}} />);
        await typeAndSend(user, 'What did Ashwin build?');

        expect(await screen.findByText('What did Ashwin build?')).toBeInTheDocument();
        expect(await screen.findByText(/He led the AI Foundry\./)).toBeInTheDocument();

        const stored = JSON.parse(localStorage.getItem('chat_messages'));
        expect(stored.map((m) => m.sender)).toEqual(['bot', 'user', 'bot']);

        // Called with the conversation so far (the welcome) and the new text
        expect(askAssistant).toHaveBeenCalledTimes(1);
        const [prior, text] = askAssistant.mock.calls[0];
        expect(text).toBe('What did Ashwin build?');
        expect(prior.map((m) => m.sender)).toEqual(['bot']);
    });

    it('recovers when a retry succeeds', async () => {
        const user = userEvent.setup();
        vi.useFakeTimers({ shouldAdvanceTime: true });
        askAssistant.mockRejectedValueOnce(new Error('boom')).mockResolvedValue({ text: 'Second try worked.', actions: [] });

        render(<ChatPanel isOpen={true} onClose={() => {}} />);
        await typeAndSend(user, 'hello');

        expect(await screen.findByText('Second try worked.', {}, { timeout: 5000 })).toBeInTheDocument();
        expect(askAssistant).toHaveBeenCalledTimes(2);
        // The user's message is shown once, not once per attempt
        expect(screen.getAllByText('hello')).toHaveLength(1);
        vi.useRealTimers();
    });

    it('renders a user-visible error after retries are exhausted (no silent hang)', async () => {
        const user = userEvent.setup();
        vi.useFakeTimers({ shouldAdvanceTime: true });
        askAssistant.mockRejectedValue(new Error('unavailable'));

        render(<ChatPanel isOpen={true} onClose={() => {}} />);
        await typeAndSend(user, 'hello');

        // 1 initial + 2 retries with backoff
        await waitFor(
            () => expect(screen.getByText(/having trouble connecting/i)).toBeInTheDocument(),
            { timeout: 10000 }
        );
        expect(askAssistant).toHaveBeenCalledTimes(3);
        vi.useRealTimers();
    });

    it('sends a suggested question, then puts the suggestions away', async () => {
        const user = userEvent.setup();
        askAssistant.mockResolvedValue({ text: 'By rebuilding paid apps.', actions: [] });

        render(<ChatPanel isOpen={true} onClose={() => {}} />);
        const group = screen.getByRole('group', { name: 'Suggested questions' });
        await user.click(within(group).getByRole('button', { name: /cut software costs/i }));

        expect(await screen.findByText('By rebuilding paid apps.')).toBeInTheDocument();
        expect(askAssistant.mock.calls[0][1]).toMatch(/cut software costs/i);
        expect(screen.queryByRole('group', { name: 'Suggested questions' })).toBeNull();
    });

    it('opens a case study from its button, and by itself only when asked to', async () => {
        const user = userEvent.setup();
        const opened = vi.fn();
        const onOpen = (e) => opened(e.detail);
        window.addEventListener('open-case-study', onOpen);
        const show = (place, openNow) => ({ text: 'Here.', actions: [{ type: 'show', place, openNow }] });
        askAssistant
            .mockResolvedValueOnce(show('demand-forecasting', false))
            .mockResolvedValueOnce(show('gm-portal', true));

        render(<ChatPanel isOpen={true} onClose={() => {}} />);
        await typeAndSend(user, 'What is the forecasting work?');
        const button = await screen.findByRole('button', { name: 'Case study: Demand forecasting' });
        expect(opened).not.toHaveBeenCalled();
        await user.click(button);
        expect(opened.mock.calls).toEqual([['demand-forecasting']]);

        await typeAndSend(user, 'Show me the portal');
        await waitFor(() => expect(opened).toHaveBeenLastCalledWith('gm-portal'));
        window.removeEventListener('open-case-study', onOpen);
    });

    it('does not open anything if the chat was closed while waiting', async () => {
        const user = userEvent.setup();
        const opened = vi.fn();
        window.addEventListener('open-case-study', opened);
        let answer;
        askAssistant.mockReturnValue(new Promise((resolve) => (answer = resolve)));

        const { rerender } = render(<ChatPanel isOpen={true} onClose={() => {}} />);
        await typeAndSend(user, 'Show me the portal');
        rerender(<ChatPanel isOpen={false} onClose={() => {}} />);
        answer({ text: 'Here.', actions: [{ type: 'show', place: 'gm-portal', openNow: true }] });
        await waitFor(() => expect(JSON.parse(localStorage.getItem('chat_messages'))).toHaveLength(3));
        expect(opened).not.toHaveBeenCalled();
        window.removeEventListener('open-case-study', opened);
    });

    it('shows an email draft whose edits reach the mail link and are saved', async () => {
        const user = userEvent.setup();
        askAssistant.mockResolvedValue({
            text: 'Your draft is below.',
            actions: [{ type: 'email', subject: 'Data role', body: 'Hi Ashwin' }],
        });

        render(<ChatPanel isOpen={true} onClose={() => {}} />);
        await typeAndSend(user, 'Help me write to him');
        await user.type(await screen.findByLabelText('Message'), ', are you free?');

        expect(screen.getByRole('link', { name: 'Open in my email' })).toHaveAttribute(
            'href',
            'mailto:vinomashwin@gmail.com?subject=Data%20role&body=Hi%20Ashwin%2C%20are%20you%20free%3F'
        );
        expect(screen.getByText('Nothing is sent until you send it.')).toBeInTheDocument();
        const stored = JSON.parse(localStorage.getItem('chat_messages'));
        expect(stored.at(-1).actions[0].body).toBe('Hi Ashwin, are you free?');
    });

    it('clears the conversation and starts over', async () => {
        const user = userEvent.setup();
        askAssistant.mockResolvedValue({ text: 'First answer.', actions: [] });

        render(<ChatPanel isOpen={true} onClose={() => {}} />);
        expect(screen.queryByRole('button', { name: 'Clear chat' })).toBeNull();
        await typeAndSend(user, 'First question');
        await screen.findByText('First answer.');
        await user.click(screen.getByRole('button', { name: 'Clear chat' }));

        expect(screen.queryByText('First question')).toBeNull();
        expect(screen.getByText(/ask me anything about his experience/i)).toBeInTheDocument();
        expect(screen.getByRole('group', { name: 'Suggested questions' })).toBeInTheDocument();
        expect(screen.queryByRole('button', { name: 'Clear chat' })).toBeNull();
        expect(localStorage.getItem('chat_messages')).toBeNull();

        // The assistant doesn't get the old conversation either
        await typeAndSend(user, 'Second question');
        await waitFor(() => expect(askAssistant).toHaveBeenCalledTimes(2));
        expect(askAssistant.mock.calls[1][0].map((m) => m.sender)).toEqual(['bot']);
    });

    it('drops a reply that arrives after the chat was cleared', async () => {
        const user = userEvent.setup();
        const answers = [];
        askAssistant.mockImplementation(() => new Promise((resolve) => answers.push(resolve)));

        render(<ChatPanel isOpen={true} onClose={() => {}} />);
        await typeAndSend(user, 'Old question');
        await user.click(screen.getByRole('button', { name: 'Clear chat' }));
        await typeAndSend(user, 'New question');
        await act(async () => answers[0]({ text: 'Old answer.', actions: [] }));
        expect(screen.queryByText('Old answer.')).toBeNull();
        expect(screen.getByText('Thinking…')).toBeInTheDocument();

        await act(async () => answers[1]({ text: 'New answer.', actions: [] }));
        expect(screen.getByText('New answer.')).toBeInTheDocument();
        const stored = JSON.parse(localStorage.getItem('chat_messages'));
        expect(stored.map((m) => m.text).slice(1)).toEqual(['New question', 'New answer.']);
    });

    it('renders nothing when isOpen is false', () => {
        const { container } = render(<ChatPanel isOpen={false} onClose={() => {}} />);
        expect(container.querySelector('input')).toBeNull();
    });
});
