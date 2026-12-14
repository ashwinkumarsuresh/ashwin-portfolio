import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { CurrentArchitecture, FirstArchitecture } from './AssistantFigures';

// Case study dialog with a small interactive example. Native <dialog> gives the
// focus trap, Escape to close and focus return. Every number in EXAMPLES is
// synthetic and labelled so on screen; real claims live in data/profile.js.
const HOURS = ['10 am', '11 am', '12 pm', '1 pm', '2 pm'];

const EXAMPLES = {
    'gm-portal': {
        takeaway:
            'A manager can check the evidence behind a recommendation before moving staff. The example combines an upcoming demand peak with a service issue from the previous shift.',
        tabs: [
            {
                label: 'Action',
                title: 'Review pickup staffing before noon',
                text: 'Pickup sales are expected to peak at noon. After yesterday’s delays, assign someone to check ready orders during the rush.',
            },
            {
                label: 'Guest feedback',
                title: 'Pickup delays stood out yesterday',
                text: 'Four of 12 lunch comments described waiting after an order was marked ready. Guests also praised the counter team.',
            },
            {
                label: 'Report',
                title: 'Noon to 1 pm · Pickup',
                text: 'Today’s forecast is $480, up from $420 yesterday. Yesterday’s average handoff time was nine minutes against a six-minute target.',
            },
        ],
    },
    'demand-forecasting': {
        takeaway:
            'Managers can compare pickup and dine-in peaks to decide when they need support at the counter or on the floor. The bars illustrate forecast sales, not staffing requirements.',
        tabs: [
            { label: 'All channels', title: 'Lunch sales by hour', bars: [320, 760, 1340, 1120, 640] },
            { label: 'Dine-in', title: 'Lunch sales by hour', bars: [210, 480, 860, 790, 410] },
            { label: 'Pickup', title: 'Lunch sales by hour', bars: [110, 280, 480, 330, 230] },
        ],
    },
    'menu-recommendations': {
        takeaway:
            'The example illustrates how the contents of a basket can change a suggestion. The 1–2% sales lift is the reported sitewide result of the real project.',
        tabs: [
            {
                label: 'Pancakes',
                title: 'Suggest a fresh fruit cup',
                text: 'The basket has a sweet breakfast entrée. Offer a lighter side.',
            },
            {
                label: 'Burger',
                title: 'Suggest seasoned fries',
                text: 'The basket has a burger without a side. Offer a classic pairing.',
            },
            {
                label: 'Salad',
                title: 'Suggest grilled chicken',
                text: 'The basket has a garden salad. Offer an optional protein.',
            },
        ],
    },
    'site-assistant': {
        label: 'How it is built',
        takeaway:
            'The assistant answers from the same file that fills in the sections of this page, so the two can’t drift apart. App Check keeps other clients from using it.',
        tabs: [
            { label: 'Today', title: 'The page, a check at the door, and the model', Figure: CurrentArchitecture },
            { label: 'First version', title: 'Retrieval behind its own backend', Figure: FirstArchitecture },
        ],
        action: { label: 'Try the assistant', event: 'open-digital-twin' },
    },
};

const money = (v) => `$${v.toLocaleString('en-US')}`;

// One scale across all three tabs, so switching channel shows the real difference.
const SCALE_MAX = 1400;

const Bars = ({ values }) => {
    const peak = values.indexOf(Math.max(...values));
    return (
        <>
            <ol className="flex items-end h-[145px] mt-9 mb-9 gap-2 sm:gap-2.5">
                {values.map((v, i) => (
                    <li
                        key={HOURS[i]}
                        className={`relative flex-1 text-center text-xs motion-safe:transition-[height] duration-300 ${
                            i === peak ? 'bg-rust' : 'bg-[#d6c6a8]'
                        }`}
                        style={{ height: `${(v / SCALE_MAX) * 100}%` }}
                    >
                        <span className="absolute inset-x-0 top-full mt-1">{HOURS[i]}</span>
                        <strong className="absolute inset-x-0 bottom-full mb-1 font-semibold">{money(v)}</strong>
                    </li>
                ))}
            </ol>
            <p className="text-[15px] text-ink-soft">
                Peak at {HOURS[peak]} · {money(values[peak])} in forecast sales
            </p>
        </>
    );
};

