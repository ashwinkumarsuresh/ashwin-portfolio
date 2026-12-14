import React from 'react';

// Before and after diagrams of the site's own assistant, shown in its project
// dialog. CurrentArchitecture is what runs today (src/lib/assistant.js); keep
// it in step with that file.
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

export const CurrentArchitecture = () => (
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

export const FirstArchitecture = () => (
    <picture>
        <source srcSet="/assets/arc-diagram.webp" type="image/webp" />
        <img
            src="/assets/arc-diagram.png"
            alt="Hand-drawn diagram of the first version: user to React frontend on Firebase Hosting, to a FastAPI backend on Cloud Run, which calls Vertex AI (Gemini), Firestore and the Brevo email API"
            width="1600"
            height="873"
            className="w-full h-auto"
        />
    </picture>
);
