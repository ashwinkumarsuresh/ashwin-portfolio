import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AtlasPage from '../AtlasPage';

describe('AtlasPage', () => {
    it('renders the headline, counts, map and every trip', () => {
        render(<AtlasPage />);
        expect(screen.getByRole('heading', { level: 1, name: 'Days off are for national parks' })).toBeInTheDocument();
        expect(screen.getByText(/35 national parks in 12 states, and 26 trips since 2021/)).toBeInTheDocument();
        expect(screen.getByRole('region', { name: 'Map of trips' })).toBeInTheDocument();
        expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(31);
        expect(screen.getByRole('heading', { level: 3, name: 'Before 2021' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Zion: Zion National Park' })).toBeInTheDocument();
        expect(document.title).toMatch(/Travel atlas/);
    });

    it('opens on the state with the most parks and shows the parks of any other', async () => {
        const user = userEvent.setup();
        render(<AtlasPage />);
        expect(screen.getByRole('heading', { name: 'national parks in California' })).toBeInTheDocument();
        await user.click(screen.getByRole('button', { name: '1 national park in Maine' }));
        expect(screen.getByText('Acadia.')).toBeInTheDocument();
    });

    it('shows the months the trips site knows and every park on its trip', () => {
        render(<AtlasPage />);
        const catalina = document.getElementById('trip-catalina-2022');
        expect(within(catalina).getByText('Aug')).toBeInTheDocument();
        const southwest = document.getElementById('trip-thanksgiving-southwest-2022');
        expect(southwest).toHaveTextContent(
            'Carlsbad Caverns, Guadalupe Mountains, White Sands, Saguaro and Chiricahua'
        );
    });

    it('filters the timeline and the map together', async () => {
        const user = userEvent.setup();
        render(<AtlasPage />);
        const pinsBefore = screen.getAllByRole('button', { name: /:/ }).length;
        await user.click(screen.getByRole('button', { name: 'Road trips' }));
        expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(6);
        expect(screen.getAllByRole('button', { name: /:/ }).length).toBeLessThan(pinsBefore);
        await user.click(screen.getByRole('button', { name: 'Cities' }));
        expect(screen.getAllByRole('heading', { level: 4 }).map((h) => h.textContent)).toContain('New York City');
    });

    it('opens the trips at a pin and highlights them in the timeline', async () => {
        const user = userEvent.setup();
        render(<AtlasPage />);
        await user.click(screen.getByRole('button', { name: 'Las Vegas: 3 trips' }));
        const panel = screen.getByRole('heading', { level: 2, name: 'Las Vegas' }).closest('div').parentElement;
        expect(within(panel).getAllByRole('link')).toHaveLength(3);
        expect(document.getElementById('trip-las-vegas-2024')).toHaveAttribute('data-highlighted');
        expect(document.querySelectorAll('[data-highlighted]')).toHaveLength(3);
        await user.click(screen.getByRole('button', { name: 'Close' }));
        expect(screen.queryByRole('heading', { level: 2, name: 'Las Vegas' })).toBeNull();
    });
});