const ProjectDialog = ({ project, onClose }) => {
    const ref = useRef(null);
    const [active, setActive] = useState(0);
    const { label = 'Interactive example · Synthetic data', tabs, takeaway, action } = EXAMPLES[project.id];
    const tab = tabs[active];

    useEffect(() => {
        const dialog = ref.current;
        dialog.showModal();
        const { overflow } = document.documentElement.style;
        document.documentElement.style.overflow = 'hidden';
        return () => {
            document.documentElement.style.overflow = overflow;
        };
    }, []);

    return (
        <dialog
            ref={ref}
            onClose={onClose}
            onClick={(e) => e.target === ref.current && ref.current.close()}
            aria-labelledby="project-dialog-title"
            className="m-auto w-[min(92%,730px)] max-w-none max-h-[88dvh] p-0 bg-paper text-ink border border-ink overscroll-contain backdrop:bg-[#20221f]/70 backdrop:backdrop-blur-[3px]"
        >
            <div className="relative px-5 pt-12 pb-6 sm:p-11">
                <button
                    type="button"
                    onClick={() => ref.current.close()}
                    aria-label="Close case study"
                    className="absolute top-4 right-4 w-10 h-10 grid place-items-center border border-rule-soft rounded-full hover:bg-ink hover:text-paper transition-colors"
                >
                    <X className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
                </button>
                <p className="font-sans text-[13px] font-medium text-rust">
                    {project.category}
                    {project.year && ` · ${project.year}`}
                </p>
                <h2 id="project-dialog-title" className="headline text-[33px] sm:text-[42px] mt-2.5 mb-4">
                    {project.title}
                </h2>
                <p className="text-[18px] leading-normal text-ink-soft">{project.story}</p>

                <div className="font-sans my-6 p-4 sm:p-6 border border-rule-soft bg-[#fffdf8]">
                    <p className="text-[13px] text-ink-soft mb-3">{label}</p>
                    <div className="flex gap-4 border-b border-rule-soft mb-5" role="group" aria-label="Example views">
                        {tabs.map((t, i) => (
                            <button
                                key={t.label}
                                type="button"
                                aria-pressed={i === active}
                                onClick={() => setActive(i)}
                                className={`text-sm pt-1.5 pb-2.5 -mb-px border-b-2 transition-colors ${
                                    i === active ? 'text-rust border-rust' : 'border-transparent hover:text-rust'
                                }`}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>
                    <div aria-live="polite">
                        <h3 className="text-[19px] font-semibold mb-2">{tab.title}</h3>
                        {tab.bars && <Bars values={tab.bars} />}
                        {tab.text && <p className="text-[15px] leading-relaxed text-ink-soft">{tab.text}</p>}
                        {tab.Figure && <tab.Figure />}
                    </div>
                </div>

                <p className="text-[18px] leading-normal text-ink-soft">{takeaway}</p>
                {action && (
                    <button
                        type="button"
                        onClick={() => {
                            // Close first: the chat opens under a modal dialog otherwise.
                            ref.current.close();
                            window.dispatchEvent(new CustomEvent(action.event));
                        }}
                        className="mt-6 inline-flex items-center gap-4 bg-ink text-paper rounded-[2px] font-sans text-[15px] font-medium px-5 md:px-6 py-3.5 hover:bg-rust transition-colors"
                    >
                        {action.label} <ArrowUpRight className="w-[18px] h-[18px]" strokeWidth={1.7} aria-hidden="true" />
                    </button>
                )}
            </div>
        </dialog>
    );
};

export default ProjectDialog;
