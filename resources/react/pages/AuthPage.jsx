import { getFieldError } from '../lib/helpers.js';

export default function AuthPage({
    user,
    authMode,
    authRedirectPath,
    authDestination,
    authDestinationLabel,
    authFeedback,
    authErrors,
    authLoading,
    loginForm,
    registerForm,
    onLogout,
    onAuthModeChange,
    onAuthSubmit,
    onLoginChange,
    onRegisterChange,
}) {
    return (
        <section className="auth-page-section">
            <div className="auth-page-grid">
                <article className="auth-card auth-page-form-card auth-page-form-card-centered">
                    {!user ? (
                        <div className="auth-form-intro">
                            <p className="eyebrow">
                                {authMode === 'login'
                                    ? 'Login page'
                                    : 'Register page'}
                            </p>
                            <h2>
                                {authMode === 'login'
                                    ? 'Access your booking account'
                                    : 'Create your booking account'}
                            </h2>
                            <p className="auth-page-copy">
                                {authRedirectPath.startsWith('/booking/')
                                    ? 'Login or create your account here, then return directly to your selected table.'
                                    : 'Use this space to sign in or create an account before making your reservation.'}
                            </p>
                        </div>
                    ) : null}

                    {authFeedback.message ? (
                        <div className={`feedback feedback-${authFeedback.type}`}>
                            {authFeedback.message}
                        </div>
                    ) : null}

                    {user ? (
                        <div className="signed-in-panel">
                            <p className="eyebrow">Already signed in</p>
                            <h2>{user.name}</h2>
                            <p>
                                Your account is active. Continue to the next
                                step or logout if you want to switch profiles.
                            </p>

                            <div className="auth-page-actions">
                                <a className="primary-link" href={authDestination}>
                                    {authDestinationLabel}
                                </a>
                                <button
                                    className="secondary-button"
                                    onClick={onLogout}
                                    type="button"
                                    disabled={authLoading}
                                >
                                    {authLoading ? 'Logging out...' : 'Logout'}
                                </button>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="auth-tabs">
                                <button
                                    className={`auth-tab ${
                                        authMode === 'login'
                                            ? 'auth-tab-active'
                                            : ''
                                    }`}
                                    onClick={() => onAuthModeChange('login')}
                                    type="button"
                                >
                                    Login
                                </button>
                                <button
                                    className={`auth-tab ${
                                        authMode === 'register'
                                            ? 'auth-tab-active'
                                            : ''
                                    }`}
                                    onClick={() => onAuthModeChange('register')}
                                    type="button"
                                >
                                    Register
                                </button>
                            </div>

                            <form
                                className={`auth-form auth-page-form auth-page-form-${authMode}`}
                                onSubmit={onAuthSubmit}
                            >
                                <div className="field-grid auth-page-fields">
                                    {authMode === 'register' ? (
                                        <>
                                            <label className="field">
                                                <span>Full name</span>
                                                <input
                                                    name="name"
                                                    onChange={onRegisterChange}
                                                    placeholder="Salma Bennani"
                                                    type="text"
                                                    value={registerForm.name}
                                                />
                                                {getFieldError(authErrors, 'name') ? (
                                                    <small>
                                                        {getFieldError(
                                                            authErrors,
                                                            'name',
                                                        )}
                                                    </small>
                                                ) : null}
                                            </label>

                                            <label className="field">
                                                <span>Email</span>
                                                <input
                                                    name="email"
                                                    onChange={onRegisterChange}
                                                    placeholder="salma@example.com"
                                                    type="email"
                                                    value={registerForm.email}
                                                />
                                                {getFieldError(authErrors, 'email') ? (
                                                    <small>
                                                        {getFieldError(
                                                            authErrors,
                                                            'email',
                                                        )}
                                                    </small>
                                                ) : null}
                                            </label>

                                            <label className="field">
                                                <span>Password</span>
                                                <input
                                                    name="password"
                                                    onChange={onRegisterChange}
                                                    placeholder="Create a password"
                                                    type="password"
                                                    value={registerForm.password}
                                                />
                                                {getFieldError(
                                                    authErrors,
                                                    'password',
                                                ) ? (
                                                    <small>
                                                        {getFieldError(
                                                            authErrors,
                                                            'password',
                                                        )}
                                                    </small>
                                                ) : null}
                                            </label>

                                            <label className="field">
                                                <span>Confirm</span>
                                                <input
                                                    name="password_confirmation"
                                                    onChange={onRegisterChange}
                                                    placeholder="Repeat password"
                                                    type="password"
                                                    value={
                                                        registerForm.password_confirmation
                                                    }
                                                />
                                            </label>
                                        </>
                                    ) : (
                                        <>
                                            <label className="field">
                                                <span>Email</span>
                                                <input
                                                    name="email"
                                                    onChange={onLoginChange}
                                                    placeholder="you@example.com"
                                                    type="email"
                                                    value={loginForm.email}
                                                />
                                                {getFieldError(authErrors, 'email') ? (
                                                    <small>
                                                        {getFieldError(
                                                            authErrors,
                                                            'email',
                                                        )}
                                                    </small>
                                                ) : null}
                                            </label>

                                            <label className="field">
                                                <span>Password</span>
                                                <input
                                                    name="password"
                                                    onChange={onLoginChange}
                                                    placeholder="Enter your password"
                                                    type="password"
                                                    value={loginForm.password}
                                                />
                                                {getFieldError(
                                                    authErrors,
                                                    'password',
                                                ) ? (
                                                    <small>
                                                        {getFieldError(
                                                            authErrors,
                                                            'password',
                                                        )}
                                                    </small>
                                                ) : null}
                                            </label>
                                        </>
                                    )}
                                </div>

                                <button
                                    className="primary-button auth-submit-button"
                                    type="submit"
                                    disabled={authLoading}
                                >
                                    {authLoading
                                        ? 'Please wait...'
                                        : authMode === 'login'
                                          ? 'Login'
                                          : 'Create account'}
                                </button>
                            </form>

                            {authMode === 'login' ? (
                                <p className="auth-demo-note">
                                    Demo customer: demo@cafereserve.test / password123
                                </p>
                            ) : null}
                        </>
                    )}
                </article>
            </div>
        </section>
    );
}
