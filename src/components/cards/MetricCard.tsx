interface MetricCardProps {
  value: string;
  label: string;
  desc?: string;
}

export default function MetricCard({ value, label, desc }: MetricCardProps) {
  return (
    <div className="metric-card">
      <span className="metric-card__value">{value}</span>
      <span className="metric-card__label">{label}</span>
      {desc && <p className="metric-card__desc">{desc}</p>}
    </div>
  );
}
