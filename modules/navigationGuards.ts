import { useEffect, useRef } from 'react';

type Guard = () => boolean | Promise<boolean>;
const guards = new Set<Guard>();
let navigating = false;
/** All exit paths share the same save/discard decision; repeated clicks cannot race it. */
export async function requestNavigation(commit: () => void): Promise<boolean> {
    if (navigating) return false;
    navigating = true;
    try {
        for (const guard of [...guards].reverse()) if (!(await guard())) return false;
        commit();
        return true;
    } finally { navigating = false; }
}
export function useNavigationGuard(guard: Guard, active = true) {
    const current = useRef(guard);
    current.current = guard;
    useEffect(() => {
        if (!active) return;
        const entry = () => current.current();
        guards.add(entry);
        return () => { guards.delete(entry); };
    }, [active]);
}
