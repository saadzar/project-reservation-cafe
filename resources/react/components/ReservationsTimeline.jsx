import { areaLabels } from '../lib/constants.js';
import {
    formatDate,
    formatReservationStatus,
    formatTime,
    getReservationStatusClass,
} from '../lib/helpers.js';

export default function ReservationsTimeline({ reservations }) {
    if (reservations.length === 0) {
        return (
            <div className="empty-state">
                No upcoming reservations yet for the cafe board.
            </div>
        );
    }

    return (
        <div className="reservation-list">
            {reservations.map((reservation) => (
                <article className="reservation-item" key={reservation.id}>
                    <div className="reservation-head">
                        <div>
                            <p className="reservation-name">
                                {reservation.customer_name}
                            </p>
                            <p className="reservation-meta">
                                {reservation.table_name ?? 'Cafe table'} |{' '}
                                {formatDate(reservation.reservation_date)} at{' '}
                                {formatTime(reservation.reservation_time)}
                            </p>
                        </div>
                        <span className={getReservationStatusClass(reservation.status)}>
                            {formatReservationStatus(reservation.status)}
                        </span>
                    </div>

                    <div className="table-meta">
                        <span>{reservation.guests} guests</span>
                        <span>
                            {areaLabels[reservation.table_area] ??
                                reservation.table_area}
                        </span>
                        <span>{reservation.phone}</span>
                    </div>

                    {reservation.notes ? (
                        <p className="reservation-notes">{reservation.notes}</p>
                    ) : null}
                </article>
            ))}
        </div>
    );
}
