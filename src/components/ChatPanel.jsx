import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { askAssistant } from '../lib/assistant';
import { openPlace } from '../lib/assistantTools';
import AssistantCards from './AssistantCards';

// Lazy-loaded chat panel (split out of the old ChatWidget). framer-motion and
// the Firebase SDK are allowed HERE ONLY — this chunk loads on first open, never
// in the main bundle (eng-review decision 14A). The retry/localStorage behavior
// is pinned by the regression suite.
const MAX_RETRIES = 2;

// Shown until the visitor sends a first message. Each one can be answered from
// data/profile.js, and the last two show off the assistant's tools.
const STARTERS = [
    'How has Ashwin cut software costs?',
    'What does he do at Dine Brands?',
    'Show me the demand forecasting work',
    'Help me email Ashwin',
];

const welcome = () => ({
    id: Date.now(),
    text: "Hi! I'm Ashwin's AI assistant. Ask me anything about his experience, projects, or skills! I can also show you his work or help you write to him.",
    sender: 'bot',
    timestamp: new Date().toISOString(),
    isWelcome: true,
});

// The saved conversation, or a fresh welcome if there is none.
const loadMessages = () => {
    try {
        const stored = JSON.parse(localStorage.getItem('chat_messages'));
        if (Array.isArray(stored) && stored.length) return stored;
    } catch {
        // Unreadable history: start over.
    }
    return [welcome()];
};

const Starters = ({ onAsk }) => (
    <div role="group" aria-label="Suggested questions" className="flex flex-col items-start gap-2">
        {STARTERS.map((q) => (
            <button
                key={q}
                type="button"
                onClick={() => onAsk(q)}
                className="px-3.5 py-2 text-base font-semibold text-left bg-white border-2 border-ink hover:bg-sun transition-colors"
            >
                {q}
            </button>
        ))}
    </div>
);

