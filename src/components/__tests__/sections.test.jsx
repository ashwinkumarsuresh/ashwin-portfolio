import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { openCaseStudy } from '../../lib/navigation';
import Hero from '../Hero';
import SelectedWork from '../SelectedWork';
import Navbar from '../Navbar';
import Experience from '../Experience';
import GuestCheck from '../GuestCheck';
import Footer from '../Footer';
import { numbers, moreWork } from '../../data/profile';

describe('Hero', () => {
    it('leads with the software bill, for any industry', () => {
        render(<Hero />);
        expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
            'The fastest payback from gen AI isn’t a chatbot. It’s the software bill.'
        );
        expect(screen.getByText(/AI first, whatever the industry/)).toBeInTheDocument();
    });

    it('draws every bar as tall as its number', () => {
        render(<Hero />);
        const heights = screen.getAllByTestId('bar').map((b) => parseFloat(b.style.height));
        expect(heights).toHaveLength(numbers.length);
        numbers.forEach((n, i) => {
            expect(parseFloat(n.num.split('–').at(-1)), n.title).toBe(n.value);
            expect(heights[i] / heights[0], n.title).toBeCloseTo(n.value / numbers[0].value);
        });
    });

    it('each bar shows its own story when chosen', async () => {
        const user = userEvent.setup();
        render(<Hero />);
        for (const n of numbers) {
            const bar = screen.getByRole('button', { name: `${n.num} ${n.title}` });
            await user.click(bar);
            expect(bar).toHaveAttribute('aria-pressed', 'true');
            expect(screen.getByRole('heading', { level: 2, name: n.title })).toBeInTheDocument();
            expect(screen.getByText(n.text)).toBeInTheDocument();
        }
        expect(screen.getAllByRole('button', { pressed: true })).toHaveLength(1);
    });
});

describe('SelectedWork', () => {
    it('follows the business day, then lists the work that runs itself', () => {
        render(<SelectedWork />);
        expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual([
            'Know what to fix first',
            'See the rush coming',
            'Suggest the right next thing',
            'Let the routine work run itself',
        ]);
        for (const w of moreWork) expect(screen.getByRole('heading', { level: 3, name: w.title })).toBeInTheDocument();
        expect(screen.getAllByText(/made-up data/)).toHaveLength(2);
    });

    it('the portal example switches views', async () => {
        const user = userEvent.setup();
        render(<SelectedWork />);
        await user.click(screen.getByRole('button', { name: 'Customer feedback' }));
        expect(screen.getByRole('heading', { name: 'Pickup delays stood out yesterday' })).toBeInTheDocument();
    });

    it.each([
        ['See how the portal works', 'AI-first manager portal'],
        ['See the forecast up close', 'Demand forecasting'],
        ['Try the recommender', 'Recommendation engine'],
    ])('"%s" opens its case study, labelled as made up, and closes', async (link, title) => {
        const user = userEvent.setup();
        render(<SelectedWork />);
        await user.click(screen.getByRole('button', { name: link }));
        const dialog = screen.getByRole('dialog', { name: title });
        expect(within(dialog).getByText('Example with made-up data')).toBeInTheDocument();
        await user.click(within(dialog).getByRole('button', { name: /close case study/i }));
        expect(screen.queryByRole('dialog')).toBeNull();
    });

    it('switching channel updates the forecast', async () => {
        const user = userEvent.setup();
        render(<SelectedWork />);
        await user.click(screen.getByRole('button', { name: 'See the forecast up close' }));
        expect(screen.getByText(/Peak at 12 pm · \$1,340/)).toBeInTheDocument();
        await user.click(screen.getByRole('button', { name: 'Pickup' }));
        expect(screen.getByRole('button', { name: 'Pickup' })).toHaveAttribute('aria-pressed', 'true');
        expect(screen.getByText(/Peak at 12 pm · \$480/)).toBeInTheDocument();
    });
});

