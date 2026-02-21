// 빛과소금 — Hash Router
// 간단한 SPA 라우터

export class Router {
    constructor() {
        this.routes = {};
        this.beforeEach = null;
        window.addEventListener('hashchange', () => this.resolve());
    }

    on(path, handler) {
        this.routes[path] = handler;
        return this;
    }

    resolve() {
        const hash = window.location.hash.slice(1) || '/';

        // Scroll to top on route change
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Before each hook
        if (this.beforeEach) this.beforeEach(hash);

        // Try exact match first
        if (this.routes[hash]) {
            this.routes[hash]();
            return;
        }

        // Try parameterized routes
        for (const [pattern, handler] of Object.entries(this.routes)) {
            const params = this.matchRoute(pattern, hash);
            if (params) {
                handler(params);
                return;
            }
        }

        // 404 fallback
        if (this.routes['/']) {
            this.routes['/']();
        }
    }

    matchRoute(pattern, hash) {
        const patternParts = pattern.split('/');
        const hashParts = hash.split('/');

        if (patternParts.length !== hashParts.length) return null;

        const params = {};
        for (let i = 0; i < patternParts.length; i++) {
            if (patternParts[i].startsWith(':')) {
                params[patternParts[i].slice(1)] = hashParts[i];
            } else if (patternParts[i] !== hashParts[i]) {
                return null;
            }
        }
        return params;
    }

    navigate(path) {
        window.location.hash = path;
    }

    start() {
        this.resolve();
    }
}
