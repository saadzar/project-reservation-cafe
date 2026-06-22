import { getAdminReservationsHref, getAdminUsersHref } from '../lib/helpers.js';

const adminLinks = [
    { id: 'reservations', label: 'Reservations', href: getAdminReservationsHref() },
    { id: 'users', label: 'Users roles', href: getAdminUsersHref() },
];

export default function AdminSectionNav({ activeSection }) {
    return (
        <div className="admin-section-nav" aria-label="Admin navigation">
            {adminLinks.map((link) => (
                <a
                    className={`header-auth-trigger ${
                        activeSection === link.id
                            ? 'header-auth-trigger-active'
                            : ''
                    }`}
                    href={link.href}
                    key={link.id}
                >
                    {link.label}
                </a>
            ))}
        </div>
    );
}