describe('opening a case study from elsewhere', () => {
    const page = (
        <>
            <SelectedWork />
            <Footer />
        </>
    );

    it('the section that owns the project shows it', () => {
        render(page);
        act(() => openCaseStudy('gm-portal'));
        expect(screen.getByRole('dialog', { name: 'AI-first manager portal' })).toBeInTheDocument();
    });

    it('works for the assistant’s own case study and ignores unknown ids', () => {
        render(page);
        act(() => openCaseStudy('nope'));
        expect(screen.queryByRole('dialog')).toBeNull();
        act(() => openCaseStudy('site-assistant'));
        expect(screen.getByRole('dialog', { name: 'The assistant on this site' })).toBeInTheDocument();
    });

    it('a /#project link opens it on load', () => {
        window.location.hash = '#demand-forecasting';
        render(page);
        expect(screen.getByRole('dialog', { name: 'Demand forecasting' })).toBeInTheDocument();
        window.location.hash = '';
    });
});

describe('Navbar', () => {
    it('links to every section, the travel page and the résumé', () => {
        render(<Navbar />);
        const links = screen.getAllByRole('link').map((a) => [a.textContent, a.getAttribute('href')]);
        expect(links).toEqual([
            ['Ashwin Kumar Suresh', '#about'],
            ['Work', '#projects'],
            ['Experience', '#experience'],
            ['Travel', '/atlas'],
            ['Résumé', '/Ashwin-Suresh-Resume.pdf'],
            ['Contact', '#contact'],
        ]);
    });

    it('shows the logo beside the name without changing what screen readers hear', () => {
        render(<Navbar />);
        const home = screen.getByRole('link', { name: 'Ashwin Kumar Suresh' });
        expect(home.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    });
});

describe('Experience', () => {
    it('shows every role, the toolkit and the degree', () => {
        render(<Experience />);
        ['Senior Manager, AI & BI Architecture', 'BI Architect', 'Senior Software Engineer', 'BI Developer', 'BI Analyst', 'Developer'].forEach(
            (role) => expect(screen.getByText(role)).toBeInTheDocument()
        );
        expect(screen.getByText(/LangChain, ADK, Strands/)).toHaveTextContent(
            'B.E. in Electronics and Control Engineering, Sathyabama University.'
        );
    });
});

describe('GuestCheck', () => {
    it('adds up to the software savings', () => {
        render(<GuestCheck />);
        expect(screen.getByText('Off the software bill').closest('p')).toHaveTextContent('Off the software bill $4 million');
        expect(screen.getByText('sent back')).toBeInTheDocument();
    });
});

describe('Footer', () => {
    it('invites a look at the software bill and links out', () => {
        render(<Footer />);
        expect(screen.getByRole('heading', { name: 'Let’s look at your software bill' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /vinomashwin@gmail.com/i })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument();
        expect(document.getElementById('case-study')).toBeInTheDocument();
    });

    it('"Ask my AI assistant" opens the chat', async () => {
        const user = userEvent.setup();
        const handler = vi.fn();
        window.addEventListener('open-digital-twin', handler);
        render(<Footer />);
        await user.click(screen.getByRole('button', { name: 'Ask my AI assistant' }));
        expect(handler).toHaveBeenCalledTimes(1);
        window.removeEventListener('open-digital-twin', handler);
    });

    it('"How I built it" shows both versions, and its button closes the dialog before opening the chat', async () => {
        const user = userEvent.setup();
        const handler = vi.fn();
        window.addEventListener('open-digital-twin', handler);
        render(<Footer />);
        await user.click(screen.getByRole('button', { name: 'How I built it' }));
        const dialog = screen.getByRole('dialog', { name: 'The assistant on this site' });
        expect(within(dialog).getByRole('img', { name: /how the assistant works today/i })).toBeInTheDocument();
        expect(within(dialog).queryByText(/made-up data/i)).toBeNull();
        await user.click(within(dialog).getByRole('button', { name: 'First version' }));
        expect(within(dialog).getByRole('img', { name: /diagram of the first version/i })).toBeInTheDocument();
        await user.click(within(dialog).getByRole('button', { name: 'Ask my AI assistant' }));
        expect(handler).toHaveBeenCalledTimes(1);
        expect(screen.queryByRole('dialog')).toBeNull();
        window.removeEventListener('open-digital-twin', handler);
    });
});
