export const areaLabels = {
    indoor: 'Indoor lounge',
    terrace: 'Terrace garden',
    window: 'Window corner',
};

export const headerLinks = [
    { label: 'Home', id: 'home' },
    { label: 'Reservation', id: 'tables' },
    { label: 'Contact', id: 'contact' },
];

export const HOME_TABLE_PREVIEW_COUNT = 4;
export const TABLES_PAGE_SIZE = 10;
export const DEFAULT_CATALOG_SORT = 'featured';
export const DEFAULT_CATALOG_FILTER = 'all';

export const catalogSortOptions = [
    { value: 'featured', label: 'Featured' },
    { value: 'availability', label: 'Availability' },
    { value: 'name', label: 'Name A-Z' },
    { value: 'seats', label: 'Seats low-high' },
];

export const contactDetails = [
    {
        label: 'Main contact',
        value: '+212 5 24 88 12 40',
        href: 'tel:+212524881240',
    },
    {
        label: 'WhatsApp',
        value: '+212 6 61 22 44 55',
        href: 'https://wa.me/212661224455',
    },
    {
        label: 'Open hours',
        value: 'Every day, 08:00 - 22:30',
        href: '#contact',
    },
];
