interface ValueCardProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

export default function ValueCard({ icon, title, desc }: ValueCardProps) {
  return (
    <div className="value-card hover-lift">
      <div className="value-card__icon">{icon}</div>
      <h5 className="value-card__title">{title}</h5>
      <p className="value-card__desc">{desc}</p>
    </div>
  );
}
