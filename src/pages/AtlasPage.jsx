import React, { useEffect, useMemo, useState } from 'react';
import data from '../data/trips.json';
import Logo from '../components/Logo';
import AtlasMap from '../components/atlas/AtlasMap';
import NumberBars from '../components/NumberBars';
import ViewTabs from '../components/ViewTabs';
import {
    FILTERS,
    atlasStats,
    groupPins,
    joinNames,
    matchesFilter,
    monthLabel,
    earlierEntries,
    earlierLabel,
    parksByState,
    pinLabel,
    tripDetail,
    tripsByYear,
} from '../lib/atlas';

// The family's trips since 2021 on one page. Data is hand-kept in
// src/data/trips.json: places, months and parks only, never costs, stays,
// addresses or booking details.
const { trips, parks } = data;
// Stamp-book parks from before the trip log: pinned and listed as "Before 2021".
const earlier = earlierEntries(data.earlier);
const entries = [...trips, ...earlier];
const stats = atlasStats(trips, earlier);
const yearLabel = (y) => y ?? earlierLabel(stats.firstYear);

const parkStates = parksByState(entries, parks);
const stateBars = parkStates.map((s) => ({
    num: String(s.parks.length),
    value: s.parks.length,
    word: s.name,
    title: `${s.parks.length === 1 ? 'national park' : 'national parks'} in ${s.name}`,
    text: `${joinNames(s.parks)}.`,
}));
const mostParks = stateBars.reduce((best, s, i) => (s.value > stateBars[best].value ? i : best), 0);

const TripRow = ({ trip, highlighted }) => (
    <li
        id={`trip-${trip.id}`}
        data-highlighted={highlighted || undefined}
        className={`scroll-mt-6 flex justify-between gap-5 pt-[9px] pb-[11px] border-b border-rule-soft ${
            highlighted ? 'bg-sun shadow-[-10px_0_#FFD84D,10px_0_#FFD84D]' : ''
        }`}
    >
        <div className="min-w-0">
            <h4 className="font-bold">{trip.name}</h4>
            <p>{tripDetail(trip, parks)}</p>
        </div>
        <span className="whitespace-nowrap text-ink-soft">{monthLabel(trip)}</span>
    </li>
);

const PinTrips = ({ group, onClose }) => (
    <div aria-live="polite" className="mt-5 bg-white text-ink p-5">
        <div className="flex items-center justify-between gap-4">
            <h2 className="font-bold text-[25px] leading-tight tracking-[-0.025em]">{pinLabel(group)}</h2>
            <button type="button" onClick={onClose} className="min-h-11 px-4 bg-mist text-base font-semibold hover:bg-sky">
                Close
            </button>
        </div>
        <ul className="mt-2">
            {group.trips.map((t) => (
                <li key={t.id} className="flex flex-wrap justify-between gap-x-5 py-2 border-t border-rule-soft">
                    <a href={`#trip-${t.id}`} className="link">
                        {t.name}
                    </a>
                    <span className="text-ink-soft">{[monthLabel(t), yearLabel(t.year)].filter(Boolean).join(' ')}</span>
                </li>
            ))}
        </ul>
    </div>
);

const AtlasPage = () => {
    const [filter, setFilter] = useState('all');
    const [selectedKey, setSelectedKey] = useState(null);

    useEffect(() => {
        document.title = 'Travel atlas — Ashwin Kumar Suresh';
    }, []);

    const visible = useMemo(() => entries.filter((t) => matchesFilter(t, filter)), [filter]);
    const pins = useMemo(() => groupPins(visible), [visible]);
    const routes = useMemo(() => visible.filter((t) => t.route), [visible]);
    const visitedStates = useMemo(() => [...new Set(visible.flatMap((t) => t.states))], [visible]);
    const years = useMemo(() => tripsByYear(visible), [visible]);

    // A pin hidden by the filter drops its selection without extra state.
    const selected = pins.find((g) => g.key === selectedKey) ?? null;
    const highlighted = new Set(selected ? selected.trips.map((t) => t.id) : []);

    return (
        <>
            <header className="bg-ink text-white">
                <nav aria-label="Main" className="wrap py-4 flex flex-wrap items-center justify-between gap-x-8 text-[17px] font-medium">
                    <a href="/" className="py-[9px] flex items-center gap-3 text-[19px] font-bold">
                        <Logo className="h-[18px] w-auto shrink-0" />
                        Ashwin Kumar Suresh
                    </a>
                    <a href="/" className="link !font-medium py-[9px]">
                        Back to my work
                    </a>
                </nav>
                <div className="wrap pt-6 md:pt-10 pb-10 md:pb-16 flex flex-col lg:flex-row lg:items-center gap-x-16 gap-y-8">
                    <div className="lg:flex-1 min-w-0">
                        <h1 className="headline !text-[clamp(42px,5.2vw,76px)] !leading-[0.98] !tracking-[-0.05em]">
                            Days off are for national parks
                        </h1>
                        <p className="mt-[22px] max-w-[26em] text-[19px]">
                            {stats.parks} national parks in {parkStates.length} states, and {stats.trips} trips since{' '}
                            {stats.firstYear}. Dashed lines are the big road trips. Choose a pin to see its trips.
                        </p>
                    </div>
                    <section aria-label="Map of trips" className="lg:flex-[1.7] min-w-0">
                        <AtlasMap
                            pins={pins}
                            routes={routes}
                            visitedStates={visitedStates}
                            selectedKey={selected?.key ?? null}
                            onSelect={(key) => setSelectedKey((k) => (k === key ? null : key))}
                        />
                        {selected && <PinTrips group={selected} onClose={() => setSelectedKey(null)} />}
                    </section>
                </div>
            </header>

            <main>
                <NumberBars
                    items={stateBars}
                    initial={mostParks}
                    reverse
                    label="National parks by state. Choose a state to see its parks."
                    note={`Choose any state. Each bar is as tall as the number of parks we’ve visited there, from the Pacific to ${parkStates.at(-1).name}.`}
                />

                <section aria-labelledby="trips-title" className="wrap section-pad">
                    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-[18px]">
                        <h2 id="trips-title" className="headline">Every trip</h2>
                        <ViewTabs label="Filter trips" options={FILTERS} active={filter} onChange={setFilter} />
                    </div>
                    {years.map(([year, list]) => (
                        <div
                            key={year ?? 'earlier'}
                            className="mt-[clamp(26px,3vw,40px)] pt-3 border-t-[3px] border-ink grid md:grid-cols-[190px_1fr] gap-x-12 gap-y-1"
                        >
                            <h3 className="font-extrabold text-[clamp(28px,2.7vw,38px)] leading-[1.1] tracking-[-0.04em]">
                                {yearLabel(year)}
                            </h3>
                            <ul className="min-w-0">
                                {list.map((t) => (
                                    <TripRow key={t.id} trip={t} highlighted={highlighted.has(t.id)} />
                                ))}
                            </ul>
                        </div>
                    ))}
                </section>
            </main>

            <footer className="bg-sun">
                <div className="wrap pt-[clamp(36px,4.4vw,60px)] pb-28 flex flex-wrap items-center justify-between gap-x-12 gap-y-5">
                    <h2 className="headline !text-[clamp(30px,3.2vw,46px)] !leading-[1.05]">On work days, I build AI</h2>
                    <a href="/" className="bg-ink text-white font-bold px-6 py-3.5 hover:bg-plum transition-colors">
                        Back to my work
                    </a>
                </div>
            </footer>
        </>
    );
};

export default AtlasPage;
