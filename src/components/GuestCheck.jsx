import React from 'react';
import { softwareSavings } from '../data/profile';

const lines = [
    { qty: 1, item: 'Manager portal', note: '2026' },
    { qty: 1, item: 'Demand forecasting', note: '2026' },
    { qty: 1, item: 'Recommendations', note: '10x ROI' },
    { qty: 1, item: 'CIO 100 Award', note: '2024' },
    { qty: 15, item: 'AI initiatives', note: 'served' },
    { qty: 4, item: 'AI initiatives', note: 'sent back', sentBack: true },
];

const Hole = () => <span className="w-3 h-3 rounded-full bg-rose" />;

const Field = ({ label, value, className = '' }) => (
    <div className={`px-5 pt-[5px] text-sm leading-[1.3] ${className}`}>
        {label}
        <span className="block font-hand text-[34px] leading-none text-pen">{value}</span>
    </div>
);

const GuestCheck = () => (
    <section id="check" aria-labelledby="check-title" className="bg-rose overflow-hidden">
        <div className="wrap section-pad flex flex-col lg:flex-row lg:items-center gap-x-[72px] gap-y-10">
            <div className="lg:flex-[1.1] min-w-0">
                <h2 id="check-title" className="headline">Here’s the check so far</h2>
                <p className="mt-5 max-w-[30em] text-[19px]">
                    What I’ve built, what it earned and what we sent back. Stopping four ideas early was part of the job:
                    not everything should be AI, and not every subscription should be renewed.
                </p>
            </div>
            <div className="w-full max-w-[480px] mx-auto lg:flex-1 min-w-0">
                <div className="bg-check pb-5 rotate-[1.6deg] shadow-[0_24px_40px_-18px_rgba(70,10,40,0.55)]">
                    <div aria-hidden="true" className="h-[34px] bg-ink flex items-center justify-evenly">
                        <Hole />
                        <Hole />
                    </div>
                    <div className="flex items-baseline justify-between px-5 pt-3.5 pb-2.5">
                        <h3 className="font-extrabold text-[32px] leading-none tracking-[-0.04em]">Guest check</h3>
                        <span className="font-bold text-xl text-stamp">2026</span>
                    </div>
                    <div className="grid grid-cols-2 border-y-[1.5px] border-ink">
                        <Field label="Server" value="Ashwin" className="border-r-[1.5px] border-ink" />
                        <Field label="Working in data since" value="2010" />
                    </div>
                    <ul>
                        {lines.map((l) => (
                            <li
                                key={l.item + l.note}
                                className="grid grid-cols-[50px_minmax(0,1fr)_auto] items-center min-h-[47px] border-b border-[#9A8FC0] font-hand text-[clamp(29px,2.3vw,33px)] leading-none text-pen"
                            >
                                <span className="self-stretch py-[9px] text-center border-r border-[#9A8FC0]">{l.qty}</span>
                                <span className={`pl-3 pr-2 pt-1.5 pb-1 ${l.sentBack ? 'line-through' : ''}`}>{l.item}</span>
                                <span className={`pl-1.5 pr-[18px] pt-1.5 pb-1 ${l.sentBack ? 'text-stamp' : ''}`}>{l.note}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-3.5 px-5 py-3 flex flex-wrap items-center justify-between gap-x-3 bg-ink text-white font-extrabold leading-[1.1]">
                        <span className="text-[19px] sm:text-[21px] tracking-[-0.025em]">Off the software bill</span>{' '}
                        <strong className="font-extrabold text-[25px] sm:text-[32px] tracking-[-0.04em] whitespace-nowrap text-sun">
                            {softwareSavings}
                        </strong>
                    </p>
                </div>
            </div>
        </div>
    </section>
);

export default GuestCheck;
