export default function StatCard({ title, value, change, trend = 'up' }) {
  return (
    <article className="card stat-card">
      <p className="stat-title">{title}</p>
      <div className="stat-main">
        <strong>{value}</strong>
        <span className={`trend ${trend}`}>{change}</span>
      </div>
    </article>
  );
}
