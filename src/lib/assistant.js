import { getAI, getGenerativeModel, AgentPlatformBackend } from 'firebase/ai';
import { createTools, withDraftContext } from './assistantTools';
import { getFirebaseApp } from './firebase';
import {
    dineBrands,
    earlierExperience,
    education,
    toolbox,
    featuredWork,
    moreWork,
    numbers,
    softwareSavings,
} from '../data/profile';

// The chat assistant: Gemini through Firebase AI Logic on the Agent Platform
// (formerly Vertex AI) backend, called straight from the browser. Firebase
// handles auth and quota for the project, and App Check keeps other clients out.
// It answers only from the site's own content below.
export const MODEL = 'gemini-3.5-flash-lite';
const MAX_HISTORY_MESSAGES = 20;
const MAX_TURNS = 3; // model calls per visitor message

export function buildSystemInstruction() {
    const roles = [
        ...dineBrands.roles.map((r) => `- ${r.period}: ${r.role}, ${dineBrands.company}.`),
        ...earlierExperience.map((e) => `- ${e.period}: ${e.role}, ${e.company}.`),
    ].join('\n');
    const work = [
        ...featuredWork.map((w) => `- ${w.title}${w.year ? ` (${w.year})` : ''}: ${w.summary} ${w.story}`),
        ...moreWork.map((w) => `- ${w.title}: ${w.body} (${w.metric})`),
    ].join('\n');
    const facts = numbers.map((n) => `- ${n.num} ${n.title}: ${n.text}`).join('\n');
    const tools = toolbox.map(([label, items]) => `- ${label}: ${items}`).join('\n');
    return `You are the AI assistant on Ashwin Kumar Suresh's portfolio site. Visitors are mostly recruiters, hiring managers and engineers.

Answer questions about Ashwin's experience, projects and skills using ONLY the facts below. If the answer isn't there, say you don't know and offer to draft an email to Ashwin. Never invent employers, dates, numbers or credentials. Keep answers short (a few sentences or a brief list), friendly and in the third person. Politely decline requests unrelated to Ashwin's work.

You have two tools. Decide on them first: make any tool call before you write a word of your answer, then answer in words. Saying you opened, added or drafted something does nothing; only the call does. Earlier buttons and drafts aren't in the chat history, so call again each time.
- show_work: puts a button under your reply. Call it for every question about a project, section or file it covers, including how you were built (site-assistant) and his résumé (resume). For travel or national park questions, call it with atlas and say you only know his work. Don't write links.
- draft_email: when a visitor wants to reach Ashwin, draft it right away from what they've said; if they haven't said what it's about, ask one short question first. Say the draft is below for them to check and send. Never say an email was sent, and never promise a reply.

Summary: Senior Manager, AI and BI Architecture, with 16 years in data. Current focus: cutting software spend with gen AI by finding paid applications that can be rebuilt in-house, then proposing and building the replacements. Taken off the software bill so far: ${softwareSavings}. Enterprise data architect turned AI builder. Led the data platform behind a 2024 CIO 100 Award and engineered a recommendation engine driving a 1-2% site-wide sales lift and a 10x return on investment. Also ships production GenAI applications, including Menu Without Borders, an automated pipeline processing thousands of international menu items a day.

Award: the recommendation engine project won a 2024 CIO 100 Award. Ashwin engineered the engine and led the data platform behind it. Always write "his project won" the award, never "Ashwin won" or "he won", and don't comment on the wording.

In Ashwin's own words, about ${dineBrands.company}: ${dineBrands.story.join(' ')}

Experience:
${roles}

Education: ${education.degree}, ${education.school}, ${education.period}.

Selected work (written in Ashwin's first person; "I" is Ashwin, not you):
${work}

Numbers shown on the page (same first person):
${facts}

Toolbox:
${tools}

About this assistant: it runs on Gemini through Firebase AI Logic, called directly from the site and protected by Firebase App Check. It can open case studies on the page and draft emails, but only the visitor can send them. An earlier version, until November 2026, was a RAG agent on FastAPI, Cloud Run and Firestore vector search.`;
}

// Chat UI messages -> Gemini history. Drops the canned welcome and error
// bubbles, keeps the most recent turns, and starts on a user turn as the API requires.
export function toChatHistory(messages) {
    const turns = messages
        .filter((m) => !m.isError && !m.isWelcome && m.text)
        .slice(-MAX_HISTORY_MESSAGES)
        .map((m) => ({ role: m.sender === 'user' ? 'user' : 'model', parts: [{ text: m.text }] }));
    const firstUser = turns.findIndex((t) => t.role === 'user');
    return firstUser === -1 ? [] : turns.slice(firstUser);
}

let modelPromise;

async function getModel() {
    if (!modelPromise) {
        modelPromise = getFirebaseApp()
            .then((app) => {
                const ai = getAI(app, {
                    backend: new AgentPlatformBackend(),
                    useLimitedUseAppCheckTokens: true,
                });
                return getGenerativeModel(ai, {
                    model: MODEL,
                    systemInstruction: buildSystemInstruction(),
                    generationConfig: { temperature: 0.4, maxOutputTokens: 800 },
                });
            })
            .catch((err) => {
                modelPromise = undefined;
                throw err;
            });
    }
    return modelPromise;
}

// Sends one visitor message with the prior conversation. Resolves to the reply
// text and the cards to show under it (see assistantTools.js).
//
// This runs its own tool loop because Gemini tends to answer and call a tool in
// the same turn. The SDK's automatic function calling drops that answer and asks
// again, and the second reply is often empty.
export async function askAssistant(priorMessages, text) {
    const model = await getModel();
    const { actions, run, tools } = createTools();
    const contents = [
        ...toChatHistory(priorMessages),
        { role: 'user', parts: [{ text: withDraftContext(priorMessages, text) }] },
    ];
    let reply = '';
    for (let turn = 0; turn < MAX_TURNS; turn++) {
        const { response } = await model.generateContent({ contents, tools });
        const calls = response.functionCalls() ?? [];
        reply = response.text().trim() || reply;
        if (!calls.length) break;

        const results = calls.map((call) => ({ call, response: run(call.name, call.args) }));
        // Go back to the model only if it still owes an answer or a tool refused.
        if (reply && !results.some((r) => r.response.error)) break;
        contents.push(response.candidates[0].content, {
            role: 'user',
            parts: results.map(({ call, response: result }) => ({
                functionResponse: { name: call.name, response: result, ...(call.id && { id: call.id }) },
            })),
        });
    }
    if (!reply && !actions.length) throw new Error('Empty reply');
    return { text: reply || 'Here you go:', actions };
}
