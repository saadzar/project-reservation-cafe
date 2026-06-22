import {
    DEFAULT_CATALOG_FILTER,
    DEFAULT_CATALOG_SORT,
    areaLabels,
    catalogSortOptions,
} from './constants.js';

const BIRTHDAY_FILTER = 'birthday';

export function getLocalDateValue(offset = 0) {
    const date = new Date();
    date.setDate(date.getDate() + offset);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

export function createReservationForm() {
    return {
        table_id: null,
        customer_name: '',
        phone: '',
        reservation_date: getLocalDateValue(),
        reservation_time: '19:00',
        guests: 2,
        notes: '',
    };
}

export function createLoginForm() {
    return {
        email: '',
        password: '',
    };
}

export function createRegisterForm() {
    return {
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    };
}

export function getFieldError(errors, field) {
    if (!errors[field]) {
        return '';
    }

    return Array.isArray(errors[field]) ? errors[field][0] : errors[field];
}

export function formatDate(value) {
    return new Intl.DateTimeFormat('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
    }).format(new Date(`${value}T00:00:00`));
}

export function formatTime(value) {
    const [hours, minutes] = value.split(':').map(Number);
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);

    return new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: '2-digit',
    }).format(date);
}

export function formatDateTime(value) {
    if (!value) {
        return '';
    }

    return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
    }).format(new Date(value));
}

export function formatReservationStatus(status) {
    if (status === 'pending') {
        return 'Pending';
    }

    if (status === 'confirmed') {
        return 'Confirmed';
    }

    if (status === 'completed') {
        return 'Completed';
    }

    if (status === 'cancelled') {
        return 'Cancelled';
    }

    return status;
}

export function formatUserRole(role) {
    if (role === 'admin') {
        return 'Admin';
    }

    if (role === 'customer') {
        return 'Client';
    }

    return role;
}

export function getReservationStatusClass(status) {
    if (status === 'pending') {
        return 'status-tag status-tag-pending';
    }

    if (status === 'confirmed') {
        return 'status-tag status-tag-open';
    }

    if (status === 'completed') {
        return 'status-tag status-tag-neutral';
    }

    if (status === 'cancelled') {
        return 'status-tag status-tag-closed';
    }

    return 'status-tag';
}

export function getUserRoleClass(role) {
    if (role === 'admin') {
        return 'status-tag status-tag-open';
    }

    if (role === 'customer') {
        return 'status-tag status-tag-neutral';
    }

    return 'status-tag';
}

export function firstAvailableTableId(tables) {
    return tables.find((table) => table.is_available)?.id ?? tables[0]?.id ?? null;
}

export function getCurrentPath() {
    const path = window.location.pathname.replace(/\/+$/, '');
    return path || '/';
}

export function getPageMode(path = getCurrentPath()) {
    if (path === '/admin/users') {
        return 'admin-users';
    }

    if (path === '/admin/reservations') {
        return 'admin';
    }

    if (path === '/reservations') {
        return 'catalog';
    }

    if (path.startsWith('/booking/')) {
        return 'booking';
    }

    if (path === '/login' || path === '/register') {
        return 'auth';
    }

    return 'home';
}

export function getBookingSlug(path = getCurrentPath()) {
    if (!path.startsWith('/booking/')) {
        return '';
    }

    return decodeURIComponent(path.split('/')[2] ?? '');
}

export function getInitialAuthMode(path = getCurrentPath()) {
    return path === '/register' ? 'register' : 'login';
}

export function getNavHref(sectionId, pageMode) {
    return pageMode === 'home' ? `#${sectionId}` : `/#${sectionId}`;
}

export function getReservationsHref(
    page = 1,
    sort = DEFAULT_CATALOG_SORT,
    filter = DEFAULT_CATALOG_FILTER,
) {
    const params = new URLSearchParams();

    if (page > 1) {
        params.set('page', String(page));
    }

    if (sort !== DEFAULT_CATALOG_SORT) {
        params.set('sort', sort);
    }

    if (filter !== DEFAULT_CATALOG_FILTER) {
        params.set('filter', filter);
    }

    const query = params.toString();

    return query ? `/reservations?${query}` : '/reservations';
}

export function getHeaderHref(link, pageMode) {
    if (link.id === 'admin') {
        return getAdminHref();
    }

    if (link.id === 'tables') {
        return getReservationsHref();
    }

    return getNavHref(link.id, pageMode);
}

export function getRedirectPath(search = window.location.search) {
    const redirect = new URLSearchParams(search).get('redirect') ?? '';

    return redirect.startsWith('/') ? redirect : '';
}

