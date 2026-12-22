import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { basketViews, forecastHours, forecastViews, portalViews } from '../data/examples';
import { CurrentArchitecture, FirstArchitecture } from './AssistantFigures';
import ViewTabs from './ViewTabs';

// Case study dialog with a small interactive example. Native <dialog> gives the
// focus trap, Escape to close and focus return. Example numbers are made up and
// labelled so on screen; real claims live in data/profile.js.
const EXAMPLES = {
    'gm-portal': {
        takeaway:
            'A manager can check the evidence behind a recommendation before moving staff. The example combines an upcoming demand peak with a service issue from the previous shift.',
        tabs: portalViews,
    },
    'demand-forecasting': {
        takeaway:
            'Managers can compare pickup and dine-in peaks to decide when they need support at the counter or on the floor. The bars illustrate forecast sales, not staffing requirements.',
        tabs: forecastViews,
    },
    'menu-recommendations': {
        takeaway:
            'The example illustrates how the contents of a basket can change a suggestion. The 1–2% sales lift is the reported sitewide result of the real project.',
        tabs: basketViews,
    },
    'site-assistant': {
        madeUp: false,
        takeaway:
            'The assistant answers from the same file that fills in the sections of this page, so the two can’t drift apart. App Check keeps other clients from using it.',
        tabs: [
            { label: 'Today', title: 'The page, a check at the door, and the model', Figure: CurrentArchitecture },
            { label: 'First version', title: 'Retrieval behind its own backend', Figure: FirstArchitecture },
        ],
        action: { label: 'Ask my AI assistant', event: 'open-digital-twin' },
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
                        key={forecastHours[i]}
                        className={`relative flex-1 text-center text-sm motion-safe:transition-[height] duration-300 ${
                            i === peak ? 'bg-flame' : 'bg-sky'
                        }`}
                        style={{ height: `${(v / SCALE_MAX) * 100}%` }}
                    >
                        <span className="absolute inset-x-0 top-full mt-1.5">{forecastHours[i]}</span>
                        <strong className="absolute inset-x-0 bottom-full mb-1 font-semibold">{money(v)}</strong>
                    </li>
                ))}
            </ol>
            <p className="text-base">
                Peak at {forecastHours[peak]} · {money(values[peak])} in forecast sales
            </p>
        </>
    );
};

const ProjectDialog = ({ project, onClose }) => {
    const ref = useRef(null);
    const [active, setActive] = useState(0);
    const { madeUp = true, tabs, takeaway, action } = EXAMPLES[project.id];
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
            className="m-auto w-[min(92%,730px)] max-w-none max-h-[88dvh] p-0 bg-white text-ink overscroll-contain backdrop:bg-ink/80"
        >
            <div className="relative px-5 pt-12 pb-6 sm:p-11">
                <button
                    type="button"
                    onClick={() => ref.current.close()}
                    aria-label="Close case study"
                    className="absolute top-4 right-4 w-11 h-11 grid place-items-center bg-mist hover:bg-sky transition-colors"
                >
                    <X className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
                </button>
                <h2 id="project-dialog-title" className="headline !text-[33px] sm:!text-[42px] pr-12 mb-4">
                    {project.title}
                </h2>
                <p className="max-w-[38em]">{project.story}</p>

                <div className="my-7 py-6 border-y-[3px] border-ink">
                    <ViewTabs
                        label="Example views"
                        options={tabs.map((t, i) => ({ id: i, label: t.label }))}
                        active={active}
                        onChange={setActive}
                    />
                    <div aria-live="polite">
                        <h3 className="mt-6 mb-2 text-[25px] font-bold leading-[1.15] tracking-[-0.025em]">{tab.title}</h3>
                        {tab.bars && <Bars values={tab.bars} />}
                        {tab.text && <p>{tab.text}</p>}
                        {tab.Figure && <tab.Figure />}
                    </div>
                    {madeUp && <p className="mt-4 text-[15px] text-ink-soft">Example with made-up data</p>}
                </div>

                <p className="max-w-[38em]">{takeaway}</p>
                {action && (
                    <button
                        type="button"
                        onClick={() => {
                            // Close first: the chat opens under a modal dialog otherwise.
                            ref.current.close();
                            window.dispatchEvent(new CustomEvent(action.event));
                        }}
                        className="mt-6 bg-ink text-white font-bold px-[22px] py-[13px] hover:bg-plum transition-colors"
                    >
                        {action.label}
                    </button>
                )}
            </div>
        </dialog>
    );
};

export default ProjectDialog;
