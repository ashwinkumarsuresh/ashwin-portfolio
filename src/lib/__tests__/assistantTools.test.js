import React from 'react';
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { createTools, getPlace, mailtoLink, withDraftContext } from '../assistantTools';
import { featuredWork } from '../../data/profile';
import App from '../../App';

const setup = () => {
    const { actions, run, tools } = createTools();
    return { actions, tools, call: run };
};
const places = () => setup().tools[0].functionDeclarations[0].parameters.properties.place.enum;

describe('show_work', () => {
    it('offers every case study, and every on-page place exists on the home page', () => {
        for (const w of featuredWork) expect(places()).toContain(w.id);
        render(React.createElement(App));
        for (const id of places()) {
            if (getPlace(id).kind === 'section') expect(document.getElementById(id), id).not.toBeNull();
        }
    });

    it('adds one button per place, up to three, and refuses unknown places', () => {
        const { actions, call } = setup();
        expect(call('show_work', { place: 'https://evil.example', open_now: true })).toHaveProperty('error');
        expect(call('show_work', { place: 'constructor', open_now: true })).toHaveProperty('error');
        call('show_work', { place: 'gm-portal', open_now: false });
        call('show_work', { place: 'gm-portal', open_now: true });
        call('show_work', { place: 'experience' });
        call('show_work', { place: 'resume' });
        expect(call('show_work', { place: 'atlas' })).toHaveProperty('error');
        expect(actions).toEqual([
            { type: 'show', place: 'gm-portal', openNow: true },
            { type: 'show', place: 'experience', openNow: false },
            { type: 'show', place: 'resume', openNow: false },
        ]);
    });

    it('links back to the home page from the travel atlas', () => {
        expect(getPlace('gm-portal', '/')).toMatchObject({ onPage: true, href: '#gm-portal' });
        expect(getPlace('gm-portal', '/atlas')).toMatchObject({ onPage: false, href: '/#gm-portal' });
        expect(getPlace('atlas', '/atlas').href).toBe('/atlas');
    });
});

describe('draft_email', () => {
    it('keeps only the latest draft, trimmed and capped', () => {
        const { actions, call } = setup();
        expect(call('draft_email', { subject: 'Hi', message: '  ' })).toHaveProperty('error');
        call('draft_email', { subject: 'First', message: 'one' });
        call('draft_email', { message: `  ${'x'.repeat(5000)}` });
        expect(actions).toHaveLength(1);
        expect(actions[0].subject).toBe('Hello from your website');
        expect(actions[0].body).toHaveLength(1500);
    });

    it('turns literal \\n into line breaks', () => {
        const { actions, call } = setup();
        call('draft_email', { subject: 'Hi', message: 'Hi Ashwin,\\n\\nFree to talk?' });
        expect(actions[0].body).toBe('Hi Ashwin,\n\nFree to talk?');
    });

    it('cannot change the recipient or add mail headers', () => {
        const link = mailtoLink({ subject: 'a&bcc=x@evil.example', body: 'line 1\nline 2 & more' });
        expect(link).toBe(
            'mailto:vinomashwin@gmail.com?subject=a%26bcc%3Dx%40evil.example&body=line%201%0D%0Aline%202%20%26%20more'
        );
    });
});

describe('withDraftContext', () => {
    it('passes the latest draft along, and leaves other messages alone', () => {
        const email = (body) => ({ sender: 'bot', text: 'ok', actions: [{ type: 'email', subject: 'S', body }] });
        expect(withDraftContext([{ sender: 'bot', text: 'Hi' }], 'Shorter')).toBe('Shorter');
        const text = withDraftContext([email('old'), email('new'), { sender: 'user', text: 'hm' }], 'Shorter');
        expect(text).toContain('new');
        expect(text).not.toContain('old');
        expect(text.endsWith('Shorter')).toBe(true);
    });
});
