import { headerLinks } from '../lib/constants.js';
import { getAuthHref, getHeaderHref } from '../lib/helpers.js';

export default function SiteHeader({
    user,
    pageMode,
    authMode,
    authLoading,
    headerAuthRedirect,
    onLogout,
}) {
    const userDisplayName = user?.name?.includes('@')
        ? user.name.split('@')[0]
        : user?.name ?? '';
    const visibleHeaderLinks =
        user?.role === 'admin'
            ? [...headerLinks, { label: 'Admin', id: 'admin' }]
            : headerLinks;

    return (
        <header className="site-header-shell" id="site-auth">
            <div className="site-header">
                <a
                    className="brand brand-floating"
                    href="/"
                    aria-label="Go to Cafe Dioir homepage"
                >
                    <span className="brand-mark" aria-hidden="true">
                        <svg
                            className="brand-logo"
                            viewBox="0 0 64 64"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M19 28H43V38C43 45.732 36.732 52 29 52H33C25.268 52 19 45.732 19 38V28Z"
                                fill="currentColor"
                            />
                            <path
                                d="M43 31H47C50.866 31 54 34.134 54 38C54 41.866 50.866 45 47 45H43"
                                stroke="currentColor"
                                strokeWidth="3.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M23 17C23 13 27 13 27 8"
                                stroke="currentColor"
                                strokeWidth="3.5"
                                strokeLinecap="round"
                            />
                            <path
                                d="M31 17C31 13 35 13 35 8"
                                stroke="currentColor"
                                strokeWidth="3.5"
                                strokeLinecap="round"
                            />
                            <path
                                d="M39 17C39 13 43 13 43 8"
                                stroke="currentColor"
                                strokeWidth="3.5"
                                strokeLinecap="round"
                            />
                            <path
                                d="M17 55H48"
                                stroke="currentColor"
                                strokeWidth="3.5"
                                strokeLinecap="round"
                            />
                        </svg>
                    </span>
                </a>

                <nav className="site-nav" aria-label="Main navigation">
                    {visibleHeaderLinks.map((link) => (
                        <a
                            key={link.id}
                            className="nav-link"
                            href={getHeaderHref(link, pageMode)}
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {user ? (
                    <div className="header-user-pill header-user-pill-inline">
                        <div className="header-user-copy">
                            <small>Welcome back</small>
                            <strong>Hello, {userDisplayName}</strong>
                        </div>
                        <button
                            className="header-auth-trigger header-auth-trigger-ghost"
                            onClick={onLogout}
                            type="button"
                            disabled={authLoading}
                        >
                            {authLoading ? 'Logging out...' : 'Logout'}
                        </button>
                    </div>
                ) : (
                    <div className="header-auth-inline header-auth-inline-nav">
                        <a
                            className={`header-auth-trigger ${
                                pageMode === 'auth' && authMode === 'login'
                                    ? 'header-auth-trigger-active'
                                    : ''
                            }`}
                            href={getAuthHref('login', headerAuthRedirect)}
                        >
                            Login
                        </a>
                        <a
                            className={`header-auth-trigger ${
                                pageMode === 'auth' && authMode === 'register'
                                    ? 'header-auth-trigger-active'
                                    : ''
                            }`}
                            href={getAuthHref('register', headerAuthRedirect)}
                        >
                            Register
                        </a>
                    </div>
                )}
            </div>
        </header>
    );
}
