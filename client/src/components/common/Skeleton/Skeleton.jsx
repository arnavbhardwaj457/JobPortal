import "./Skeleton.css";

const Skeleton = ({ width, height, borderRadius, className = "" }) => {
  return (
    <div
      className={`skeleton ${className}`}
      style={{ width, height, borderRadius }}
    />
  );
};

export const SkeletonCard = () => (
  <div className="skeleton-card">
    <div className="skeleton-card-header">
      <Skeleton width={48} height={48} borderRadius="12px" />
      <div className="skeleton-card-header-text">
        <Skeleton width="60%" height={16} />
        <Skeleton width="40%" height={14} />
      </div>
    </div>
    <Skeleton width="90%" height={14} />
    <Skeleton width="70%" height={14} />
    <div className="skeleton-card-footer">
      <Skeleton width={80} height={28} borderRadius="999px" />
      <Skeleton width={80} height={28} borderRadius="999px" />
      <Skeleton width={80} height={28} borderRadius="999px" />
    </div>
  </div>
);

export default Skeleton;
