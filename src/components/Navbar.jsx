import React from 'react';

const links = [
    { name: 'Work', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Travel', href: '/atlas' },
    { name: 'Résumé', href: '/Ashwin-Suresh-Resume.pdf', download: true },
    { name: 'Contact', href: '#contact' },
];

// Every link stays visible at every width, so phones need no menu button.
const Navbar = () => (
    <nav
        aria-label="Main"
        className="wrap py-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-0.5 text-[clamp(15px,3.8vw,17px)] font-medium"
    >
        <a href="#about" className="py-[9px] text-[19px] font-bold">
            Ashwin Kumar Suresh
        </a>
        <div className="flex flex-wrap gap-x-[clamp(12px,1.9vw,26px)]">
            {links.map((l) => (
                <a key={l.name} href={l.href} download={l.download} className="py-[9px] underline-offset-[5px] hover:underline">
                    {l.name}
                </a>
            ))}
        </div>
    </nav>
);

export default Navbar;
