import { useEffect, useRef, type RefObject } from 'react';

const modalStack: symbol[] = [];
/** Nested modals own Escape/Tab in stack order and return focus to their opener. */
export function useModalFocus(open: boolean, container: RefObject<HTMLElement>, onEscape: () => void, preferred?: RefObject<HTMLElement>) {
    const escape = useRef(onEscape);
    escape.current = onEscape;
    useEffect(() => {
        if (!open || !container.current) return;
        const token = Symbol('modal');
        const previous = document.activeElement as HTMLElement | null;
        modalStack.push(token);
        const nodes = () => Array.from(container.current?.querySelectorAll<HTMLElement>('button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], summary, [tabindex="0"]') || [])
            .filter(node => !node.closest('[hidden], [inert]') && node.getClientRects().length > 0);
        const focusFirst = () => (preferred?.current || nodes()[0] || container.current)?.focus();
        focusFirst();
        const onKey = (event: KeyboardEvent) => {
            if (modalStack.at(-1) !== token) return;
            if (event.key === 'Escape') { event.preventDefault(); event.stopImmediatePropagation(); escape.current(); }
            if (event.key === 'Tab') {
                const controls = nodes(); const first = controls[0], last = controls.at(-1);
                if (!first) { event.preventDefault(); container.current?.focus(); return; }
                if (!container.current?.contains(document.activeElement) || (event.shiftKey ? document.activeElement === first : document.activeElement === last)) {
                    event.preventDefault(); (event.shiftKey ? last : first)?.focus();
                }
            }
        };
        const onFocus = (event: FocusEvent) => {
            if (modalStack.at(-1) === token && !container.current?.contains(event.target as Node)) focusFirst();
        };
        document.addEventListener('keydown', onKey, true);
        document.addEventListener('focusin', onFocus);
        return () => {
            const top = modalStack.at(-1) === token;
            const index = modalStack.indexOf(token); if (index >= 0) modalStack.splice(index, 1);
            document.removeEventListener('keydown', onKey, true);
            document.removeEventListener('focusin', onFocus);
            if (top && previous?.isConnected) previous.focus();
        };
    }, [open, container, preferred]);
}
