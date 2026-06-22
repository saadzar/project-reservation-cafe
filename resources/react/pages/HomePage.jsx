import ReservationsTimeline from '../components/ReservationsTimeline.jsx';
import TableCard from '../components/TableCard.jsx';
import { contactDetails } from '../lib/constants.js';
import { formatDate, formatTime } from '../lib/helpers.js';

export default function HomePage({
    availableTables,
    form,
    slotRefreshing,
    feedback,
    homepageTables,
    reservations,
    onTableSelect,
}) {
    return (
        <>
            <section className="hero-showcase" id="home">
                <div className="hero-section">
                    <div className="hero-copy">
                        <div className="hero-kicker">
                            <span className="hero-kicker-dot" />
                            <span>Casablanca cafe reservation ritual</span>
                        </div>
                        <p className="eyebrow">Dining experience</p>
                        <h1>
                            Tables prepared
                            <span>for a slower, warmer kind of welcome.</span>
                        </h1>
                        <p className="hero-text">
                            Reserve your corner, window seat, or terrace table
                            through a homepage that feels closer to a crafted
                            collection than a plain booking board.
                        </p>

                        <div className="hero-pill-row">
                            <span>{availableTables} tables free for this slot</span>
                            <span>
                                {formatDate(form.reservation_date)} at{' '}
                                {formatTime(form.reservation_time)}
                            </span>
                            <span>Product-style table catalog</span>
                        </div>

                        <div className="hero-actions">
                            <a className="primary-link" href="/reservations">
                                Browse all articles
                            </a>
                            <a className="secondary-link" href="#contact">
                                Speak with the floor team
                            </a>
                        </div>
                    </div>

                    <aside className="hero-contact-card">
                        <div className="card-header">
                            <div>
                                <p className="eyebrow">Main contact</p>
                                <h2>Stay one call away from the floor team</h2>
                            </div>
                            {slotRefreshing ? (
                                <span className="live-badge">Updating slot</span>
                            ) : null}
                        </div>

                        <div className="contact-list">
                            {contactDetails.map((item) => (
                                <a
                                    key={item.label}
                                    className="contact-item"
                                    href={item.href}
                                    target={
                                        item.href.startsWith('https')
                                            ? '_blank'
                                            : undefined
                                    }
                                    rel={
                                        item.href.startsWith('https')
                                            ? 'noreferrer'
                                            : undefined
                                    }
                                >
                                    <span>{item.label}</span>
                                    <strong>{item.value}</strong>
                                </a>
                            ))}
                        </div>
                    </aside>
                </div>
            </section>

            <section className="tables-section" id="tables">
                <div className="section-heading">
                    <div>
                        <p className="eyebrow">Tables</p>
                        <h2>Reserve from a curated seating collection</h2>
                    </div>
                    <div className="section-heading-side">
                        <p className="section-copy">
                            Main page keeps a quick preview of four reservation
                            articles, while the full collection lives on its own
                            page.
                        </p>
                        <a className="section-pill" href="/reservations">
                            View all reservation articles
                        </a>
                    </div>
                </div>

                {feedback.message ? (
                    <div className={`feedback feedback-${feedback.type}`}>
                        {feedback.message}
                    </div>
                ) : null}

                <div className="table-grid">
                    {homepageTables.map((table) => (
                        <TableCard
                            key={table.id}
                            table={table}
                            onSelect={onTableSelect}
                        />
                    ))}
                </div>

                <div className="tables-section-actions">
                    <a className="primary-link" href="/reservations">
                        Open the full articles page
                    </a>
                </div>
            </section>

            <section className="timeline-section">
                <aside className="timeline-card timeline-card-full">
                    <div className="card-header">
                        <div>
                            <p className="eyebrow">Upcoming</p>
                            <h2>What the team sees next</h2>
                        </div>
                    </div>

                    <ReservationsTimeline reservations={reservations} />
                </aside>
            </section>
        </>
    );
}
