import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Hero from '../Hero';
import SelectedWork from '../SelectedWork';
import Navbar from '../Navbar';
import Experience from '../Experience';
import Footer from '../Footer';
import { featuredWork } from '../../data/profile';

describe('Hero (masthead)', () => {
    it('renders role, name, the owner-written lead and both actions', () => {
        render(<Hero />);
        expect(screen.getByText(/senior manager, ai & bi architecture/i)).toBeInTheDocument();
        expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Ashwin Kumar\s*Suresh/);
        expect(screen.getByText(/fastest payback from gen AI/)).toBeInTheDocument();
        expect(screen.getByText(/2024 CIO 100 Award/)).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /view my work/i })).toHaveAttribute('href', '#projects');
        expect(screen.getByRole('link', { name: /get in touch/i })).toHaveAttribute('href', '#contact');
    });
});

describe('SelectedWork', () => {
    it('leads with the featured projects, dated where known, then the rest', () => {
        render(<SelectedWork />);
        const names = screen.getAllByRole('button').map((b) => b.textContent);
        expect(names).toEqual(['AI-first GM portal', 'Demand forecasting', 'Menu recommendations', 'The assistant on this site']);
        expect(screen.getByText('Restaurant operations · 2026')).toBeInTheDocument();
        expect(screen.getByText('Labor planning · 2026')).toBeInTheDocument();
        expect(screen.getByText('Personalization')).toBeInTheDocument();
        expect(screen.getByText(/15 shipped or enabled, 4 stopped/)).toBeInTheDocument();
        expect(screen.getByText('Menu Without Borders')).toBeInTheDocument();
    });

    it('every featured project opens its own dialog and closes; examples are labelled synthetic', async () => {
        const user = userEvent.setup();
        render(<SelectedWork />);
        for (const { id, title } of featuredWork) {
            await user.click(screen.getByRole('button', { name: title }));
            const dialog = screen.getByRole('dialog', { name: title });
            if (id !== 'site-assistant') expect(within(dialog).getByText(/synthetic data/i)).toBeInTheDocument();
            await user.click(within(dialog).getByRole('button', { name: /close case study/i }));
            expect(screen.queryByRole('dialog')).toBeNull();
        }
    });

    it('switching channel updates the forecast', async () => {
        const user = userEvent.setup();
        render(<SelectedWork />);
        await user.click(screen.getByRole('button', { name: 'Demand forecasting' }));
        expect(screen.getByText(/Peak at 12 pm · \$1,340/)).toBeInTheDocument();
        await user.click(screen.getByRole('button', { name: 'Pickup' }));
        expect(screen.getByRole('button', { name: 'Pickup' })).toHaveAttribute('aria-pressed', 'true');
        expect(screen.getByText(/Peak at 12 pm · \$480/)).toBeInTheDocument();
    });
});

describe('The assistant project', () => {
    const openProject = async () => {
        const user = userEvent.setup();
        render(<SelectedWork />);
        await user.click(screen.getByRole('button', { name: 'The assistant on this site' }));
        return user;
    };

    it('shows the current build, then the first version', async () => {
        const user = await openProject();
        expect(screen.getByRole('img', { name: /how the assistant works today/i })).toBeInTheDocument();
        expect(screen.queryByText(/synthetic data/i)).toBeNull();
        await user.click(screen.getByRole('button', { name: 'First version' }));
        expect(screen.getByRole('img', { name: /diagram of the first version/i })).toBeInTheDocument();
    });

    it('"Try the assistant" closes the dialog and opens the chat once', async () => {
        const user = await openProject();
        const handler = vi.fn();
        window.addEventListener('open-digital-twin', handler);
        await user.click(screen.getByRole('button', { name: /try the assistant/i }));
        expect(handler).toHaveBeenCalledTimes(1);
        expect(screen.queryByRole('dialog')).toBeNull();
        window.removeEventListener('open-digital-twin', handler);
    });
});

describe('Navbar', () => {
    it('links match the anchor map and #skills is gone', () => {
        render(<Navbar />);
        const hrefs = screen.getAllByRole('link').map((a) => a.getAttribute('href'));
        ['#about', '/Ashwin-Suresh-Resume.pdf', '#projects', '#experience', '/atlas', '#contact'].forEach((id) =>
            expect(hrefs).toContain(id)
        );
        expect(hrefs).not.toContain('#skills');
    });

    it('mobile hamburger toggles the menu', async () => {
        const user = userEvent.setup();
        render(<Navbar />);
        const toggle = screen.getByRole('button', { name: /open menu/i });
        await user.click(toggle);
        expect(screen.getByRole('button', { name: /close menu/i })).toBeInTheDocument();
    });
});

describe('Experience', () => {
    it('shows the Dine Brands progression, earlier roles and the toolbox', () => {
        render(<Experience />);
        ['Senior Manager, AI & BI Architecture', 'BI Architect', 'Senior Software Engineer', 'BI Developer'].forEach((role) =>
            expect(screen.getByText(role)).toBeInTheDocument()
        );
        expect(screen.getByText(/Sathyabama University/)).toBeInTheDocument();
        expect(screen.getByText(/Agent frameworks/)).toBeInTheDocument();
    });
});

describe('Footer', () => {
    it('renders contact links and colophon, no slogans', () => {
        render(<Footer />);
        expect(screen.getByRole('link', { name: /vinomashwin@gmail.com/i })).toBeInTheDocument();
        expect(screen.getByText(/Set in Fraunces & Newsreader/)).toBeInTheDocument();
        expect(screen.queryByText(/Architecting the Future of AI/)).toBeNull();
    });
});
