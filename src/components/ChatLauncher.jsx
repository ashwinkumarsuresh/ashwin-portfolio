import React, { useState, useEffect, lazy, Suspense } from 'react';
import { MessageCircle, X } from 'lucide-react';

// Eager launcher + lazy panel (eng-review decisions 6A/14A):
// the launcher ships in the main bundle so the 'open-digital-twin' CustomEvent
// always has a listener; the panel (react-markdown, framer-motion) code-splits
// and loads on first open. Hovering the case-study CTA region prefetches it.
const ChatPanel = lazy(() => import('./ChatPanel'));
const prefetchPanel = () => import('./ChatPanel');

const ChatLauncher = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [hasOpened, setHasOpened] = useState(false);

    useEffect(() => {
        const open = () => {
            setIsOpen(true);
            setHasOpened(true);
        };
        window.addEventListener('open-digital-twin', open);
        return () => window.removeEventListener('open-digital-twin', open);
    }, []);

    const toggle = () => {
        setIsOpen((prev) => !prev);
        setHasOpened(true);
    };

    return (
        <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 flex flex-col items-end">
            {hasOpened && (
                <Suspense
                    fallback={
                        isOpen ? (
                            <div className="mb-4 w-[400px] max-w-[calc(100vw-2rem)] bg-paper border border-ink p-6 font-sans text-sm text-ink-soft">
                                Loading the assistant…
                            </div>
                        ) : null
                    }
                >
                    <ChatPanel isOpen={isOpen} onClose={() => setIsOpen(false)} />
                </Suspense>
            )}

            <button
                type="button"
                onClick={toggle}
                onMouseEnter={prefetchPanel}
                onFocus={prefetchPanel}
                aria-label={isOpen ? 'Close the assistant' : 'Ask my AI assistant'}
                className="flex items-center gap-2.5 bg-paper text-ink border border-ink rounded-[2px] p-3.5 sm:px-4 sm:py-3 font-sans text-sm font-medium hover:bg-ink hover:text-paper transition-colors shadow-[3px_3px_0_#d0cbbd]"
            >
                {isOpen ? <X className="w-4 h-4" /> : <MessageCircle className="w-4 h-4" />}
                {/* Icon only on phones, where a label would cover the page's own buttons. */}
                <span className="hidden sm:inline">{isOpen ? 'Close' : 'Ask my AI assistant'}</span>
            </button>
        </div>
    );
};

export default ChatLauncher;
