
type StatCardProps = {
  title: string;
  value: string;
  change?: string;
  icon?: string;
};

export default function StatCard({
  title,
  value,
  change,
  icon,
}: StatCardProps) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <span>{title}</span>
        <span>{icon}</span>
      </div>

      <h2>{value}</h2>

      {change && (
        <p className="stat-change">{change}</p>
      )}
    </div>
  );
}
