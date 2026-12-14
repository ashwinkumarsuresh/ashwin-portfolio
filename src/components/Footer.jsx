import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const links = [
    { label: 'vinomashwin@gmail.com', href: 'mailto:vinomashwin@gmail.com' },
    { label: '(424) 832-6039', href: 'tel:+14248326039' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ashwinkumarsuresh/', external: true },
    { label: 'Travel atlas', href: '/atlas' },
];

// Extra bottom padding keeps the fixed assistant button clear of the last line.
const Footer = () => {
    return (
        <footer id="contact" className="bg-ink text-paper [&_:focus-visible]:outline-paper">
            <div className="wrap pt-12 md:pt-14 pb-28">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-8">
                    <div>
                        <h2 className="headline text-[36px] md:text-[41px]">Get in touch</h2>
                        <p className="text-[18px] text-paper/80 max-w-md leading-normal mt-3">
                            AI architecture, data strategy, or a question the assistant couldn&rsquo;t answer.
                        </p>
                    </div>
                    <ul className="font-sans text-[15px] grid gap-x-12 gap-y-3 sm:grid-cols-[auto_auto]">
                        {links.map((l) => (
                            <li key={l.label}>
                                <a
                                    href={l.href}
                                    {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                    className="inline-flex items-center gap-1.5 py-1 link-underline"
                                >
                                    {l.label} <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <p className="font-sans text-[13px] text-paper/70 border-t border-paper/25 mt-10 pt-5">
                    © {new Date().getFullYear()} Ashwin Kumar Suresh · Set in Fraunces &amp; Newsreader
                </p>
            </div>
        </footer>
    );
};

export default Footer;
