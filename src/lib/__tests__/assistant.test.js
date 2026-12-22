import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';
import { initializeApp } from 'firebase/app';
import { askAssistant, buildSystemInstruction, toChatHistory } from '../assistant';
import { getFirebaseApp } from '../firebase';
import { dineBrands, earlierExperience, featuredWork, moreWork, numbers, softwareSavings } from '../../data/profile';

// The Firebase SDK is never reached by these pure helpers.
vi.mock('../firebase', () => ({ getFirebaseApp: vi.fn() }));

describe('buildSystemInstruction', () => {
    it('grounds the model in every role and project shown on the page', () => {
        const prompt = buildSystemInstruction();
        for (const r of dineBrands.roles) expect(prompt).toContain(`${r.period}: ${r.role}`);
        for (const e of earlierExperience) expect(prompt).toContain(e.company);
        for (const w of featuredWork) expect(prompt).toContain(w.story);
        for (const w of moreWork) expect(prompt).toContain(w.metric);
        for (const n of numbers) expect(prompt).toContain(n.text);
        expect(prompt).toContain(`off the software bill so far: ${softwareSavings}`);
        expect(prompt).toContain('the recommendation engine project won a 2024 CIO 100 Award');
        expect(prompt).not.toMatch(/undefined|\[object/);
        expect(prompt).toMatch(/ONLY the facts below/);
    });
});

describe('toChatHistory', () => {
    const msg = (sender, text, extra = {}) => ({ sender, text, ...extra });

    it('maps senders to roles and drops the welcome and error bubbles', () => {
        const history = toChatHistory([
            msg('bot', 'Hi!', { isWelcome: true }),
            msg('user', 'Where does he work?'),
            msg('bot', 'Dine Brands.'),
            msg('user', 'And before?'),
            msg('bot', 'Sorry, trouble connecting', { isError: true }),
        ]);
        expect(history).toEqual([
            { role: 'user', parts: [{ text: 'Where does he work?' }] },
            { role: 'model', parts: [{ text: 'Dine Brands.' }] },
            { role: 'user', parts: [{ text: 'And before?' }] },
        ]);
    });

    it('starts on a user turn even for histories saved before the welcome flag existed', () => {
        const history = toChatHistory([msg('bot', 'Hi!'), msg('user', 'Q'), msg('bot', 'A')]);
        expect(history[0].role).toBe('user');
        expect(history).toHaveLength(2);
    });

    it('keeps only the most recent turns', () => {
        const many = Array.from({ length: 50 }, (_, i) => msg(i % 2 ? 'bot' : 'user', `m${i}`));
        const history = toChatHistory(many);
        expect(history.length).toBeLessThanOrEqual(20);
        expect(history.at(-1).parts[0].text).toBe('m49');
        expect(history[0].role).toBe('user');
    });

    it('returns nothing before the first visitor message', () => {
        expect(toChatHistory([msg('bot', 'Hi!', { isWelcome: true })])).toEqual([]);
    });
});

// Runs the real Firebase SDK against canned Gemini responses.
describe('askAssistant', () => {
    const respond = (parts) => ({
        ok: true,
        json: async () => ({ candidates: [{ content: { role: 'model', parts }, finishReason: 'STOP' }] }),
    });
    let fetchMock;

    beforeEach(() => {
        getFirebaseApp.mockResolvedValue(
            initializeApp({ apiKey: 'test', projectId: 'test', appId: 'test' }, `test-${Math.random()}`)
        );
        fetchMock = vi.fn();
        vi.stubGlobal('fetch', fetchMock);
    });
    afterEach(() => vi.unstubAllGlobals());

    it('runs the tools Gemini asks for and returns their cards with the reply', async () => {
        fetchMock
            .mockResolvedValueOnce(
                respond([
                    { functionCall: { name: 'show_work', args: { place: 'gm-portal', open_now: true } } },
                    { functionCall: { name: 'draft_email', args: { subject: 'Hello', message: 'Hi Ashwin' } } },
                ])
            )
            .mockResolvedValueOnce(respond([{ text: 'Here is the portal.' }]));

        expect(await askAssistant([], 'Show me the portal')).toEqual({
            text: 'Here is the portal.',
            actions: [
                { type: 'show', place: 'gm-portal', openNow: true },
                { type: 'email', subject: 'Hello', body: 'Hi Ashwin' },
            ],
        });

        const [first, second] = fetchMock.mock.calls.map(([, init]) => JSON.parse(init.body));
        expect(first.tools[0].functionDeclarations.map((f) => f.name)).toEqual(['show_work', 'draft_email']);
        expect(second.contents.at(-1).parts.map((p) => p.functionResponse.name)).toEqual(['show_work', 'draft_email']);
    });

    // What Gemini usually does, and what the SDK's automatic calling loses.
    it('keeps an answer that comes with the tool call, without asking again', async () => {
        fetchMock.mockResolvedValueOnce(
            respond([
                { text: 'It lifted sales by 1–2%.' },
                { functionCall: { name: 'show_work', args: { place: 'menu-recommendations', open_now: false } } },
            ])
        );
        const reply = await askAssistant([], 'How did it do?');
        expect(reply.text).toBe('It lifted sales by 1–2%.');
        expect(reply.actions).toHaveLength(1);
        expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    it('still shows the card when the follow-up has no content at all', async () => {
        fetchMock
            .mockResolvedValueOnce(respond([{ functionCall: { name: 'show_work', args: { place: 'resume' } } }]))
            .mockResolvedValueOnce({ ok: true, json: async () => ({ candidates: [{ finishReason: 'STOP' }] }) });
        const reply = await askAssistant([], 'Résumé?');
        expect(reply.text).toBe('Here you go:');
        expect(reply.actions).toHaveLength(1);
    });

    it('tells the model when a tool refuses, and stops after three tries', async () => {
        fetchMock.mockImplementation(async () =>
            respond([{ text: 'Your draft is below.' }, { functionCall: { name: 'draft_email', args: { message: '' } } }])
        );
        await askAssistant([], 'Email him');
        expect(fetchMock).toHaveBeenCalledTimes(3);
        const second = JSON.parse(fetchMock.mock.calls[1][1].body);
        expect(second.contents.at(-1).parts[0].functionResponse.response.error).toMatch(/empty/);
    });

    it('rejects an empty reply so the chat retries', async () => {
        fetchMock.mockResolvedValue(respond([{ text: '' }]));
        await expect(askAssistant([], 'Hi')).rejects.toThrow();
    });
});
