export default function ContactSection() {
    return (
        <section className="contact-section" id="contact">
            <div className="section-heading">
                <div>
                    <p className="eyebrow">Contact</p>
                    <h2>Main info for guests and walk-ins</h2>
                </div>
                <p className="section-copy">
                    Keep the cafe phone, WhatsApp, and address visible so people
                    can reach the floor team quickly.
                </p>
            </div>

            <div className="contact-grid">
                <article className="contact-card">
                    <span>Localisation</span>
                    <strong>Maarif, Casablanca</strong>
                    <p>Easy to find near the cafe district and central city spots.</p>
                </article>
                <article className="contact-card">
                    <span>WhatsApp</span>
                    <strong>+212 6 61 22 44 55</strong>
                    <p>Fast way to confirm group seating or birthday setups.</p>
                </article>
                <article className="contact-card">
                    <span>Address</span>
                    <strong>32 Boulevard du Cafe, Casablanca</strong>
                    <p>Easy to find for breakfast meetings and late desserts.</p>
                </article>
            </div>
        </section>
    );
}
