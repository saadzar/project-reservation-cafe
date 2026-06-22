import AdminSectionNav from '../components/AdminSectionNav.jsx';
import {
    formatDateTime,
    formatUserRole,
    getAuthHref,
    getUserRoleClass,
} from '../lib/helpers.js';

const summaryCards = [
    { key: 'all', label: 'All accounts' },
    { key: 'admins', label: 'Admins' },
    { key: 'customers', label: 'Clients' },
];

const roleOptions = [
    { value: 'customer', label: 'Client' },
    { value: 'admin', label: 'Admin' },
];

export default function AdminUsersPage({
    user,
    users,
    summary,
    feedback,
    loading,
    refreshing,
    updatingId,
    onRefresh,
    onRoleChange,
}) {
    if (!user) {
        return (
            <section className="admin-page-section">
                <div className="empty-state booking-empty-state">
                    <p className="eyebrow">Users roles</p>
                    <h2>Login first to open user role management.</h2>
                    <p className="admin-board-note">
                        This page is reserved for admin accounts that manage user
                        roles and access levels.
                    </p>
                    <a
                        className="primary-link"
                        href={getAuthHref('login', '/admin/users')}
                    >
                        Login as admin
                    </a>
                </div>
            </section>
        );
    }

    if (user.role !== 'admin') {
        return (
            <section className="admin-page-section">
                <div className="empty-state booking-empty-state">
                    <p className="eyebrow">Users roles</p>
                    <h2>This account does not have admin access.</h2>
                    <p className="admin-board-note">
                        Use an admin profile to review users and assign roles.
                    </p>
                    <a className="secondary-link" href="/">
                        Return to homepage
                    </a>
                </div>
            </section>
        );
    }

    return (
        <section className="admin-page-section">
            <div className="section-heading">
                <div>
                    <p className="eyebrow">Users roles</p>
                    <h2>Review every account and choose the right role</h2>
                </div>

                <div className="admin-page-actions">
                    <span className="live-badge">
                        {refreshing ? 'Refreshing...' : 'Refresh when needed'}
                    </span>
                    <button
                        className="secondary-button admin-action-button"
                        onClick={onRefresh}
                        type="button"
                        disabled={loading || refreshing || updatingId !== null}
                    >
                        Refresh users
                    </button>
                </div>
            </div>

            <p className="section-copy admin-board-note">
                Change a user between client and admin, and keep a clear view of
                who currently has elevated access.
            </p>

            <AdminSectionNav activeSection="users" />

            <div className="admin-summary-grid admin-summary-grid-users">
                {summaryCards.map((card) => (
                    <article className="admin-summary-card" key={card.key}>
                        <small>{card.label}</small>
                        <strong>{summary[card.key] ?? 0}</strong>
                    </article>
                ))}
            </div>

            {feedback.message ? (
                <div className={`feedback feedback-${feedback.type}`}>
                    {feedback.message}
                </div>
            ) : null}

            {loading && users.length === 0 ? (
                <div className="empty-state">Loading users and roles...</div>
            ) : users.length === 0 ? (
                <div className="empty-state">
                    No user accounts were found yet.
                </div>
            ) : (
                <div className="admin-user-list">
                    {users.map((managedUser) => {
                        const isCurrentUser = managedUser.id === user.id;

                        return (
                            <article
                                className="admin-user-card"
                                key={managedUser.id}
                            >
                                <div className="admin-user-head">
                                    <div>
                                        <p className="eyebrow">
                                            User #{managedUser.id}
                                        </p>
                                        <h3>{managedUser.name}</h3>
                                        <p className="reservation-meta">
                                            {managedUser.email}
                                        </p>
                                    </div>

                                    <span
                                        className={getUserRoleClass(
                                            managedUser.role,
                                        )}
                                    >
                                        {formatUserRole(managedUser.role)}
                                    </span>
                                </div>

                                <div className="admin-user-grid">
                                    <div className="admin-reservation-meta">
                                        <small>Current role</small>
                                        <strong>
                                            {formatUserRole(managedUser.role)}
                                        </strong>
                                    </div>

                                    <div className="admin-reservation-meta">
                                        <small>Joined</small>
                                        <strong>
                                            {formatDateTime(managedUser.created_at)}
                                        </strong>
                                    </div>
                                </div>

                                <label className="field admin-role-field">
                                    <span>Choose role</span>
                                    <select
                                        className="admin-role-select"
                                        value={managedUser.role}
                                        onChange={(event) =>
                                            onRoleChange(
                                                managedUser.id,
                                                event.target.value,
                                            )
                                        }
                                        disabled={
                                            isCurrentUser ||
                                            updatingId === managedUser.id
                                        }
                                    >
                                        {roleOptions.map((option) => (
                                            <option
                                                key={option.value}
                                                value={option.value}
                                            >
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>
                                    <small className="admin-role-help">
                                        {isCurrentUser
                                            ? 'Your current admin account stays protected here.'
                                            : updatingId === managedUser.id
                                              ? 'Saving role update...'
                                              : 'Select a role to update this account.'}
                                    </small>
                                </label>
                            </article>
                        );
                    })}
                </div>
            )}
        </section>
    );
}
