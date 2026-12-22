import React from 'react';

// A row of toggle buttons where exactly one is on.
const ViewTabs = ({ label, options, active, onChange }) => (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
        {options.map((o) => (
            <button
                key={o.id}
                type="button"
                aria-pressed={o.id === active}
                onClick={() => onChange(o.id)}
                className={`min-h-11 px-4 text-base font-semibold ${
                    o.id === active ? 'bg-ink text-white' : 'bg-mist text-ink hover:bg-sky'
                }`}
            >
                {o.label}
            </button>
        ))}
    </div>
);

export default ViewTabs;
