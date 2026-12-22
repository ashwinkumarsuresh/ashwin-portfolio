import React from 'react';
import { dineBrands, earlierExperience, education, toolkit } from '../data/profile';

const jobs = [...dineBrands.roles.map((r) => ({ ...r, company: dineBrands.company })), ...earlierExperience];

// The portrait asset carries real alpha (strokes only), so it needs no blend mode.
const Experience = () => (
    <section id="experience" aria-labelledby="experience-title" className="bg-white">
        <div className="wrap pt-[clamp(3rem,6.4vw,5.75rem)] flex flex-col lg:flex-row lg:items-end gap-x-[72px] gap-y-8">
            <div className="lg:flex-[1.5] min-w-0 lg:pb-[72px]">
                <h2 id="experience-title" className="headline !text-[clamp(34px,3.7vw,54px)] !leading-[1.02]">
                    From senior engineer to leading teams in two countries
                </h2>
                <p className="mt-[18px] max-w-[36em]">{dineBrands.story[0]}</p>
                <ul className="mt-6">
                    {jobs.map((j) => (
                        <li key={j.period} className="flex justify-between gap-5 py-2.5 border-t border-rule-soft">
                            <span>
                                <strong className="block font-bold">{j.role}</strong>
                                {j.company}
                            </span>
                            <span className="whitespace-nowrap tabular-nums">{j.period.replace('present', 'now')}</span>
                        </li>
                    ))}
                </ul>
            </div>
            <figure className="w-full max-w-[440px] mx-auto lg:flex-1 pb-10 lg:pb-[72px]">
                <picture>
                    <source srcSet="/assets/ashwin-sketch.webp" type="image/webp" />
                    <img
                        src="/assets/ashwin-sketch.png"
                        alt="Pencil-sketch portrait of Ashwin Kumar Suresh"
                        width="800"
                        height="800"
                        loading="lazy"
                        className="w-full h-auto block border-b-[3px] border-ink"
                    />
                </picture>
                <figcaption className="mt-4 text-[17px]">
                    <strong className="font-bold">In my toolkit:</strong> {toolkit}. {education.degree.replace(',', ' in')},{' '}
                    {education.school}.
                </figcaption>
            </figure>
        </div>
    </section>
);

export default Experience;
