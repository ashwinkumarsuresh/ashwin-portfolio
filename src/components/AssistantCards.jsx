import React, { useId, useState } from 'react';
import { contact } from '../data/profile';
import { chatCoversPage, getPlace, mailtoLink } from '../lib/assistantTools';
import { openCaseStudy } from '../lib/navigation';

// Cards under an assistant reply: buttons to places on the site, and an email
// draft. The actions behind them come from lib/assistantTools.js.
const button = 'inline-block px-3.5 py-2 text-base font-semibold text-left transition-colors';

const PlaceButton = ({ id, onLeave }) => {
    const place = getPlace(id);
    if (!place) return null;
    const className = `${button} bg-white border-2 border-ink hover:bg-sun`;
    if (place.kind === 'case-study' && place.onPage) {
        return (
            <button type="button" aria-haspopup="dialog" onClick={() => openCaseStudy(id)} className={className}>
                {place.label}
            </button>
        );
    }
    return (
        <a
            href={place.href}
            download={place.kind === 'file' || undefined}
            onClick={() => place.onPage && chatCoversPage() && onLeave()}
            className={className}
        >
            {place.label}
        </a>
    );
};

const EmailDraft = ({ draft, onChange }) => {
    const id = useId();
    const [copied, setCopied] = useState('');

    const edit = (change) => {
        setCopied('');
        onChange({ ...draft, ...change });
    };
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(`To: ${contact.email}\nSubject: ${draft.subject}\n\n${draft.body}`);
            setCopied('Copied');
        } catch {
            setCopied('Couldn’t copy. Select the text instead.');
        }
    };
    const field = 'block w-full mt-0.5 px-2.5 py-1.5 bg-white border-2 border-rule-soft text-base font-normal focus:outline-none focus:border-ink';

    return (
        <section aria-label="Email draft" className="w-full p-3.5 bg-white border-2 border-ink">
            <p className="text-sm break-words">
                <span className="font-semibold">To</span> {contact.email}
            </p>
            <label htmlFor={`${id}-subject`} className="block mt-2 text-sm font-semibold">
                Subject
            </label>
            <input
                id={`${id}-subject`}
                type="text"
                value={draft.subject}
                onChange={(e) => edit({ subject: e.target.value })}
                className={field}
            />
            <label htmlFor={`${id}-body`} className="block mt-2 text-sm font-semibold">
                Message
            </label>
            <textarea
                id={`${id}-body`}
                rows={7}
                value={draft.body}
                onChange={(e) => edit({ body: e.target.value })}
                className={`${field} resize-y`}
            />
            <div className="mt-3 flex flex-wrap items-center gap-2">
                <a href={mailtoLink(draft)} className={`${button} bg-ink text-white hover:bg-plum`}>
                    Open in my email
                </a>
                <button type="button" onClick={copy} className={`${button} bg-mist hover:bg-sky`}>
                    Copy
                </button>
                <span role="status" className="text-sm">
                    {copied}
                </span>
            </div>
            <p className="mt-2 text-sm text-ink-soft">Nothing is sent until you send it.</p>
        </section>
    );
};

const AssistantCards = ({ actions, onChange, onLeave }) => {
    const places = actions.filter((a) => a.type === 'show');
    return (
        <div className="w-full mt-2 flex flex-col gap-2">
            {places.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {places.map((a) => (
                        <PlaceButton key={a.place} id={a.place} onLeave={onLeave} />
                    ))}
                </div>
            )}
            {actions.map((a, i) =>
                a.type === 'email' ? (
                    <EmailDraft key="email" draft={a} onChange={(next) => onChange(actions.map((old, j) => (j === i ? next : old)))} />
                ) : null
            )}
        </div>
    );
};

export default AssistantCards;
