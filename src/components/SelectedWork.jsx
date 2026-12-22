import React, { useState } from 'react';
import { featuredWork, moreWork } from '../data/profile';
import { portalViews } from '../data/examples';
import { useCaseStudy } from '../lib/navigation';
import ProjectDialog from './ProjectDialog';
import ViewTabs from './ViewTabs';

// The work, told as one business day: three projects with a case study each,
// then the systems that run without anyone watching.
const PortalExample = () => {
    const [active, setActive] = useState(0);
    const view = portalViews[active];
    return (
        <div className="bg-white p-5 md:p-8">
            <ViewTabs
                label="Portal views"
                options={portalViews.map((v, i) => ({ id: i, label: v.label }))}
                active={active}
                onChange={setActive}
            />
            <div aria-live="polite" className="min-h-[168px]">
                <h3 className="mt-[22px] font-bold text-[25px] leading-[1.15] tracking-[-0.025em]">{view.title}</h3>
                <p className="mt-2.5">{view.text}</p>
            </div>
            <p className="mt-3.5 text-[15px] text-ink-soft">Example with made-up data</p>
        </div>
    );
};

const RushChart = () => (
    <figure>
        <svg viewBox="0 0 560 300" role="img" aria-label="Forecast midday sales for one location, peaking at noon" className="w-full block">
            <path className="fill-ink" d="M0 233 C50 218 95 180 140 141 S225 20 280 20 S375 36 420 66 S515 140 560 166 V300 H0Z" />
            <path className="fill-flame" d="M0 277 C50 272 95 256 140 241 S230 200 280 200 S375 218 420 231 S515 247 560 252 V300 H0Z" />
            <g fontWeight="700" fontSize="19" textAnchor="middle">
                <text x="280" y="120" className="fill-white">All channels</text>
                <text x="280" y="256" className="fill-ink">Pickup</text>
            </g>
        </svg>
        <div aria-hidden="true" className="flex justify-between pt-2 text-base font-semibold">
            <span>10 am</span>
            <span>noon</span>
            <span>2 pm</span>
        </div>
        <figcaption className="mt-1 text-[15px]">Sales by hour for one location, with made-up data</figcaption>
    </figure>
);

const SalesLift = () => (
    <p className="font-bold text-[clamp(22px,2vw,28px)] leading-[1.15] tracking-[-0.02em]">
        <span className="block mb-3 font-black text-[clamp(96px,15vw,216px)] leading-[0.9] tracking-[-0.03em] whitespace-nowrap">
            1–2%
        </span>
        more sales, sitewide
    </p>
);

const SCENES = {
    'gm-portal': { color: 'bg-sky', link: 'See how the portal works', Visual: PortalExample },
    'demand-forecasting': { color: 'bg-sun', link: 'See the forecast up close', Visual: RushChart, visualFirst: true },
    'menu-recommendations': { color: 'bg-flame', link: 'Try the recommender', Visual: SalesLift },
};

const caseStudies = featuredWork.filter((p) => SCENES[p.id]);

const Scene = ({ project, onOpen }) => {
    const { color, link, Visual, visualFirst } = SCENES[project.id];
    return (
        <section id={project.id} aria-labelledby={`${project.id}-title`} className={color}>
            <div
                className={`wrap section-pad flex flex-col lg:items-center gap-x-[72px] gap-y-8 ${
                    visualFirst ? 'lg:flex-row-reverse' : 'lg:flex-row'
                }`}
            >
                <div className={`lg:flex-1 min-w-0 ${color === 'bg-flame' ? 'font-medium' : ''}`}>
                    <p className="mb-2.5 text-xl font-semibold">{project.moment}</p>
                    <h2 id={`${project.id}-title`} className="headline">{project.headline}</h2>
                    <p className="mt-5 max-w-[38em]">
                        <strong className="font-bold">{project.title}.</strong> {project.summary}
                    </p>
                    <button type="button" onClick={onOpen} aria-haspopup="dialog" className="link mt-3 py-2.5 text-left">
                        {link}
                    </button>
                </div>
                <div className="lg:flex-[1.15] min-w-0">
                    <Visual />
                </div>
            </div>
        </section>
    );
};

const SelectedWork = () => {
    const [open, setOpen] = useCaseStudy(caseStudies);

    return (
        <div id="projects">
            {caseStudies.map((p) => (
                <Scene key={p.id} project={p} onOpen={() => setOpen(p)} />
            ))}

            <section aria-labelledby="overnight-title" className="bg-plum text-white">
                <div className="wrap section-pad">
                    <p className="mb-2.5 text-xl font-semibold">Overnight</p>
                    <h2 id="overnight-title" className="headline max-w-[15em]">Let the routine work run itself</h2>
                    <ul className="mt-[34px] grid sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-[26px]">
                        {moreWork.map((w) => (
                            <li key={w.title}>
                                <h3 className="font-bold text-[22px] leading-[1.2] tracking-[-0.02em]">{w.title}</h3>
                                <p className="mt-1.5">{w.summary}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {open && <ProjectDialog key={open.id} project={open} onClose={() => setOpen(null)} />}
        </div>
    );
};

export default SelectedWork;
