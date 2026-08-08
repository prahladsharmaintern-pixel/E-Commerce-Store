import React from 'react';

export function ProductSkeletonGrid({ count = 8 }: { count?: number }) {
  return (
    <div className="skeleton-grid" aria-label="Loading products...">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="skeleton-card">
          <div className="skeleton-image shimmer" />
          <div className="skeleton-body">
            <div className="skeleton-line category shimmer" />
            <div className="skeleton-line title shimmer" />
            <div className="skeleton-line title-short shimmer" />
            <div className="skeleton-footer">
              <div className="skeleton-line price shimmer" />
              <div className="skeleton-button shimmer" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductSkeletonGrid;
