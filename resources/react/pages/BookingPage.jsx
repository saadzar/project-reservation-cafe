import ReservationsTimeline from '../components/ReservationsTimeline.jsx';
import { areaLabels } from '../lib/constants.js';
import { getFieldError, getLocalDateValue } from '../lib/helpers.js';

export default function BookingPage({
    selectedTable,
    feedback,
    reservations,
    slotRefreshing,
    user,
    form,
    errors,
    onReservationChange,
    onReservationSubmit,
}) {
    return (
        <section className="booking-page-section">
            <div className="section-heading">
                <div>
                    <p className="eyebrow">Reservation page</p>
                    <h2>
                        {selectedTable
                            ? `Reserve ${selectedTable.name}`
                            : 'Choose another table'}
                    </h2>
                </div>

                <div className="booking-page-actions">
                    <a className="secondary-link" href="/#tables">
                        Back to tables
                    </a>
                    <a className="secondary-link" href="/#contact">
                        Contact the cafe
                    </a>
                </div>
            </div>

            <p className="section-copy booking-section-copy">
                {selectedTable
                    ? 'Review the selected table, choose the slot, and confirm the reservation from this dedicated page.'
                    : 'The selected table could not be found. Go back to the table gallery and choose another one.'}
            </p>

            {feedback.message ? (
                <div className={`feedback feedback-${feedback.type}`}>
                    {feedback.message}
                </div>
            ) : null}

            {selectedTable ? (
                <div className="booking-page-grid">
                    <aside className="booking-summary-card">
                        <div className="booking-summary-media">
                            <img
                                src={selectedTable.image_url}
                                alt={selectedTable.name}
                            />
                        </div>

                        <div className="booking-summary-content">
                            <p className="table-area">
                                {areaLabels[selectedTable.area] ??
                                    selectedTable.area}
                            </p>
                            <h3>{selectedTable.name}</h3>
                            <p className="booking-summary-copy">
                                {selectedTable.short_description}
                            </p>

                            <div className="table-meta">
                                <span>{selectedTable.seats} seats</span>
                                <span>{selectedTable.price_note}</span>
                                <span>{selectedTable.availability_hint}</span>
                            </div>

                            <div
                                className={`booking-status-note ${
                                    selectedTable.is_available
                                        ? 'booking-status-note-open'
                                        : 'booking-status-note-closed'
                                }`}
                            >
                                {selectedTable.status_note}
                            </div>
                        </div>
                    </aside>

                    <form className="booking-card" onSubmit={onReservationSubmit}>
                        <div className="card-header">
                            <div>
                                <p className="eyebrow">Reservation form</p>
                                <h2>Finish the booking details</h2>
                            </div>
                            {slotRefreshing ? (
                                <span className="live-badge">Updating slot</span>
                            ) : null}
                        </div>

                        <div className="selected-table-panel booking-selected-panel">
                            <div>
                                <p className="selected-table-label">
                                    Selected table
                                </p>
                                <h3>{selectedTable.name}</h3>
                                <p className="selected-table-copy">
                                    {user
                                        ? 'Your account is ready. Complete the date, time, and guest details below.'
                                        : 'Login or register from the dedicated auth page, then return here to confirm the reservation.'}
                                </p>
                                <div className="table-meta">
                                    <span>Max {selectedTable.seats} guests</span>
                                    <span>
                                        {areaLabels[selectedTable.area] ??
                                            selectedTable.area}
                                    </span>
                                    <span>{selectedTable.status_label}</span>
                                </div>
                            </div>
                        </div>

                        <div className="field-grid">
                            <label className="field">
                                <span>Guest name</span>
                                <input
                                    name="customer_name"
                                    onChange={onReservationChange}
                                    placeholder="Salma Bennani"
                                    type="text"
                                    value={form.customer_name}
                                />
                                {getFieldError(errors, 'customer_name') ? (
                                    <small>
                                        {getFieldError(errors, 'customer_name')}
                                    </small>
                                ) : null}
                            </label>

                            <label className="field">
                                <span>Phone</span>
                                <input
                                    name="phone"
                                    onChange={onReservationChange}
                                    placeholder="+212 6 00 00 00 00"
                                    type="text"
                                    value={form.phone}
                                />
                                {getFieldError(errors, 'phone') ? (
                                    <small>{getFieldError(errors, 'phone')}</small>
                                ) : null}
                            </label>

                            <label className="field">
                                <span>Date</span>
                                <input
                                    min={getLocalDateValue()}
                                    name="reservation_date"
                                    onChange={onReservationChange}
                                    type="date"
                                    value={form.reservation_date}
                                />
                                {getFieldError(errors, 'reservation_date') ? (
                                    <small>
                                        {getFieldError(
                                            errors,
                                            'reservation_date',
                                        )}
                                    </small>
                                ) : null}
                            </label>

                            <label className="field">
                                <span>Time</span>
                                <input
                                    name="reservation_time"
                                    onChange={onReservationChange}
                                    type="time"
                                    value={form.reservation_time}
                                />
                                {getFieldError(errors, 'reservation_time') ? (
                                    <small>
                                        {getFieldError(
                                            errors,
                                            'reservation_time',
                                        )}
                                    </small>
                                ) : null}
                            </label>

                            <label className="field">
                                <span>Guests</span>
                                <input
                                    max={selectedTable.seats}
                                    min="1"
                                    name="guests"
                                    onChange={onReservationChange}
                                    type="number"
                                    value={form.guests}
                                />
                                {getFieldError(errors, 'guests') ? (
                                    <small>{getFieldError(errors, 'guests')}</small>
                                ) : null}
                            </label>

                            <label className="field field-full">
                                <span>Notes</span>
                                <textarea
                                    name="notes"
                                    onChange={onReservationChange}
                                    placeholder="Birthday cake, baby seat, quiet table..."
                                    rows="4"
                                    value={form.notes}
                                />
                                {getFieldError(errors, 'notes') ? (
                                    <small>{getFieldError(errors, 'notes')}</small>
                                ) : null}
                            </label>
                        </div>

                        <button
                            className="primary-button"
                            type="submit"
                            disabled={!selectedTable.is_available}
                        >
                            {selectedTable.is_available
                                ? user
                                    ? 'Confirm reservation'
                                    : 'Login to reserve this table'
                                : 'Table unavailable for this slot'}
                        </button>
                    </form>

                    <aside className="timeline-card">
                        <div className="card-header">
                            <div>
                                <p className="eyebrow">Upcoming</p>
                                <h2>What the team sees next</h2>
                            </div>
                        </div>

                        <ReservationsTimeline reservations={reservations} />
                    </aside>
                </div>
            ) : (
                <div className="empty-state booking-empty-state">
                    <p>
                        This booking page needs a valid table selection before
                        the form can open.
                    </p>
                    <a className="primary-link" href="/#tables">
                        Browse available tables
                    </a>
                </div>
            )}
        </section>
    );
}
