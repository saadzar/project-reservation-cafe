import TableCard from '../components/TableCard.jsx';
import { catalogSortOptions } from '../lib/constants.js';
import { getReservationsHref } from '../lib/helpers.js';

export default function CatalogPage({
    feedback,
    catalogSort,
    catalogFilter,
    catalogFilterOptions,
    catalogTables,
    totalCatalogPages,
    catalogPage,
    onTableSelect,
}) {
    return (
        <section className="catalog-page-section">
            <div className="section-heading">
                <div>
                    <p className="eyebrow">Reservation tables</p>
                    <h2>Browse the full reservation collection</h2>
                </div>

                <div className="catalog-toolbar-controls">
                    <label className="catalog-sort-shell">
                        <span className="catalog-sort-label">Sort</span>
                        <select
                            className="catalog-sort-select"
                            value={catalogSort}
                            onChange={(event) => {
                                window.location.assign(
                                    getReservationsHref(
                                        1,
                                        event.target.value,
                                        catalogFilter,
                                    ),
                                );
                            }}
                        >
                            {catalogSortOptions.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label className="catalog-sort-shell">
                        <span className="catalog-sort-label">People</span>
                        <select
                            className="catalog-sort-select"
                            value={catalogFilter}
                            onChange={(event) => {
                                window.location.assign(
                                    getReservationsHref(
                                        1,
                                        catalogSort,
                                        event.target.value,
                                    ),
                                );
                            }}
                        >
                            {catalogFilterOptions.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </label>
                </div>
            </div>

            {feedback.message ? (
                <div className={`feedback feedback-${feedback.type}`}>
                    {feedback.message}
                </div>
            ) : null}

            <div className="table-grid table-grid-catalog">
                {catalogTables.length > 0 ? (
                    catalogTables.map((table) => (
                        <TableCard
                            key={table.id}
                            table={table}
                            onSelect={onTableSelect}
                        />
                    ))
                ) : (
                    <div className="empty-state catalog-empty-state">
                        No tables match this people filter right now.
                    </div>
                )}
            </div>

            {totalCatalogPages > 1 ? (
                <nav
                    className="catalog-pagination"
                    aria-label="Reservation tables pagination"
                >
                    <a
                        className={`pagination-link ${
                            catalogPage === 1 ? 'pagination-link-disabled' : ''
                        }`}
                        href={getReservationsHref(
                            Math.max(1, catalogPage - 1),
                            catalogSort,
                            catalogFilter,
                        )}
                        aria-disabled={catalogPage === 1}
                    >
                        Previous
                    </a>

                    <div className="pagination-pages">
                        {Array.from({ length: totalCatalogPages }, (_, index) => {
                            const pageNumber = index + 1;

                            return (
                                <a
                                    key={pageNumber}
                                    className={`pagination-link ${
                                        catalogPage === pageNumber
                                            ? 'pagination-link-active'
                                            : ''
                                    }`}
                                    href={getReservationsHref(
                                        pageNumber,
                                        catalogSort,
                                        catalogFilter,
                                    )}
                                    aria-current={
                                        catalogPage === pageNumber
                                            ? 'page'
                                            : undefined
                                    }
                                >
                                    {pageNumber}
                                </a>
                            );
                        })}
                    </div>

                    <a
                        className={`pagination-link ${
                            catalogPage === totalCatalogPages
                                ? 'pagination-link-disabled'
                                : ''
                        }`}
                        href={getReservationsHref(
                            Math.min(totalCatalogPages, catalogPage + 1),
                            catalogSort,
                            catalogFilter,
                        )}
                        aria-disabled={catalogPage === totalCatalogPages}
                    >
                        Next
                    </a>
                </nav>
            ) : null}
        </section>
    );
}
