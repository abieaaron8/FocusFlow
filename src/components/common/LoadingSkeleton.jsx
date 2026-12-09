export function TableSkeleton({ rows = 5 }) {
  return (
    <div className="ff-card p-4" aria-busy="true" aria-label="Loading records">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="ff-skeleton ff-skeleton-title" />
        <div className="ff-skeleton ff-skeleton-line ff-skeleton-short" />
      </div>
      <div className="d-flex flex-column gap-3">
        {Array.from({ length: rows }).map((_, index) => (
          <div className="d-flex align-items-center gap-3" key={index}>
            <div className="ff-skeleton ff-skeleton-circle flex-shrink-0" />
            <div className="flex-grow-1 d-flex flex-column gap-2">
              <div className="ff-skeleton ff-skeleton-line ff-skeleton-medium" />
              <div className="ff-skeleton ff-skeleton-line ff-skeleton-short" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CardGridSkeleton({ count = 4 }) {
  return (
    <div className="row g-3" aria-busy="true" aria-label="Loading cards">
      {Array.from({ length: count }).map((_, index) => (
        <div className="col-12 col-sm-6 col-xl-3" key={index}>
          <div className="ff-card p-4 d-flex flex-column gap-3">
            <div className="ff-skeleton ff-skeleton-circle" />
            <div className="ff-skeleton ff-skeleton-line ff-skeleton-short" />
            <div className="ff-skeleton ff-skeleton-title" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="container-fluid p-4" aria-busy="true" aria-label="Loading page">
      <CardGridSkeleton count={4} />
      <div className="row g-4 mt-1">
        <div className="col-12 col-lg-8">
          <div className="ff-card p-4">
            <div className="ff-skeleton ff-skeleton-title mb-3" />
            <div className="ff-skeleton ff-skeleton-chart" />
          </div>
        </div>
        <div className="col-12 col-lg-4">
          <TableSkeleton rows={4} />
        </div>
      </div>
    </div>
  );
}
