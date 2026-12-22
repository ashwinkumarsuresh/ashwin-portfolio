import { contact, featuredWork } from '../data/profile';
import { isAtlasPath, openCaseStudy } from './navigation';

// What the assistant can do besides answer. The model never touches the page or
// sends anything: a tool call only adds a card under the reply, picked from the
// fixed list below or shown as a draft the visitor edits and sends themselves.
// That also makes ChatPanel's retries safe, since a failed try leaves nothing behind.
const PLACES = {
    ...Object.fromEntries(
        featuredWork.map((w) => [w.id, { kind: 'case-study', label: `Case study: ${w.title}`, about: `case study: ${w.title}` }])
    ),
    projects: { kind: 'section', label: 'Go to the work', about: 'all selected work' },
    'overnight-title': {
        kind: 'section',
        label: 'Go to the overnight work',
        about: 'Menu Without Borders, cloud transformation, customer data platform, AI Innovation Foundry',
    },
    experience: { kind: 'section', label: 'Go to experience', about: 'job history, toolkit and degree' },
    check: { kind: 'section', label: 'See the check so far', about: 'results so far, including software savings' },
    contact: { kind: 'section', label: 'Go to contact', about: 'email address and LinkedIn' },
    resume: { kind: 'file', label: 'Download the résumé', about: 'résumé as a PDF', href: contact.resume },
    atlas: { kind: 'page', label: 'Open the travel atlas', about: 'separate page with trips and national parks', href: '/atlas' },
};

const MAX_PLACES = 3;
const MAX_SUBJECT = 120;
const MAX_BODY = 1500; // some email apps cut off longer mailto links

// Everything a button needs to show a place, or null if the id isn't one of ours.
export function getPlace(id, pathname = window.location.pathname) {
    if (!Object.hasOwn(PLACES, id)) return null;
    const { kind, label, href } = PLACES[id];
    if (href) return { id, kind, label, href };
    // The sections and case studies only exist on the home page.
    const onPage = !isAtlasPath(pathname);
    return { id, kind, label, onPage, href: `${onPage ? '' : '/'}#${id}` };
}

// On phones the chat covers the page, so a scroll behind it would go unseen.
export const chatCoversPage = () => window.innerWidth < 640;

// Opens a place without a click, for visitors who asked to see it. Leaves other
// pages, downloads and anything hidden behind the chat to the button.
export function openPlace(id) {
    const place = getPlace(id);
    if (!place?.onPage) return;
    if (place.kind === 'case-study') openCaseStudy(id);
    else if (!chatCoversPage()) document.getElementById(id)?.scrollIntoView();
}

export const mailtoLink = ({ subject, body }) =>
    `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\r?\n/g, '\r\n'))}`;

// Gemini sometimes writes line breaks as a literal \n.
const clean = (value, max) => (typeof value === 'string' ? value.replace(/\\n/g, '\n').trim().slice(0, max) : '');

// One set of tools per message. Cards collect in `actions` as the model asks for
// them. `run` returns what to tell the model, with `error` set if it should try again.
export function createTools() {
    const actions = [];

    const showWork = ({ place, open_now: openNow } = {}) => {
        if (!getPlace(place)) return { error: 'Unknown place. Use one from the list.' };
        const shown = actions.filter((a) => a.type === 'show');
        const same = shown.find((a) => a.place === place);
        if (same) {
            same.openNow ||= openNow === true;
        } else {
            if (shown.length >= MAX_PLACES) return { error: 'Enough buttons for one reply.' };
            actions.push({ type: 'show', place, openNow: openNow === true });
        }
        return { result: 'A button for it is under your reply.' };
    };

    const draftEmail = ({ subject, message } = {}) => {
        const body = clean(message, MAX_BODY);
        if (!body) return { error: 'The message is empty. Ask the visitor what they want to say.' };
        const draft = { type: 'email', subject: clean(subject, MAX_SUBJECT) || 'Hello from your website', body };
        const existing = actions.findIndex((a) => a.type === 'email');
        if (existing === -1) actions.push(draft);
        else actions[existing] = draft;
        return { result: 'The draft is under your reply, not sent. The visitor can edit it and send it from their own email.' };
    };

    const functionDeclarations = [
        {
            name: 'show_work',
            description:
                'Adds a button under your reply that takes the visitor to a case study, page section, the résumé or the travel atlas. Use it whenever one of them backs up your answer.',
            parameters: {
                type: 'object',
                properties: {
                    place: {
                        type: 'string',
                        enum: Object.keys(PLACES),
                        description: Object.entries(PLACES).map(([id, p]) => `${id} = ${p.about}`).join('; '),
                    },
                    open_now: {
                        type: 'boolean',
                        description:
                            'True only if the visitor asked to see, show, open or go to it. It then opens by itself. False if they only asked a question about it.',
                    },
                },
                required: ['place', 'open_now'],
            },
        },
        {
            name: 'draft_email',
            description:
                'Shows the visitor an email to Ashwin that they can edit and send themselves. Use it when they want to contact, hire, meet or ask Ashwin something, or to revise the draft on screen. It does not send anything.',
            parameters: {
                type: 'object',
                properties: {
                    subject: { type: 'string', description: 'Short, specific subject line.' },
                    message: {
                        type: 'string',
                        description:
                            'Plain text email in the visitor’s first person, addressed to Ashwin, under 150 words. Use only what the visitor said in this chat. Never make up their name, company, role or dates; leave out what you don’t know, with no [placeholders] to fill in.',
                    },
                },
                required: ['subject', 'message'],
            },
        },
    ];

    const handlers = { show_work: showWork, draft_email: draftEmail };
    const run = (name, args) =>
        Object.hasOwn(handlers, name) ? handlers[name](args) : { error: 'There is no such tool.' };

    return { actions, run, tools: [{ functionDeclarations }] };
}

// The chat history sent to the model is text only, so tell it about the latest
// draft (with the visitor's own edits) for requests like "make it shorter".
export function withDraftContext(priorMessages, text) {
    const draft = priorMessages.flatMap((m) => m.actions ?? []).findLast((a) => a.type === 'email');
    if (!draft) return text;
    return `[From the site, not typed by the visitor: the email draft on screen is\nSubject: ${draft.subject}\n${draft.body}\nEnd of draft.]\n\n${text}`;
}
