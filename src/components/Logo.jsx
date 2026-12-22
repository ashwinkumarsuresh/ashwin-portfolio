import React from 'react';

// The AK monogram, same paths as public/assets/logo.svg. It takes the text color
// and is hidden from screen readers because the full name always sits next to it.
const Logo = ({ className = '' }) => (
    <svg viewBox="0 0 487.1 190" fill="currentColor" aria-hidden="true" focusable="false" className={className}>
        <path d="M112.68 5.34A12 12 0 0 1 122.67 0L131.82 0A12 12 0 0 1 141.81 5.34L252.47 171.34A12 12 0 0 1 242.49 190L240.09 190A12 12 0 0 1 230.1 184.66L127.24 30.37L24.39 184.66A12 12 0 0 1 14.4 190L12 190A12 12 0 0 1 2.02 171.34Z" />
        <path d="M295.94 10A10 10 0 0 1 305.94 0L311.94 0A10 10 0 0 1 321.94 10L321.94 180A10 10 0 0 1 311.94 190L305.94 190A10 10 0 0 1 295.94 180Z" />
        <path d="M335.47 103.38A12 12 0 0 1 335.47 83.22L461.49 1.92A12 12 0 0 1 467.99 0L469.84 0A12 12 0 0 1 476.34 22.08L365.96 93.3L481.61 167.92A12 12 0 0 1 475.11 190L473.26 190A12 12 0 0 1 466.76 188.08Z" />
    </svg>
);

export default Logo;
