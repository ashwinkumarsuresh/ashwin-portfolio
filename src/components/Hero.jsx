import React from 'react';
import { numbers } from '../data/profile';
import NumberBars from './NumberBars';

const Hero = () => (
    <header id="about">
        <div className="wrap pt-5 md:pt-10 pb-8 md:pb-11 flex flex-col lg:flex-row lg:items-end gap-x-16 gap-y-5">
            <h1 className="headline lg:flex-[1.9] !text-[clamp(36px,4.5vw,65px)] !leading-[1.02]">
                The fastest payback from gen AI isn’t a chatbot. <span className="block">It’s the software bill.</span>
            </h1>
            <p className="lg:flex-1 text-[19px] max-w-[36em]">
                I find the paid applications a business can rebuild in-house with gen AI, then propose and build the
                replacements. AI first, whatever the industry.
            </p>
        </div>
        <NumberBars
            items={numbers}
            initial={numbers.findIndex((n) => n.word === 'delivered')}
            label="My work in numbers. Choose a bar to read about it."
            note="Choose any bar. Each one is as tall as its number, and every number comes from my own work."
        />
    </header>
);

export default Hero;