const ChatPanel = ({ isOpen, onClose }) => {
    const [messages, setMessages] = useState(loadMessages);
    const [inputMessage, setInputMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);
    const listRef = useRef(null);
    const isOpenRef = useRef(isOpen);
    const chatRef = useRef(0); // goes up when the chat is cleared

    useEffect(() => {
        isOpenRef.current = isOpen;
    }, [isOpen]);

    // Scroll down for each new message, but not while a draft is being edited
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages.length]);

    // Keeps a visitor's edits to an email draft, for later messages and reloads.
    const updateActions = (id, actions) => {
        setMessages((current) => {
            const next = current.map((m) => (m.id === id ? { ...m, actions } : m));
            localStorage.setItem('chat_messages', JSON.stringify(next));
            return next;
        });
    };

    // Starts over. A reply still on its way belongs to the old chat and is dropped.
    const clearChat = () => {
        chatRef.current += 1;
        localStorage.removeItem('chat_messages');
        setMessages([welcome()]);
        setIsLoading(false);
        // The button is about to go. Not the text box: that opens the keyboard on phones.
        listRef.current?.focus();
    };

    const sendMessage = async (message = inputMessage) => {
        const text = message.trim();
        if (!text || isLoading) return;

        const userMessage = {
            id: Date.now(),
            text,
            sender: 'user',
            timestamp: new Date().toISOString(),
        };

        const chat = chatRef.current;
        const priorMessages = messages;
        const updatedMessages = [...priorMessages, userMessage];
        setMessages(updatedMessages);
        localStorage.setItem('chat_messages', JSON.stringify(updatedMessages));
        setInputMessage('');
        setIsLoading(true);

        let botMessage;
        for (let attempt = 0; attempt <= MAX_RETRIES && chat === chatRef.current; attempt++) {
            try {
                const reply = await askAssistant(priorMessages, text);
                botMessage = {
                    id: Date.now() + 1,
                    text: reply.text,
                    actions: reply.actions,
                    sender: 'bot',
                    timestamp: new Date().toISOString(),
                };
                break;
            } catch (error) {
                console.error('Error sending message:', error);
                if (attempt < MAX_RETRIES) {
                    // Backoff: 1s, then 2s
                    await new Promise((resolve) => setTimeout(resolve, 1000 * (attempt + 1)));
                }
            }
        }

        if (chat !== chatRef.current) return;

        if (!botMessage) {
            botMessage = {
                id: Date.now() + 1,
                text: "Sorry, I'm having trouble connecting right now. Please try again later.",
                sender: 'bot',
                timestamp: new Date().toISOString(),
                isError: true,
            };
        }

        // Build on the latest messages: a draft may have been edited meanwhile.
        setMessages((current) => {
            const next = [...current, botMessage];
            localStorage.setItem('chat_messages', JSON.stringify(next));
            return next;
        });
        setIsLoading(false);

        // Not if they closed the chat while waiting.
        const toOpen = botMessage.actions?.find((a) => a.type === 'show' && a.openNow);
        if (toOpen && isOpenRef.current) openPlace(toOpen.place);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                    className="mb-4 w-[400px] h-[600px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-8rem)] bg-white text-ink border-2 border-ink flex flex-col overflow-hidden"
                >
                    {/* Header */}
                    <div className="p-4 flex items-center justify-between bg-ink text-white">
                        <div className="flex items-center gap-3">
                            {/* No room for it on phones, next to the buttons. */}
                            <div className="hidden sm:flex w-10 h-10 shrink-0 bg-sun text-ink items-center justify-center">
                                <MessageCircle className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-bold text-[17px] leading-tight">Ashwin&rsquo;s AI Assistant</h3>
                                <p className="text-[13px] sm:text-sm text-lilac">Answers from this site’s own facts</p>
                            </div>
                        </div>
                        <div className="flex items-center shrink-0">
                            {messages.some((m) => m.sender === 'user') && (
                                <button
                                    type="button"
                                    onClick={clearChat}
                                    className="p-2 text-base font-semibold text-white underline underline-offset-4 hover:text-sun transition-colors"
                                    aria-label="Clear chat"
                                >
                                    Clear
                                </button>
                            )}
                            <button
                                onClick={onClose}
                                className="p-2 -mr-2 text-white hover:text-sun transition-colors"
                                aria-label="Close chat"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {/* Messages */}
                    <div ref={listRef} tabIndex={-1} className="flex-1 overflow-y-auto p-4 space-y-3 focus:outline-none">
                        {messages.map((message) => (
                            <motion.div
                                key={message.id}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.25 }}
                                className={`flex flex-col ${message.sender === 'user' ? 'items-end' : 'items-start'}`}
                            >
                                <div
                                    className={`max-w-[85%] px-3.5 py-2 text-base ${message.sender === 'user'
                                        ? 'bg-ink text-white'
                                        : message.isError
                                            ? 'bg-rose text-ink'
                                            : 'bg-mist text-ink'
                                        }`}
                                >
                                    {message.sender === 'bot' ? (
                                        <div className="prose prose-sm max-w-none prose-p:my-1 prose-ul:my-1 prose-li:my-0 text-ink">
                                            <ReactMarkdown>{message.text}</ReactMarkdown>
                                        </div>
                                    ) : (
                                        <p className="whitespace-pre-wrap">{message.text}</p>
                                    )}
                                </div>
                                {message.actions?.length > 0 && (
                                    <AssistantCards
                                        actions={message.actions}
                                        onChange={(actions) => updateActions(message.id, actions)}
                                        onLeave={onClose}
                                    />
                                )}
                            </motion.div>
                        ))}

                        {!messages.some((m) => m.sender === 'user') && (
                            <Starters onAsk={sendMessage} />
                        )}

                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-mist text-ink px-3.5 py-2 flex items-center gap-2">
                                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                    <span className="text-base">Thinking…</span>
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="p-3 border-t-2 border-ink">
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={inputMessage}
                                onChange={(e) => setInputMessage(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Ask about the work above…"
                                className="flex-1 min-w-0 bg-white border-2 border-rule-soft text-ink px-3.5 py-2 text-base focus:outline-none focus:border-ink"
                                disabled={isLoading}
                            />
                            <button
                                onClick={() => sendMessage()}
                                disabled={isLoading || !inputMessage.trim()}
                                aria-label="Send message"
                                className="bg-sun px-3.5 hover:bg-ink hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ChatPanel;
