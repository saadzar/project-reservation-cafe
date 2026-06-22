import { useEffect, useState } from 'react';
import AdminReservationsPage from './pages/AdminReservationsPage.jsx';
import AdminUsersPage from './pages/AdminUsersPage.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import { HOME_TABLE_PREVIEW_COUNT, TABLES_PAGE_SIZE } from './lib/constants.js';
import {
    createLoginForm,
    createRegisterForm,
    createReservationForm,
    filterCatalogTables,
    firstAvailableTableId,
    getAuthHref,
    getBookingSlug,
    getCatalogFilter,
    getCatalogFilterOptions,
    getCatalogPage,
    getCatalogSort,
    getCurrentPath,
    getInitialAuthMode,
    getPageMode,
    getRedirectPath,
    sortCatalogTables,
} from './lib/helpers.js';
import AuthPage from './pages/AuthPage.jsx';
import BookingPage from './pages/BookingPage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import HomePage from './pages/HomePage.jsx';

const EMPTY_ADMIN_SUMMARY = {
    all: 0,
    pending: 0,
    confirmed: 0,
    completed: 0,
    cancelled: 0,
};

const EMPTY_ADMIN_USERS_SUMMARY = {
    all: 0,
    admins: 0,
    customers: 0,
};

export default function App() {
    const currentPath = getCurrentPath();
    const pageMode = getPageMode(currentPath);
    const bookingSlug = getBookingSlug(currentPath);

    const [user, setUser] = useState(null);
    const [tables, setTables] = useState([]);
    const [reservations, setReservations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [slotRefreshing, setSlotRefreshing] = useState(false);
    const [form, setForm] = useState(createReservationForm);
    const [errors, setErrors] = useState({});
    const [feedback, setFeedback] = useState({ type: '', message: '' });
    const [authMode, setAuthMode] = useState(getInitialAuthMode(currentPath));
    const [loginForm, setLoginForm] = useState(createLoginForm);
    const [registerForm, setRegisterForm] = useState(createRegisterForm);
    const [authErrors, setAuthErrors] = useState({});
    const [authFeedback, setAuthFeedback] = useState({ type: '', message: '' });
    const [authLoading, setAuthLoading] = useState(false);
    const [adminReservations, setAdminReservations] = useState([]);
    const [adminSummary, setAdminSummary] = useState(EMPTY_ADMIN_SUMMARY);
    const [adminFeedback, setAdminFeedback] = useState({
        type: '',
        message: '',
    });
    const [adminLoading, setAdminLoading] = useState(false);
    const [adminRefreshing, setAdminRefreshing] = useState(false);
    const [adminUpdatingId, setAdminUpdatingId] = useState(null);
    const [adminUsers, setAdminUsers] = useState([]);
    const [adminUsersSummary, setAdminUsersSummary] = useState(
        EMPTY_ADMIN_USERS_SUMMARY,
    );
    const [adminUsersFeedback, setAdminUsersFeedback] = useState({
        type: '',
        message: '',
    });
    const [adminUsersLoading, setAdminUsersLoading] = useState(false);
    const [adminUsersRefreshing, setAdminUsersRefreshing] = useState(false);
    const [adminRoleUpdatingId, setAdminRoleUpdatingId] = useState(null);
    const isAdminPage = pageMode === 'admin' || pageMode === 'admin-users';

    const selectedTable =
        pageMode === 'booking'
            ? tables.find((table) => table.slug === bookingSlug) ?? null
            : null;

    const authRedirectPath = getRedirectPath();
    const headerAuthRedirect =
        pageMode === 'booking' || pageMode === 'catalog' || isAdminPage
            ? `${currentPath}${window.location.search}`
            : '';
    const authDestination = authRedirectPath || '/';
    const authDestinationLabel = authRedirectPath.startsWith('/booking/')
        ? 'Return to selected table'
        : authRedirectPath.startsWith('/admin')
          ? 'Return to admin board'
        : authRedirectPath.startsWith('/reservations')
          ? 'Return to reservation articles'
          : 'Go to homepage';
    const availableTables = tables.filter((table) => table.is_available).length;
    const homepageTables = tables.slice(0, HOME_TABLE_PREVIEW_COUNT);
    const catalogSort = getCatalogSort();
    const catalogFilterOptions = getCatalogFilterOptions(tables);
    const catalogFilter = getCatalogFilter(window.location.search, tables);
    const filteredCatalogTables = filterCatalogTables(tables, catalogFilter);
    const sortedCatalogTables = sortCatalogTables(
        filteredCatalogTables,
        catalogSort,
    );
    const requestedCatalogPage = getCatalogPage();
    const totalCatalogPages = Math.max(
        1,
        Math.ceil(sortedCatalogTables.length / TABLES_PAGE_SIZE),
    );
    const catalogPage = Math.min(requestedCatalogPage, totalCatalogPages);
    const catalogStartIndex = (catalogPage - 1) * TABLES_PAGE_SIZE;
    const catalogTables = sortedCatalogTables.slice(
        catalogStartIndex,
        catalogStartIndex + TABLES_PAGE_SIZE,
    );

    useEffect(() => {
        const timeout = window.setTimeout(() => {
            void loadAppData(form.reservation_date, form.reservation_time);
        }, 120);

        return () => window.clearTimeout(timeout);
    }, [form.reservation_date, form.reservation_time, bookingSlug]);

    useEffect(() => {
        if (pageMode !== 'admin' || user?.role !== 'admin') {
            return undefined;
        }

        void loadAdminReservations();

        const interval = window.setInterval(() => {
            void loadAdminReservations(true);
        }, 20000);

        return () => window.clearInterval(interval);
    }, [pageMode, user?.role]);

    useEffect(() => {
        if (pageMode !== 'admin-users' || user?.role !== 'admin') {
            return undefined;
        }

        void loadAdminUsers();

        return undefined;
    }, [pageMode, user?.role]);

    async function loadAppData(reservationDate, reservationTime) {
        const firstLoad = tables.length === 0 && reservations.length === 0;

        if (firstLoad) {
            setLoading(true);
        } else {
            setSlotRefreshing(true);
        }

        try {
            const response = await window.axios.get('/api/app', {
                params: {
                    reservation_date: reservationDate,
                    reservation_time: reservationTime,
                },
            });

            const nextTables = response.data.tables ?? [];
            const nextUser = response.data.user ?? null;
            const bookingTable = bookingSlug
                ? nextTables.find((table) => table.slug === bookingSlug) ?? null
                : null;
            const fallbackTableId =
                bookingTable?.id ?? firstAvailableTableId(nextTables);

            setUser(nextUser);
            setTables(nextTables);
            setReservations(response.data.reservations ?? []);
            setForm((current) => ({
                ...current,
                reservation_date:
                    response.data.reservation_date ?? current.reservation_date,
                reservation_time:
                    response.data.reservation_time ?? current.reservation_time,
                table_id: fallbackTableId,
                customer_name: current.customer_name || nextUser?.name || '',
                guests: bookingTable
                    ? Math.min(Math.max(current.guests, 1), bookingTable.seats)
                    : current.guests,
            }));
        } catch (error) {
            setFeedback({
                type: 'error',
                message: 'We could not load the cafe tables right now.',
            });
        } finally {
            setLoading(false);
            setSlotRefreshing(false);
        }
    }

    async function loadAdminReservations(background = false) {
        if (background) {
            setAdminRefreshing(true);
        } else {
            setAdminLoading(true);
        }

        try {
            const response = await window.axios.get('/api/admin/reservations');

            setAdminReservations(response.data.reservations ?? []);
            setAdminSummary(response.data.summary ?? EMPTY_ADMIN_SUMMARY);
        } catch (error) {
            setAdminFeedback({
                type: 'error',
                message:
                    error.response?.status === 403
                        ? 'This account cannot access the admin board.'
                        : 'The admin board could not be loaded right now.',
            });
        } finally {
            setAdminLoading(false);
            setAdminRefreshing(false);
        }
    }

    async function loadAdminUsers(background = false) {
        if (background) {
            setAdminUsersRefreshing(true);
        } else {
            setAdminUsersLoading(true);
        }

        try {
            const response = await window.axios.get('/api/admin/users');

            setAdminUsers(response.data.users ?? []);
            setAdminUsersSummary(
                response.data.summary ?? EMPTY_ADMIN_USERS_SUMMARY,
            );
        } catch (error) {
            setAdminUsersFeedback({
                type: 'error',
                message:
                    error.response?.status === 403
                        ? 'This account cannot access user role management.'
                        : 'The users role board could not be loaded right now.',
            });
        } finally {
            setAdminUsersLoading(false);
            setAdminUsersRefreshing(false);
        }
    }

    function handleReservationChange(event) {
        const { name, value } = event.target;

        setForm((current) => ({
            ...current,
            [name]: name === 'guests' ? Number(value) : value,
        }));

        if (errors[name]) {
            setErrors((current) => ({
                ...current,
                [name]: undefined,
            }));
        }
    }

    function handleLoginChange(event) {
        const { name, value } = event.target;

        setLoginForm((current) => ({
            ...current,
            [name]: value,
        }));
    }

    function handleRegisterChange(event) {
        const { name, value } = event.target;

        setRegisterForm((current) => ({
            ...current,
            [name]: value,
        }));
    }

    function handleAuthModeChange(nextMode) {
        window.location.assign(getAuthHref(nextMode, authRedirectPath));
    }

    function handleTableSelect(table) {
        if (!table.is_available) {
            setFeedback({
                type: 'error',
                message: 'This table is already booked for the current slot.',
            });
            return;
        }

        window.location.assign(`/booking/${encodeURIComponent(table.slug)}`);
    }

    async function handleAuthSubmit(event) {
        event.preventDefault();
        setAuthLoading(true);
        setAuthErrors({});
        setAuthFeedback({ type: '', message: '' });

        const endpoint = authMode === 'login' ? '/api/login' : '/api/register';
        const payload = authMode === 'login' ? loginForm : registerForm;

        try {
            const response = await window.axios.post(endpoint, payload);

            setUser(response.data.user ?? null);
            setAuthFeedback({
                type: 'success',
                message: response.data.message,
            });
            setForm((current) => ({
                ...current,
                customer_name: current.customer_name || response.data.user?.name || '',
            }));
            setRegisterForm(createRegisterForm());
            window.location.assign(authDestination);
            return;
        } catch (error) {
            if (error.response?.status === 422) {
                setAuthErrors(error.response.data.errors ?? {});
                setAuthFeedback({
                    type: 'error',
                    message: 'Check the highlighted fields and try again.',
                });
            } else {
                setAuthFeedback({
                    type: 'error',
                    message: 'Auth service is unavailable right now.',
                });
            }
        } finally {
            setAuthLoading(false);
        }
    }

    async function handleLogout() {
        setAuthLoading(true);
        setAuthFeedback({ type: '', message: '' });

        try {
            const response = await window.axios.post('/api/logout');
            setUser(null);
            setAdminReservations([]);
            setAdminSummary(EMPTY_ADMIN_SUMMARY);
            setAdminFeedback({ type: '', message: '' });
            setAdminUsers([]);
            setAdminUsersSummary(EMPTY_ADMIN_USERS_SUMMARY);
            setAdminUsersFeedback({ type: '', message: '' });
            setAuthMode('login');
            setLoginForm(createLoginForm());
            setAuthFeedback({
                type: 'success',
                message: response.data.message,
            });
            await loadAppData(form.reservation_date, form.reservation_time);
        } catch (error) {
            setAuthFeedback({
                type: 'error',
                message: 'Logout failed. Please retry.',
            });
        } finally {
            setAuthLoading(false);
        }
    }

    async function handleReservationSubmit(event) {
        event.preventDefault();
        setErrors({});
        setFeedback({ type: '', message: '' });

        if (!user) {
            window.location.assign(getAuthHref('login', currentPath));
            return;
        }

        if (!selectedTable) {
            setFeedback({
                type: 'error',
                message: 'Choose one table from the gallery before booking.',
            });
            return;
        }

        if (!selectedTable.is_available) {
            setFeedback({
                type: 'error',
                message: 'This table is not available for the selected date and time.',
            });
            return;
        }

        try {
            const slotDate = form.reservation_date;
            const slotTime = form.reservation_time;

            const response = await window.axios.post('/api/reservations', {
                ...form,
                table_id: selectedTable.id,
            });

            setFeedback({
                type: 'success',
                message: response.data.message,
            });
            setForm((current) => ({
                ...current,
                phone: '',
                notes: '',
                guests: Math.min(2, selectedTable.seats),
            }));
            await loadAppData(slotDate, slotTime);
        } catch (error) {
            if (error.response?.status === 422) {
                setErrors(error.response.data.errors ?? {});
                setFeedback({
                    type: 'error',
                    message: 'Please update the highlighted fields and try again.',
                });
            } else if (error.response?.status === 401) {
                window.location.assign(getAuthHref('login', currentPath));
            } else {
                setFeedback({
                    type: 'error',
                    message: 'The reservation could not be created.',
                });
            }
        }
    }

    async function handleAdminRefresh() {
        setAdminFeedback({ type: '', message: '' });
        await loadAdminReservations();
    }

    async function handleAdminStatusChange(reservationId, status) {
        setAdminUpdatingId(reservationId);
        setAdminFeedback({ type: '', message: '' });

        try {
            const response = await window.axios.patch(
                `/api/admin/reservations/${reservationId}/status`,
                { status },
            );

            setAdminFeedback({
                type: 'success',
                message: response.data.message,
            });
            await loadAdminReservations();
            await loadAppData(form.reservation_date, form.reservation_time);
        } catch (error) {
            const message =
                error.response?.data?.errors?.status?.[0] ??
                error.response?.data?.message ??
                'The reservation status could not be updated.';

            setAdminFeedback({
                type: 'error',
                message,
            });
        } finally {
            setAdminUpdatingId(null);
        }
    }

    async function handleAdminUsersRefresh() {
        setAdminUsersFeedback({ type: '', message: '' });
        await loadAdminUsers();
    }

    async function handleAdminRoleChange(userId, role) {
        setAdminRoleUpdatingId(userId);
        setAdminUsersFeedback({ type: '', message: '' });

        try {
            const response = await window.axios.patch(
                `/api/admin/users/${userId}/role`,
                { role },
            );

            setAdminUsersFeedback({
                type: 'success',
                message: response.data.message,
            });
            await loadAdminUsers();
            await loadAppData(form.reservation_date, form.reservation_time);
        } catch (error) {
            const message =
                error.response?.data?.errors?.role?.[0] ??
                error.response?.data?.message ??
                'The user role could not be updated.';

            setAdminUsersFeedback({
                type: 'error',
                message,
            });
        } finally {
            setAdminRoleUpdatingId(null);
        }
    }

    if (loading) {
        return (
            <main className="app-loading">
                <div className="loading-card">
                    <p className="eyebrow">Cafe Dioir</p>
                    <h1>Preparing the reservation room...</h1>
                    <p>Loading tables, upcoming bookings, and contact details.</p>
                </div>
            </main>
        );
    }

    let pageContent = (
        <HomePage
            availableTables={availableTables}
            form={form}
            slotRefreshing={slotRefreshing}
            feedback={feedback}
            homepageTables={homepageTables}
            reservations={reservations}
            onTableSelect={handleTableSelect}
        />
    );

    if (pageMode === 'booking') {
        pageContent = (
            <BookingPage
                selectedTable={selectedTable}
                feedback={feedback}
                reservations={reservations}
                slotRefreshing={slotRefreshing}
                user={user}
                form={form}
                errors={errors}
                onReservationChange={handleReservationChange}
                onReservationSubmit={handleReservationSubmit}
            />
        );
    } else if (pageMode === 'auth') {
        pageContent = (
            <AuthPage
                user={user}
                authMode={authMode}
                authRedirectPath={authRedirectPath}
                authDestination={authDestination}
                authDestinationLabel={authDestinationLabel}
                authFeedback={authFeedback}
                authErrors={authErrors}
                authLoading={authLoading}
                loginForm={loginForm}
                registerForm={registerForm}
                onLogout={handleLogout}
                onAuthModeChange={handleAuthModeChange}
                onAuthSubmit={handleAuthSubmit}
                onLoginChange={handleLoginChange}
                onRegisterChange={handleRegisterChange}
            />
        );
    } else if (pageMode === 'admin') {
        pageContent = (
            <AdminReservationsPage
                user={user}
                reservations={adminReservations}
                summary={adminSummary}
                feedback={adminFeedback}
                loading={adminLoading}
                refreshing={adminRefreshing}
                updatingId={adminUpdatingId}
                onRefresh={handleAdminRefresh}
                onStatusChange={handleAdminStatusChange}
            />
        );
    } else if (pageMode === 'admin-users') {
        pageContent = (
            <AdminUsersPage
                user={user}
                users={adminUsers}
                summary={adminUsersSummary}
                feedback={adminUsersFeedback}
                loading={adminUsersLoading}
                refreshing={adminUsersRefreshing}
                updatingId={adminRoleUpdatingId}
                onRefresh={handleAdminUsersRefresh}
                onRoleChange={handleAdminRoleChange}
            />
        );
    } else if (pageMode === 'catalog') {
        pageContent = (
            <CatalogPage
                feedback={feedback}
                catalogSort={catalogSort}
                catalogFilter={catalogFilter}
                catalogFilterOptions={catalogFilterOptions}
                catalogTables={catalogTables}
                totalCatalogPages={totalCatalogPages}
                catalogPage={catalogPage}
                onTableSelect={handleTableSelect}
            />
        );
    }

    return (
        <>
            <SiteHeader
                user={user}
                pageMode={pageMode}
                authMode={authMode}
                authLoading={authLoading}
                headerAuthRedirect={headerAuthRedirect}
                onLogout={handleLogout}
            />

            <main className="page-shell">{pageContent}</main>

            <SiteFooter />
        </>
    );
}
