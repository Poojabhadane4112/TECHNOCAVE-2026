function StatCard({ title, value, subtitle, icon, className = "" }) {
  return (
    <div className={`stat-card ${className}`}>
      <div className="stat-card-top">
        <span className="stat-title">{title}</span>
        <div className="stat-icon">{icon}</div>
      </div>

      <div className="stat-value">{value}</div>

      <div className="stat-subtitle">{subtitle}</div>
    </div>
  );
}

export default StatCard;