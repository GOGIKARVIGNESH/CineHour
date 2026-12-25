export function CatalogueLoading() {
  return <div className="shell page-space" role="status" aria-live="polite"><span className="sr-only">Loading CineHour</span>
    <div className="skeleton skeleton-heading"/><div className="poster-grid">{Array.from({ length: 6 }, (_, index) => <div key={index} className="skeleton poster"/>)}</div>
  </div>;
}
