import {
    getCatalogCardLine,
    getCatalogCardTag,
} from '../lib/helpers.js';

export default function TableCard({ table, onSelect }) {
    return (
        <article
            className={`table-card table-card-product ${
                table.is_available ? '' : 'table-card-booked'
            }`}
        >
            <div className="table-media product-card-media">
                <img src={table.image_url} alt={table.name} />
                <div className="table-media-overlay product-card-overlay">
                    <span className="table-chip product-card-category">
                        {getCatalogCardTag(table)}
                    </span>
                </div>
            </div>

            <div className="table-content product-card-content">
                <div className="product-card-head">
                    <div className="product-card-title-group">
                        <h3>{table.name}</h3>
                        <p className="product-card-line">
                            {getCatalogCardLine(table)}
                        </p>
                    </div>
                    {!table.is_available ? (
                        <span className="status-tag product-card-status status-tag-closed">
                            Out of stock
                        </span>
                    ) : null}
                </div>

                <p className="table-area product-card-subline">{table.price_note}</p>

                <p className="table-description product-card-description">
                    {table.short_description}
                </p>

                <div className="product-card-foot">
                    <div className="product-card-meta">
                        <small>{table.availability_hint}</small>
                        <span>{table.status_note}</span>
                    </div>

                    <button
                        aria-label={
                            table.is_available
                                ? `Open ${table.name} booking page`
                                : `${table.name} is booked`
                        }
                        className="table-button product-card-button"
                        disabled={!table.is_available}
                        onClick={() => onSelect(table)}
                        type="button"
                    >
                        {table.is_available ? '+' : '-'}
                    </button>
                </div>
            </div>
        </article>
    );
}
