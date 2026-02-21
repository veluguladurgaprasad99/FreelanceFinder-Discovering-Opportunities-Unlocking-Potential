export default function DashboardCard({ title, count, button }) {
  return (
    <div className="dashboard-card">
      <h4>{title}</h4>
      <p className="count">{count}</p>
      {button && <button>{button}</button>}
    </div>
  );
}