export function getAuthHref(mode, redirectPath = '') {
    const basePath = mode === 'register' ? '/register' : '/login';

    if (!redirectPath) {
        return basePath;
    }

    return `${basePath}?redirect=${encodeURIComponent(redirectPath)}`;
}

export function getAdminHref() {
    return '/admin/reservations';
}

export function getAdminReservationsHref() {
    return '/admin/reservations';
}

export function getAdminUsersHref() {
    return '/admin/users';
}

export function getCatalogPage(search = window.location.search) {
    const rawValue = Number.parseInt(
        new URLSearchParams(search).get('page') ?? '1',
        10,
    );

    if (Number.isNaN(rawValue) || rawValue < 1) {
        return 1;
    }

    return rawValue;
}

export function getCatalogSort(search = window.location.search) {
    const sort = new URLSearchParams(search).get('sort') ?? DEFAULT_CATALOG_SORT;

    return catalogSortOptions.some((option) => option.value === sort)
        ? sort
        : DEFAULT_CATALOG_SORT;
}

export function getCatalogFilter(search = window.location.search, tables = []) {
    const filter =
        new URLSearchParams(search).get('filter') ?? DEFAULT_CATALOG_FILTER;

    if (filter === DEFAULT_CATALOG_FILTER) {
        return DEFAULT_CATALOG_FILTER;
    }

    if (filter === BIRTHDAY_FILTER) {
        return tables.some((table) => table.seats > 15)
            ? BIRTHDAY_FILTER
            : DEFAULT_CATALOG_FILTER;
    }

    if (Number.parseInt(filter, 10) > 15) {
        return tables.some((table) => table.seats > 15)
            ? BIRTHDAY_FILTER
            : DEFAULT_CATALOG_FILTER;
    }

    return tables.some((table) => String(table.seats) === filter)
        ? filter
        : DEFAULT_CATALOG_FILTER;
}

export function formatCapacityLabel(seats) {
    return `${seats} ${seats === 1 ? 'person' : 'persons'}`;
}

export function getCatalogFilterOptions(tables) {
    const seatCounts = Array.from(
        new Set(tables.map((table) => table.seats)),
    )
        .filter((seats) => seats <= 15)
        .sort((left, right) => left - right);
    const hasBirthdayTables = tables.some((table) => table.seats > 15);

    return [
        { value: DEFAULT_CATALOG_FILTER, label: 'All tables' },
        ...(hasBirthdayTables
            ? [{ value: BIRTHDAY_FILTER, label: 'Anniversaire / 15+ persons' }]
            : []),
        ...seatCounts.map((seats) => ({
            value: String(seats),
            label: formatCapacityLabel(seats),
        })),
    ];
}

export function filterCatalogTables(tables, filter) {
    if (filter === DEFAULT_CATALOG_FILTER) {
        return tables;
    }

    if (filter === BIRTHDAY_FILTER) {
        return tables.filter((table) => table.seats > 15);
    }

    return tables.filter((table) => String(table.seats) === filter);
}

export function sortCatalogTables(tables, sort) {
    const nextTables = [...tables];

    if (sort === 'name') {
        return nextTables.sort((left, right) => left.name.localeCompare(right.name));
    }

    if (sort === 'seats') {
        return nextTables.sort((left, right) => {
            if (left.seats !== right.seats) {
                return left.seats - right.seats;
            }

            return left.name.localeCompare(right.name);
        });
    }

    if (sort === 'availability') {
        return nextTables.sort((left, right) => {
            if (left.is_available !== right.is_available) {
                return Number(right.is_available) - Number(left.is_available);
            }

            if (left.seats !== right.seats) {
                return left.seats - right.seats;
            }

            return left.name.localeCompare(right.name);
        });
    }

    return nextTables.sort((left, right) => {
        if (left.is_featured !== right.is_featured) {
            return Number(right.is_featured) - Number(left.is_featured);
        }

        if (left.is_available !== right.is_available) {
            return Number(right.is_available) - Number(left.is_available);
        }

        if (left.seats !== right.seats) {
            return left.seats - right.seats;
        }

        return left.name.localeCompare(right.name);
    });
}

export function getCatalogCardTag(table) {
    if (table.seats > 15) {
        return 'Anniversaire';
    }

    return formatCapacityLabel(table.seats);
}

export function getCatalogCardLine(table) {
    if (table.seats > 15) {
        return 'ANNIVERSAIRE | LARGE GROUP';
    }

    return `${(areaLabels[table.area] ?? table.area).toUpperCase()} | ${formatCapacityLabel(table.seats).toUpperCase()}`;
}
