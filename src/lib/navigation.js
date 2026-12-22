import { useEffect, useState } from 'react';

export const isAtlasPath = (pathname) => /^\/atlas\/?$/.test(pathname);

const CASE_STUDY_EVENT = 'open-case-study';

// Opens a project's case study from anywhere on the home page, chat included.
export const openCaseStudy = (id) => window.dispatchEvent(new CustomEvent(CASE_STUDY_EVENT, { detail: id }));

// State for the case study a section is showing. It answers openCaseStudy() for
// the section's own projects, and a /#project-id link opens that project on load.
export function useCaseStudy(projects) {
    const [open, setOpen] = useState(
        () => projects.find((p) => `#${p.id}` === window.location.hash) ?? null
    );
    useEffect(() => {
        const onOpen = (e) => {
            const project = projects.find((p) => p.id === e.detail);
            if (project) setOpen(project);
        };
        window.addEventListener(CASE_STUDY_EVENT, onOpen);
        return () => window.removeEventListener(CASE_STUDY_EVENT, onOpen);
    }, [projects]);
    return [open, setOpen];
}
