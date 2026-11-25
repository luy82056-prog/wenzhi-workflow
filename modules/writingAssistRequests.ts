/** Requests are scoped to one renderer; cancelling one editor cannot stop another. */
export class WritingAssistRequests {
    private pending = new Map<string, AbortController>();
    private key(owner: number, id: string) { return `${owner}:${id}`; }
    async run<T>(owner: number, id: unknown, task: (signal: AbortSignal) => Promise<T>): Promise<T> {
        if (id !== undefined && (typeof id !== 'string' || !/^[a-zA-Z0-9_-]{8,120}$/.test(id))) throw new Error('编辑请求标识无效');
        const key = typeof id === 'string' ? this.key(owner, id) : null;
        if (key && this.pending.has(key)) throw new Error('编辑请求正在处理，请勿重复提交');
        const controller = new AbortController();
        if (key) this.pending.set(key, controller);
        try {
            const result = await task(controller.signal);
            controller.signal.throwIfAborted();
            return result;
        } finally { if (key) this.pending.delete(key); }
    }
    cancel(owner: number, id: unknown): boolean {
        if (typeof id !== 'string') return false;
        const controller = this.pending.get(this.key(owner, id));
        if (!controller) return false;
        controller.abort();
        return true;
    }
}
export const writingAssistRequests = new WritingAssistRequests();
