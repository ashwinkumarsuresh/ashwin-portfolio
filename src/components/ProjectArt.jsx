import React from 'react';

// Line-art plates for the featured projects, drawn in code so they stay
// sharp at any size. Colors are fixed sepia tints of the page palette rather
// than a CSS filter or blend mode. Purely decorative: the title sits beside them.
const CREAM = '#f7f2e2';
const DARK = '#2b2a27';
const range = (n) => Array.from({ length: n }, (_, i) => i);

const Plate = ({ bg, dot, id, children }) => (
    <svg viewBox="0 0 420 248" className="w-full h-auto block" aria-hidden="true">
        <defs>
            <pattern id={`dots-${id}`} width="14" height="14" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r=".68" fill={dot} opacity=".38" />
            </pattern>
        </defs>
        <rect width="420" height="248" fill={bg} />
        <rect width="420" height="248" fill={`url(#dots-${id})`} />
        {children}
    </svg>
);

// Stacked reports resolving into one screen.
const PortalArt = () => {
    const bars = [4, 10, 8, 20, 30];
    return (
        <Plate id="gm-portal" bg={DARK} dot="#c8bda4">
            {['#4a453d', '#7a7162', CREAM].map((fill, j) => (
                <g key={fill} transform={`matrix(.94 -.43 .94 .43 210 ${171 - 47 * j})`}>
                    <rect x="-73" y="-73" width="146" height="146" rx="9" fill={fill} stroke="#c8bda4" strokeWidth="1.6" />
                    {j === 2 && (
                        <g fill="#45423b">
                            <rect x="-56" y="-55" width="112" height="9" rx="3" />
                            <rect x="-56" y="-35" width="24" height="91" rx="3" opacity=".18" />
                            <path d="M-21 22L-5 9 11 14 29-16 39-6 56-25" stroke="#854324" strokeWidth="5" fill="none" />
                            {bars.map((h, k) => (
                                <rect key={h} x={-19 + k * 16} y={35 - h} height={h} width="10" fill="#a89878" />
                            ))}
                            <rect x="-19" y="46" width="74" height="7" rx="2" />
                        </g>
                    )}
                </g>
            ))}
            {[72, 348].map((x) => (
                <path key={x} d={`M${x} 80v98`} stroke={CREAM} strokeDasharray="2 4" opacity=".8" />
            ))}
        </Plate>
    );
};

// A day's demand as a ridge, with the rush marked.
const ForecastArt = () => (
    <Plate id="demand-forecasting" bg="#eaddc4" dot="#54493a">
        {range(39).map((j) => (
            <path
                key={j}
                d={`M-10 ${132 + 1.4 * j} C90 ${218 - j * 2} 97 ${32 + j * 3} 169 ${112 + j * 1.8} S260 ${-188 + j * 9} 320 ${82 + j * 3} Q363 ${207 - j} 440 ${95 + j * 1.6}`}
                fill="none"
                stroke="#45413a"
                strokeWidth="1.1"
            />
        ))}
        <path d="M277 0V248" stroke={CREAM} strokeDasharray="4 4" />
        <circle cx="277" cy="49" r="7" fill="#854324" />
        <circle cx="277" cy="49" r="3" fill={CREAM} />
    </Plate>
);

// Menu items in orbit around the order.
const RecommendationArt = () => {
    const items = range(15).map((k) => {
        const tilt = (((k % 4) * 37 - 55) * Math.PI) / 180;
        const x = (90 + (k % 4) * 23) * Math.cos(k * 1.98);
        const y = 54 * Math.sin(k * 1.98);
        return {
            cx: (x * Math.cos(tilt) - y * Math.sin(tilt)).toFixed(1),
            cy: (y * Math.cos(tilt) + x * Math.sin(tilt)).toFixed(1),
            r: (k % 4) * 1.6 + 3,
            fill: k % 3 === 0 ? CREAM : '#45413a',
        };
    });
    return (
        <Plate id="menu-recommendations" bg="#dccfb7" dot="#54493a">
            <g transform="translate(210 124)">
                {range(4).map((k) => (
                    <ellipse key={k} rx={90 + k * 23} ry="54" transform={`rotate(${k * 37 - 55})`} fill="none" stroke="#45413a" opacity=".62" />
                ))}
                {items.map((c) => (
                    <circle key={`${c.cx},${c.cy}`} {...c} />
                ))}
                <circle r="34" fill="#854324" />
                <circle r="26" fill={CREAM} />
                <path d="M-18 4H18M-15 0a15 15 0 0130 0ZM0-15v-4M-10 10h20" stroke="#45413a" strokeWidth="2" fill="none" />
            </g>
        </Plate>
    );
};

// A question and its answer.
const AssistantArt = () => (
    <Plate id="site-assistant" bg={DARK} dot="#c8bda4">
        <g strokeWidth="1.6" strokeLinejoin="round">
            <path d="M84 44H262V108H118L98 126V108H84Z" fill="#4a453d" stroke="#c8bda4" />
            <path d="M158 102H336V186H322V206L300 186H158Z" fill={CREAM} stroke="#c8bda4" />
        </g>
        <g strokeWidth="6" strokeLinecap="round" fill="none">
            <path d="M104 66H226M104 86H142" stroke="#c8bda4" />
            <path d="M180 126H314M180 146H296" stroke="#45423b" />
            <path d="M180 166H246" stroke="#854324" />
        </g>
    </Plate>
);

const ART = {
    'gm-portal': PortalArt,
    'demand-forecasting': ForecastArt,
    'menu-recommendations': RecommendationArt,
    'site-assistant': AssistantArt,
};

const ProjectArt = ({ id }) => {
    const Art = ART[id];
    return Art ? <Art /> : null;
};

export default ProjectArt;
