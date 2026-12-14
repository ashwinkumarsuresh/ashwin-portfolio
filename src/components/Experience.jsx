import React from 'react';
import { dineBrands, earlierExperience, education, toolbox } from '../data/profile';

// Dine Brands gets the story and the progression; earlier roles, education and
// the toolbox follow as compact typeset rows.
const Row = ({ title, detail, period }) => (
    <li className="flex justify-between gap-4 border-t border-rule-soft py-3.5 font-sans text-[15px]">
        <span>
            {title}
            {detail && <span className="block text-ink-soft">{detail}</span>}
        </span>
        <span className="text-ink-soft whitespace-nowrap">{period}</span>
    </li>
);

const Block = ({ title, children }) => (
    <div className="grid md:grid-cols-[2fr_3fr] gap-x-10 gap-y-3 mt-11">
        <h3 className="headline text-[25px]">{title}</h3>
        {children}
    </div>
);

const Experience = () => {
    return (
        <section id="experience" className="wrap scroll-mt-16">
            <div className="border-t border-ink py-12 md:py-16">
                <div className="grid md:grid-cols-[2fr_3fr] gap-x-10 gap-y-4">
                    <div>
                        <h2 className="headline text-[36px] md:text-[41px]">Experience</h2>
                        <p className="font-sans text-[15px] text-ink-soft mt-3">
                            {dineBrands.company} · {dineBrands.period}
                        </p>
                    </div>
                    <div>
                        <div className="text-[19px] leading-normal max-w-[62ch] space-y-4">
                            {dineBrands.story.map((p) => (
                                <p key={p}>{p}</p>
                            ))}
                        </div>
                        <ul className="mt-7">
                            {dineBrands.roles.map((r) => (
                                <Row key={r.role} title={r.role} period={r.period} />
                            ))}
                        </ul>
                    </div>
                </div>

                <Block title="Earlier">
                    <ul>
                        {earlierExperience.map((e) => (
                            <Row key={e.company} title={e.role} detail={e.company} period={e.period} />
                        ))}
                        <Row title={education.degree} detail={education.school} period={education.period} />
                    </ul>
                </Block>

                <Block title="Toolbox">
                    <dl>
                        {toolbox.map(([label, items]) => (
                            <div
                                key={label}
                                className="grid sm:grid-cols-[170px_1fr] gap-x-4 border-t border-rule-soft py-3 font-sans text-[15px]"
                            >
                                <dt className="text-ink-soft">{label}</dt>
                                <dd>{items}</dd>
                            </div>
                        ))}
                    </dl>
                </Block>
            </div>
        </section>
    );
};

export default Experience;
