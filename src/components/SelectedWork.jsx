import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { featuredWork, moreWork } from '../data/profile';
import ProjectArt from './ProjectArt';
import ProjectDialog from './ProjectDialog';

// Illustrated projects, each opening an interactive case study, then the
// rest of the work as a short typeset list.
const FeaturedProject = ({ project, onOpen }) => (
    <li
        id={project.id === 'site-assistant' ? 'case-study' : undefined} // keeps old #case-study links working
        className="group relative scroll-mt-20 border-t border-rule-soft py-7 grid gap-4 md:grid-cols-[22%_1fr] md:gap-[4%] md:items-center"
    >
        <div className="overflow-hidden">
            <div className="transition-transform duration-500 motion-safe:group-hover:scale-[1.045]">
                <ProjectArt id={project.id} />
            </div>
        </div>
        <div className="grid grid-cols-[1fr_40px] lg:grid-cols-[1fr_1.06fr_40px] gap-x-[5%] gap-y-2.5 items-center">
            <div>
                <p className="font-sans text-[13px] font-medium text-rust mb-2">
                    {project.category}
                    {project.year && ` · ${project.year}`}
                </p>
                <h3 className="headline text-[29px] md:text-[clamp(1.75rem,2.35vw,2.3rem)]">
                    {/* The button covers the whole row; the heading stays its name. */}
                    <button
                        type="button"
                        onClick={onOpen}
                        aria-haspopup="dialog"
                        className="text-left tracking-[inherit] group-hover:underline underline-offset-[5px] decoration-1 after:absolute after:inset-0"
                    >
                        {project.title}
                    </button>
                </h3>
            </div>
            <p className="row-start-2 col-span-2 lg:row-start-1 lg:col-start-2 lg:col-span-1 text-[19px] leading-[1.4] text-ink-soft">
                {project.summary}
            </p>
            <span
                className="row-start-1 col-start-2 lg:col-start-3 w-10 h-10 grid place-items-center border border-rule-soft rounded-full group-hover:bg-ink group-hover:text-paper transition-colors"
                aria-hidden="true"
            >
                <ArrowUpRight className="w-[18px] h-[18px]" strokeWidth={1.7} />
            </span>
        </div>
    </li>
);

const SelectedWork = () => {
    const [open, setOpen] = useState(null);

    return (
        <section id="projects" className="wrap scroll-mt-16">
            <div className="border-t-[3px] border-double border-ink pt-8 pb-12 md:pb-16">
                <div className="flex items-baseline justify-between mb-5">
                    <h2 className="headline text-[36px] md:text-[41px]">Selected work</h2>
                    <p className="hidden md:block font-sans text-sm text-ink-soft">Four interactive case studies</p>
                </div>
                <ul className="border-b border-rule-soft">
                    {featuredWork.map((p) => (
                        <FeaturedProject key={p.id} project={p} onOpen={() => setOpen(p)} />
                    ))}
                </ul>

                <h3 className="headline text-[27px] mt-12 mb-5">More work</h3>
                <ul className="grid md:grid-cols-2 gap-x-[6%]">
                    {moreWork.map((w) => (
                        <li key={w.title} className="border-t border-rule-soft py-5">
                            <h4 className="font-display font-medium text-xl tracking-tight">{w.title}</h4>
                            <p className="text-[17px] leading-normal text-ink-soft mt-1.5">{w.body}</p>
                            <p className="font-sans text-[13px] font-medium text-rust mt-2.5">{w.metric}</p>
                        </li>
                    ))}
                </ul>
            </div>
            {open && <ProjectDialog project={open} onClose={() => setOpen(null)} />}
        </section>
    );
};

export default SelectedWork;
