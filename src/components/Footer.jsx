import React from 'react';
import { contact, featuredWork } from '../data/profile';
import { useCaseStudy } from '../lib/navigation';
import ProjectDialog from './ProjectDialog';

const links = [
    { label: contact.email, href: `mailto:${contact.email}` },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ashwinkumarsuresh/', target: '_blank', rel: 'noopener noreferrer' },
    { label: 'Résumé (PDF)', href: contact.resume, download: true },
];
const caseStudies = featuredWork.filter((p) => p.id === 'site-assistant');

// Extra bottom padding keeps the fixed assistant button clear of the last line.
const Footer = () => {
    const [open, setOpen] = useCaseStudy(caseStudies);

    return (
        <footer id="contact" className="bg-ink text-white">
            <div className="wrap pt-[clamp(56px,7vw,104px)] pb-28 md:pb-32 flex flex-col lg:flex-row lg:items-end justify-between gap-x-[72px] gap-y-8">
                <h2 className="headline lg:flex-[2] !text-[clamp(46px,7.6vw,110px)] !leading-[0.96] !tracking-[-0.055em]">
                    Let’s look at your software bill
                </h2>
                <div className="lg:flex-1 flex flex-col items-start text-[19px] font-semibold">
                    {links.map(({ label, ...props }) => (
                        <a key={label} {...props} className="link !font-semibold py-2">
                            {label}
                        </a>
                    ))}
                    <button
                        type="button"
                        onClick={() => window.dispatchEvent(new CustomEvent('open-digital-twin'))}
                        className="mt-3.5 bg-sun text-ink font-bold px-[22px] py-[13px] hover:bg-white transition-colors"
                    >
                        Ask my AI assistant
                    </button>
                    {/* The id keeps old #case-study links working. */}
                    <button
                        id="case-study"
                        type="button"
                        aria-haspopup="dialog"
                        onClick={() => setOpen(caseStudies[0])}
                        className="link !font-medium mt-2 py-2 text-[17px]"
                    >
                        How I built it
                    </button>
                </div>
            </div>
            {open && <ProjectDialog project={open} onClose={() => setOpen(null)} />}
        </footer>
    );
};

export default Footer;
