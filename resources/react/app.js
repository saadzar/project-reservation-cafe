import '../js/bootstrap';
import { Component, StrictMode, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

function showBootError(errorLike) {
    const rootElement = document.getElementById('app');

    if (!rootElement) {
        return;
    }

    const message =
        errorLike instanceof Error
            ? errorLike.message
            : typeof errorLike === 'string'
              ? errorLike
              : 'Unknown React startup error';

    rootElement.innerHTML = `
        <main style="min-height:100vh;display:grid;place-items:center;padding:24px;">
            <section style="max-width:720px;width:100%;padding:24px;border-radius:24px;background:rgba(255,248,240,0.92);border:1px solid rgba(52,31,18,0.14);box-shadow:0 24px 64px rgba(53,28,14,0.18);font-family:Instrument Sans, sans-serif;color:#20150f;">
                <p style="margin:0 0 12px;font-size:12px;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:#a14822;">React startup error</p>
                <h1 style="margin:0 0 12px;font-size:32px;line-height:1.05;">The page could not finish loading.</h1>
                <p style="margin:0;color:#715b50;line-height:1.7;">${message}</p>
            </section>
        </main>
    `;
}

class AppErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { error: null };
    }

    static getDerivedStateFromError(error) {
        return { error };
    }

    componentDidCatch(error) {
        showBootError(error);
    }

    render() {
        if (this.state.error) {
            return null;
        }

        return this.props.children;
    }
}

window.addEventListener('error', (event) => {
    if (event.error) {
        showBootError(event.error);
    }
});

window.addEventListener('unhandledrejection', (event) => {
    showBootError(event.reason);
});

const rootElement = document.getElementById('app');

if (rootElement) {
    try {
        createRoot(rootElement).render(
            createElement(
                StrictMode,
                null,
                createElement(
                    AppErrorBoundary,
                    null,
                    createElement(App),
                ),
            ),
        );
    } catch (error) {
        showBootError(error);
    }
}
