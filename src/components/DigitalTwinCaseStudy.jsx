import React from 'react';
import { ArrowUpRight } from 'lucide-react';

// Case study of the site's own assistant, told as before and after: Fig. 1 is
// the original RAG backend, Fig. 2 is what runs today (src/lib/assistant.js).
// Keep Fig. 2 and the copy in step with that file.
const Box = ({ x, y, w, h = 62, title, note, accent }) => (
    <g>
        <rect x={x} y={y} width={w} height={h} fill="#fffdf8" stroke={accent ? '#854324' : '#20221F'} strokeWidth="1.5" />
        <text x={x + w / 2} y={y + 26} textAnchor="middle" fontSize="18" className="font-display" fontWeight="550">
            {title}
        </text>
        <text x={x + w / 2} y={y + 47} textAnchor="middle" fontSize="14.5" className="font-serif" fill="#54544e">
            {note}
        </text>
    </g>
);

const CurrentArchitecture = () => (
    <svg
        viewBox="0 0 560 306"
        role="img"
        aria-label="How the assistant works today: a visitor's question goes from this page, along with the site's own facts, through Firebase App Check to Gemini via Firebase AI Logic. There is no separate backend."
        className="w-full h-auto block"
        fill="#20221F"
    >
        <defs>
            <marker id="twin-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
                <path d="M1 1l8 4-8 4" fill="none" stroke="#20221F" strokeWidth="1.5" />
            </marker>
        </defs>
        <rect x="316" y="20" width="238" height="266" fill="none" stroke="#ab9470" strokeDasharray="2 5" />
        <text x="435" y="45" textAnchor="middle" fontSize="15" className="font-serif italic" fill="#854324">
            Google Cloud and Firebase
        </text>
        <g fill="none" stroke="#20221F" strokeWidth="1.5" markerEnd="url(#twin-arrow)">
            <path d="M92 111h24" />
            <path d="M290 111h44" />
            <path d="M434 142v54" />
            <path d="M207 196v-50" strokeDasharray="4 4" />
        </g>
        <Box x={8} y={80} w={84} title="Visitor" note="a question" />
        <Box x={120} y={80} w={170} title="This page" note="React in the browser" />
        <Box x={338} y={80} w={194} title="App Check" note="only this site gets in" accent />
        <Box x={338} y={200} w={194} title="Gemini" note="Firebase AI Logic" />
        <Box x={120} y={200} w={170} title="Site facts" note="roles and projects" />
    </svg>
);

const Figure = ({ n, children, caption }) => (
    <figure className="flex flex-col">
        <div className="flex-1 flex items-center">{children}</div>
        <figcaption className="text-[15px] italic text-ink-soft mt-3 border-t border-rule-soft pt-2.5">
            <span className="not-italic text-rust">Fig. {n}</span> {caption}
        </figcaption>
    </figure>
);

const DigitalTwinCaseStudy = () => {
    return (
        <section id="case-study" className="wrap scroll-mt-16">
            <div className="border-t border-ink py-12 md:py-16">
                <div className="grid md:grid-cols-[2fr_3fr] gap-x-10 gap-y-4">
                    <div>
                        <p className="font-sans text-[13px] font-medium text-rust mb-2">Case study</p>
                        <h2 className="headline text-[36px] md:text-[41px]">The assistant on this site</h2>
                    </div>
                    <div className="text-[19px] leading-normal max-w-[62ch] space-y-4">
                        <p>
                            This site answers questions about my work by itself. The first version was a
                            retrieval system: a FastAPI service on Cloud Run searched my résumé and project
                            notes in Firestore, then handed what it found to Gemini.
                        </p>
                        <p>
                            Everything it needs to know fits on this page, so I took the backend out. The
                            browser now calls Gemini through Firebase AI Logic, and the assistant answers
                            from the same file that fills in the sections you are reading. App Check keeps
                            other clients from using it.
                        </p>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-x-10 gap-y-9 mt-9 md:mt-11">
                    <Figure n={1} caption="Before: retrieval behind its own backend.">
                        <picture>
                            <source srcSet="/assets/arc-diagram.webp" type="image/webp" />
                            <img
                                src="/assets/arc-diagram.png"
                                alt="Hand-drawn diagram of the first version: user to React frontend on Firebase Hosting, to a FastAPI backend on Cloud Run, which calls Vertex AI (Gemini), Firestore and the Brevo email API"
                                width="1600"
                                height="873"
                                loading="lazy"
                                className="w-full h-auto"
                            />
                        </picture>
                    </Figure>
                    <Figure n={2} caption="Today: the page, a check at the door, and the model.">
                        <CurrentArchitecture />
                    </Figure>
                </div>

                <button
                    type="button"
                    onClick={() => window.dispatchEvent(new CustomEvent('open-digital-twin'))}
                    className="mt-9 inline-flex items-center gap-4 bg-ink text-paper rounded-[2px] font-sans text-[15px] font-medium px-5 md:px-6 py-3.5 hover:bg-rust transition-colors"
                >
                    Try the assistant <ArrowUpRight className="w-[18px] h-[18px]" strokeWidth={1.7} aria-hidden="true" />
                </button>
            </div>
        </section>
    );
};

export default DigitalTwinCaseStudy;
