import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

// Sketchbook masthead: name and lead on the left, the pencil portrait inside a
// drafting frame on the right. The portrait asset carries real alpha (strokes
// only), so no blend modes are needed; they proved unreliable across browsers.
// The lead is owner-written (gen AI build-vs-buy to cut software spend).
const DraftingFrame = () => (
    <svg viewBox="0 0 500 500" className="w-full block" aria-hidden="true">
        <g stroke="#ab9470" fill="none" strokeWidth=".75">
            <circle cx="250" cy="237" r="194" strokeDasharray="730 600" transform="rotate(161 250 237)" />
            <circle cx="250" cy="237" r="218" strokeDasharray="1 6" strokeWidth="3" />
            <path
                d="M0 237H132M368 237H500M250 0v52M250 419v41M56 12v353M444 12v353M28 43h444M28 431h444"
                strokeOpacity=".5"
            />
            <path d="M44 237h24m364 0h24M250 31v24m0 364v24" stroke="#854324" strokeWidth="2" />
        </g>
    </svg>
);

const Hero = () => {
    return (
        <header id="about" className="wrap pt-24 md:pt-32 pb-11 md:pb-16">
            <div className="masthead-settle flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-6 md:gap-10">
                <div className="md:w-[54%]">
                    <p className="text-rust italic text-[17px] md:text-[21px]">
                        Senior Manager, AI &amp; BI Architecture
                    </p>
                    <h1 className="headline text-[clamp(2.75rem,12.3vw,4.5rem)] md:text-[clamp(3rem,6.6vw,4.5rem)] lg:text-[clamp(4.5rem,7.2vw,6.875rem)] !leading-[0.99] mt-4 mb-5">
                        Ashwin Kumar<br />Suresh
                    </h1>
                    <p className="text-xl md:text-[clamp(1.25rem,1.7vw,1.5rem)] leading-[1.4] max-w-[555px]">
                        <em className="font-semibold">The fastest payback from gen AI isn’t a chatbot, it’s the software bill.</em>{' '}
                        I find the paid applications we can rebuild in-house with gen AI, then propose
                        and build the replacements.
                    </p>
                    <p className="text-[17px] md:text-lg leading-[1.45] max-w-[555px] text-ink-soft mt-3">
                        I lead AI and data architecture for Applebee’s and IHOP, and led the data
                        platform behind a 2024 CIO 100 Award.
                    </p>
                    <div className="flex flex-wrap items-center gap-x-5 md:gap-x-7 gap-y-4 mt-7 font-sans text-[15px] font-medium">
                        <a
                            href="#projects"
                            className="inline-flex items-center gap-4 md:gap-5 bg-ink text-paper rounded-[2px] px-5 md:px-6 py-3.5 hover:bg-rust transition-colors"
                        >
                            View my work <ArrowDown className="w-[18px] h-[18px]" strokeWidth={1.7} aria-hidden="true" />
                        </a>
                        <a
                            href="#contact"
                            className="inline-flex items-center gap-2 border-b border-ink py-1 hover:text-rust hover:border-rust transition-colors"
                        >
                            Get in touch <ArrowUpRight className="w-[18px] h-[18px]" strokeWidth={1.7} aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <figure className="relative aspect-square w-[min(65vw,270px)] mx-auto md:mx-0 md:w-[42%] md:max-w-[520px] shrink-0">
                    <DraftingFrame />
                    <picture>
                        <source srcSet="/assets/ashwin-sketch.webp" type="image/webp" />
                        <img
                            src="/assets/ashwin-sketch.png"
                            alt="Pencil-sketch portrait of Ashwin Kumar Suresh"
                            width="800"
                            height="800"
                            fetchPriority="high"
                            className="absolute w-[85%] h-auto left-[7%] bottom-[7%]"
                        />
                    </picture>
                </figure>
            </div>
        </header>
    );
};

export default Hero;
