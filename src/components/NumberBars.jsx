import React, { useState } from 'react';

// A row of clickable bars, each exactly as tall as its number, with the story
// of the chosen one underneath. Used for the home page and the travel page.
const RAMP = [
    '#D6EEF8', '#BFE3F2', '#CFE6C9', '#F3E07A', '#FFD84D', '#FFC244',
    '#FFA83F', '#FC963A', '#F2682C', '#E8603F', '#B84257', '#7A2E6B',
];
const NEEDS_WHITE_TEXT = new Set(['#B84257', '#7A2E6B']);
const TALLEST = 80; // percent of the row, leaving room for the number above

const NumberBars = ({ items, label, note, initial = 0, reverse = false }) => {
    const [active, setActive] = useState(initial);
    const max = Math.max(...items.map((d) => d.value));
    const colorAt = (i) => {
        const step = items.length > 1 ? Math.round((i / (items.length - 1)) * (RAMP.length - 1)) : 0;
        return RAMP[reverse ? RAMP.length - 1 - step : step];
    };
    const current = items[active];

    return (
        <div className="bg-ink text-white">
            <div role="group" aria-label={label} className="flex h-[clamp(280px,30vw,430px)]">
                {items.map((d, i) => {
                    const on = i === active;
                    const color = colorAt(i);
                    const solid = on ? '#FFFFFF' : '#241844';
                    const sure = ((d.from ?? d.value) / d.value) * 100;
                    const unsure = on ? '#E9C9DA' : '#6B2C55';
                    return (
                        <button
                            key={d.title}
                            type="button"
                            aria-pressed={on}
                            aria-label={`${d.num} ${d.title}`}
                            onClick={() => setActive(i)}
                            className="flex-1 min-w-0 flex flex-col justify-end text-center focus-visible:outline-offset-[-6px]"
                            style={{ background: color, color: NEEDS_WHITE_TEXT.has(color) ? '#FFFFFF' : '#241844' }}
                        >
                            <span
                                aria-hidden="true"
                                className="text-[clamp(13px,2.2vw,31px)] font-extrabold leading-[1.1] tracking-[-0.04em] whitespace-nowrap max-xl:pb-1"
                            >
                                {d.num}
                            </span>
                            <span aria-hidden="true" className="hidden xl:block text-[15px] font-semibold leading-[1.15] pb-[7px]">
                                {d.word}
                            </span>
                            <span
                                aria-hidden="true"
                                data-testid="bar"
                                className="block"
                                style={{
                                    height: `${(d.value / max) * TALLEST}%`,
                                    background: `linear-gradient(to top, ${solid} ${sure}%, ${unsure} ${sure}%)`,
                                }}
                            />
                        </button>
                    );
                })}
            </div>
            <div className="wrap pt-6 md:pt-9 pb-6">
                <div
                    aria-live="polite"
                    className="flex flex-col sm:flex-row sm:items-center gap-x-11 gap-y-2 min-h-[222px] sm:min-h-[112px]"
                >
                    <strong className="text-sun font-extrabold text-[clamp(60px,7.4vw,106px)] leading-none tracking-[-0.06em] whitespace-nowrap">
                        {current.num}
                    </strong>
                    <div className="min-w-0">
                        <h2 className="font-bold text-[clamp(24px,2.4vw,34px)] leading-[1.1] tracking-[-0.03em]">{current.title}</h2>
                        <p className="mt-1.5 max-w-[42em]">{current.text}</p>
                    </div>
                </div>
                <p className="mt-3.5 text-[15px] text-lilac">{note}</p>
            </div>
        </div>
    );
};

export default NumberBars;
