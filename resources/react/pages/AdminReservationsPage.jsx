import { useState } from 'react';
import AdminSectionNav from '../components/AdminSectionNav.jsx';
import { areaLabels } from '../lib/constants.js';
import {
    formatDate,
    formatDateTime,
    formatReservationStatus,
    formatTime,
    getAuthHref,
    getReservationStatusClass,
} from '../lib/helpers.js';

const statusFilters = [
    { value: 'all', label: 'All' },
    { value: 'pending', label: 'Pending' },
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'completed', label: 'Completed' },
    { value: 'cancelled', label: 'Cancelled' },
];

const summaryCards = [
    { key: 'all', label: 'All requests' },
    { key: 'pending', label: 'Pending now' },
    { key: 'confirmed', label: 'Accepted' },
    { key: 'completed', label: 'Completed' },
    { key: 'cancelled', label: 'Cancelled' },
];

export default function AdminReservationsPage({
    user,
    reservations,
    summary,
    feedback,
    loading,
    updatingId,
    onStatusChange,
}) {
    const [statusFilter, setStatusFilter] = useState('all');

    const visibleReservations =
        statusFilter === 'all'
            ? reservations
            : reservations.filter((reservation) => reservation.status === statusFilter);

    if (!user) {
        return (
            <section className="admin-page-section">
                <div className="empty-state booking-empty-state">
                    <p className="eyebrow">Admin board</p>
                    <h2>Login first to open the reservation board.</h2>
                    <p className="admin-board-note">
                        This page is reserved for admin accounts that manage booking
                        requests and status updates.
                    </p>
                    <a
                        className="primary-link"
                        href={getAuthHref('login', '/admin/reservations')}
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
                    <p className="eyebrow">Admin board</p>
                    <h2>This account does not have admin access.</h2>
                    <p className="admin-board-note">
                        Use an admin profile to accept reservations and follow their
                        status from this dashboard.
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
                    <p className="eyebrow">Admin board</p>
                    <h2>Reservation requests and status tracking</h2>
                </div>
            </div>

            <p className="section-copy admin-board-note">
                Admin can accept pending reservations, cancel requests, and mark
                served bookings as completed from one live board.
            </p>

            <AdminSectionNav activeSection="reservations" />

            <div className="admin-summary-grid">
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

            <div className="admin-toolbar">
                <div className="admin-filter-row">
                    {statusFilters.map((filter) => (
                        <button
                            className={`header-auth-trigger ${
                                statusFilter === filter.value
                                    ? 'header-auth-trigger-active'
                                    : ''
                            }`}
                            key={filter.value}
                            onClick={() => setStatusFilter(filter.value)}
                            type="button"
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>
            </div>

            {loading && reservations.length === 0 ? (
                <div className="empty-state">Loading admin reservations...</div>
            ) : visibleReservations.length === 0 ? (
                <div className="empty-state">
                    No reservations match the selected status right now.
                </div>
            ) : (
                <div className="admin-reservation-list">
                    {visibleReservations.map((reservation) => (
                        <article
                            className="admin-reservation-card"
                            key={reservation.id}
                        >
                            <div className="admin-reservation-head">
                                <div>
                                    <p className="eyebrow">
                                        Request #{reservation.id}
                                    </p>
                                    <h3>{reservation.customer_name}</h3>
                                    <p className="reservation-meta">
                                        {reservation.table_name ?? 'Cafe table'} |{' '}
                                        {formatDate(reservation.reservation_date)} at{' '}
                                        {formatTime(reservation.reservation_time)}
                                    </p>
                                </div>

                                <span
                                    className={getReservationStatusClass(
                                        reservation.status,
                                    )}
                                >
                                    {formatReservationStatus(reservation.status)}
                                </span>
                            </div>

                            <div className="admin-reservation-grid">
                                <div className="admin-reservation-meta">
                                    <small>Guests</small>
                                    <strong>{reservation.guests}</strong>
                                </div>

                                <div className="admin-reservation-meta">
                                    <small>Area</small>
                                    <strong>
                                        {areaLabels[reservation.table_area] ??
                                            reservation.table_area}
                                    </strong>
                                </div>

                                <div className="admin-reservation-meta">
                                    <small>Phone</small>
                                    <strong>{reservation.phone}</strong>
                                </div>

                                <div className="admin-reservation-meta">
                                    <small>Last update</small>
                                    <strong>
                                        {formatDateTime(reservation.updated_at)}
                                    </strong>
                                </div>
                            </div>

                            {reservation.customer_email ? (
                                <p className="reservation-notes">
                                    Account: {reservation.customer_email}
                                </p>
                            ) : null}

                            {reservation.notes ? (
                                <p className="reservation-notes">
                                    Notes: {reservation.notes}
                                </p>
                            ) : null}

                            <div className="admin-reservation-actions">
                                {reservation.status === 'pending' ? (
                                    <>
                                        <button
                                            className="primary-button admin-action-button"
                                            onClick={() =>
                                                onStatusChange(
                                                    reservation.id,
                                                    'confirmed',
                                                )
                                            }
                                            type="button"
                                            disabled={updatingId === reservation.id}
                                        >
                                            {updatingId === reservation.id
                                                ? 'Saving...'
                                                : 'Accept'}
                                        </button>
                                        <button
                                            className="secondary-button admin-action-button"
                                            onClick={() =>
                                                onStatusChange(
                                                    reservation.id,
                                                    'cancelled',
                                                )
                                            }
                                            type="button"
                                            disabled={updatingId === reservation.id}
                                        >
                                            Cancel
                                        </button>
                                    </>
                                ) : null}

                                {reservation.status === 'confirmed' ? (
                                    <>
                                        <button
                                            className="primary-button admin-action-button"
                                            onClick={() =>
                                                onStatusChange(
                                                    reservation.id,
                                                    'completed',
                                                )
                                            }
                                            type="button"
                                            disabled={updatingId === reservation.id}
                                        >
                                            {updatingId === reservation.id
                                                ? 'Saving...'
                                                : 'Mark completed'}
                                        </button>
                                        <button
                                            className="secondary-button admin-action-button"
                                            onClick={() =>
                                                onStatusChange(
                                                    reservation.id,
                                                    'cancelled',
                                                )
                                            }
                                            type="button"
                                            disabled={updatingId === reservation.id}
                                        >
                                            Cancel
                                        </button>
                                    </>
                                ) : null}
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}
