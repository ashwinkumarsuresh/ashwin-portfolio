import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';

// Sketchbook navbar: serif wordmark, plain sans links, résumé download.
const links = [
    { name: 'Work', href: '#projects' },
    { name: 'AI assistant', href: '#case-study' },
    { name: 'Experience', href: '#experience' },
    { name: 'Atlas', href: '/atlas' },
    { name: 'Contact', href: '#contact' },
];

// Section anchors live on the home page; from /atlas they point back to it.
const resolve = (href, onHome) => (href.startsWith('#') && !onHome ? `/${href}` : href);

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const path = window.location.pathname;
    const onHome = path === '/' || path === '';
    const isCurrent = (href) => !href.startsWith('#') && path.replace(/\/$/, '') === href;

    return (
        <nav className="fixed top-0 w-full z-40 bg-paper/95 backdrop-blur-sm">
            <div className="wrap">
                <div className="flex justify-between items-center h-16 md:h-[78px] border-b border-ink">
                    <a href={resolve('#about', onHome)} className="font-display font-semibold tracking-tight text-lg md:text-[23px]">
                        Ashwin K. Suresh
                    </a>

                    <div className="flex items-center gap-3 lg:gap-8 xl:gap-9 font-sans text-sm font-medium">
                        {links.map((link) => (
                            <a
                                key={link.name}
                                href={resolve(link.href, onHome)}
                                aria-current={isCurrent(link.href) ? 'page' : undefined}
                                className={`hidden lg:inline link-underline ${isCurrent(link.href) ? 'text-rust' : ''}`}
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="/Ashwin-Suresh-Resume.pdf"
                            download
                            className="inline-flex items-center gap-2 md:gap-3 border border-ink rounded-[2px] px-3 md:px-4 py-2 hover:bg-ink hover:text-paper transition-colors"
                        >
                            Résumé <Download className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
                        </a>
                        <button
                            type="button"
                            className="lg:hidden p-2 -mr-2"
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label={isOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={isOpen}
                        >
                            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="lg:hidden border-b border-ink bg-paper">
                    <div className="wrap flex flex-col py-2 font-sans text-base">
                        {links.map((link) => (
                            <a
                                key={link.name}
                                href={resolve(link.href, onHome)}
                                aria-current={isCurrent(link.href) ? 'page' : undefined}
                                className={`py-3 ${isCurrent(link.href) ? 'text-rust' : ''}`}
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
