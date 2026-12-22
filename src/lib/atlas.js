// Pure helpers for the Travel atlas page. All counts on the page are derived
// from src/data/trips.json so the headline never drifts from the list.

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const FILTERS = [
    { id: 'all', label: 'All' },
    { id: 'road-trips', label: 'Road trips' },
    { id: 'parks', label: 'National parks' },
    { id: 'cities', label: 'Cities' },
];

export function matchesFilter(trip, filter) {
    switch (filter) {
        case 'road-trips':
            return trip.kind === 'road-trip';
        case 'parks':
            return trip.parks.length > 0;
        case 'cities':
            return trip.kind === 'city';
        default:
            return true;
    }
}

// "2026-03" → "Mar". Dates are kept to the month on purpose.
function monthOf(ym) {
    const m = Number(ym.split('-')[1]);
    return MONTHS[m - 1];
}

// Month label for a trip: "Mar", "Mar – Apr", or null when the date is unknown
// (the year heading above the entry is then all the page shows).
export function monthLabel(trip) {
    if (!trip.start) return null;
    const a = monthOf(trip.start);
    const b = trip.end ? monthOf(trip.end) : a;
    return a === b ? a : `${a} – ${b}`;
}

// `earlier` holds parks from the family's stamp book that predate the trip
// log: no year, but a pin and a passport stamp. They count toward parks and
// states, not toward trips or years on the road.
export function atlasStats(trips, earlier = []) {
    const all = [...trips, ...earlier];
    const parkIds = new Set(all.flatMap((t) => t.parks));
    const states = new Set(all.flatMap((t) => t.states));
    const years = trips.map((t) => t.year);
    const first = Math.min(...years);
    const last = Math.max(...years);
    return {
        trips: trips.length,
        parks: parkIds.size,
        states: states.size,
        stateList: [...states].sort(),
        firstYear: first,
        lastYear: last,
        years: last - first + 1,
    };
}

// Label for entries with no year: "Before 2021" when the log starts in 2021.
export const earlierLabel = (firstYear) => `Before ${firstYear}`;

// Mark stamp-book parks as year-less entries the page can list beside trips.
export const earlierEntries = (earlier = []) => earlier.map((e) => ({ ...e, year: null, start: null, end: null }));

// Newest year first; trips keep the hand-kept file order within a year.
// Entries with year null form the last group.
export function tripsByYear(trips) {
    const byYear = new Map();
    for (const t of trips) {
        if (!byYear.has(t.year)) byYear.set(t.year, []);
        byYear.get(t.year).push(t);
    }
    // Year-less (earlier) entries sort after the oldest year.
    return [...byYear.entries()].sort((a, b) => (b[0] ?? -Infinity) - (a[0] ?? -Infinity));
}

export const pinKey = (pin) => `${pin.lat},${pin.lng}`;

// One map pin per place: repeat visits (Las Vegas ×3, Sedona ×3…) share a pin.
export function groupPins(trips) {
    const groups = new Map();
    for (const t of trips) {
        if (!t.pin) continue;
        const key = pinKey(t.pin);
        if (!groups.has(key)) groups.set(key, { key, pin: t.pin, trips: [] });
        groups.get(key).trips.push(t);
    }
    return [...groups.values()];
}

// A short place name for a pin's label: the first place of its newest trip,
// without the state suffix ("Las Vegas, NV" → "Las Vegas").
export function pinLabel(group) {
    const t = group.trips[0];
    const place = t.places[0] || t.name;
    return place.replace(/,\s*[A-Z]{2}$/, '');
}

// US states from the Pacific to the Atlantic, the order of the parks bar graph.
const WEST_TO_EAST = [
    ['HI', 'Hawaii'], ['AK', 'Alaska'], ['WA', 'Washington'], ['OR', 'Oregon'], ['CA', 'California'],
    ['NV', 'Nevada'], ['ID', 'Idaho'], ['UT', 'Utah'], ['AZ', 'Arizona'], ['MT', 'Montana'],
    ['WY', 'Wyoming'], ['CO', 'Colorado'], ['NM', 'New Mexico'], ['ND', 'North Dakota'], ['SD', 'South Dakota'],
    ['NE', 'Nebraska'], ['TX', 'Texas'], ['KS', 'Kansas'], ['OK', 'Oklahoma'], ['MN', 'Minnesota'],
    ['IA', 'Iowa'], ['MO', 'Missouri'], ['AR', 'Arkansas'], ['LA', 'Louisiana'], ['WI', 'Wisconsin'],
    ['MS', 'Mississippi'], ['IL', 'Illinois'], ['AL', 'Alabama'], ['TN', 'Tennessee'], ['IN', 'Indiana'],
    ['KY', 'Kentucky'], ['MI', 'Michigan'], ['GA', 'Georgia'], ['OH', 'Ohio'], ['FL', 'Florida'],
    ['SC', 'South Carolina'], ['WV', 'West Virginia'], ['NC', 'North Carolina'], ['VA', 'Virginia'],
    ['PA', 'Pennsylvania'], ['DC', 'Washington, DC'], ['MD', 'Maryland'], ['DE', 'Delaware'], ['NY', 'New York'],
    ['NJ', 'New Jersey'], ['CT', 'Connecticut'], ['VT', 'Vermont'], ['MA', 'Massachusetts'],
    ['NH', 'New Hampshire'], ['RI', 'Rhode Island'], ['ME', 'Maine'],
];
const STATE_NAMES = Object.fromEntries(WEST_TO_EAST);

// ["a", "b", "c"] → "a, b and c"
export const joinNames = (names) =>
    names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : (names[0] ?? '');

// The parks visited in each state, west to east, newest trip first within a state.
export function parksByState(entries, parks) {
    const byState = new Map();
    for (const id of new Set(entries.flatMap((t) => t.parks))) {
        const { name, state } = parks[id];
        if (!byState.has(state)) byState.set(state, []);
        byState.get(state).push(name);
    }
    return WEST_TO_EAST.filter(([code]) => byState.has(code)).map(([code, name]) => ({
        code,
        name,
        parks: byState.get(code),
    }));
}

// The line under a trip's name: the parks on a parks trip, otherwise the places
// its name doesn't already give, otherwise the state.
export function tripDetail(trip, parks) {
    const isNews = (name) => !trip.name.includes(name);
    const parkNames = trip.parks.map((id) => parks[id]?.name ?? id);
    if (trip.kind === 'road-trip' || parkNames.filter(isNews).length > 1) return joinNames(parkNames);
    const places = trip.places.map((p) => p.replace(/,\s*[A-Z]{2}$/, ''));
    const news = [...new Set([...places, ...parkNames])].filter(isNews);
    return joinNames(news.length ? news : trip.states.map((s) => STATE_NAMES[s] ?? s));
}

// Two-letter state code → Census FIPS id used by us-atlas.
export const STATE_FIPS = {
    AL: '01', AK: '02', AZ: '04', AR: '05', CA: '06', CO: '08', CT: '09', DE: '10',
    DC: '11', FL: '12', GA: '13', HI: '15', ID: '16', IL: '17', IN: '18', IA: '19',
    KS: '20', KY: '21', LA: '22', ME: '23', MD: '24', MA: '25', MI: '26', MN: '27',
    MS: '28', MO: '29', MT: '30', NE: '31', NV: '32', NH: '33', NJ: '34', NM: '35',
    NY: '36', NC: '37', ND: '38', OH: '39', OK: '40', OR: '41', PA: '42', RI: '44',
    SC: '45', SD: '46', TN: '47', TX: '48', UT: '49', VT: '50', VA: '51', WA: '53',
    WV: '54', WI: '55', WY: '56',
};
