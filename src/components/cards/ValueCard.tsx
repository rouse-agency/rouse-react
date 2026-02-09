interface ValueCardProps {
  icon: string;
  title: string;
  desc: string;
}

export default function ValueCard({ icon, title, desc }: ValueCardProps) {
  return (
    <div className="value-card">
      <div className="value-card__icon">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={icon} alt="" className="value-card__icon-img" />
      </div>
      <div className="value-card__content">
        <h5 className="value-card__title">{title}</h5>
        <p className="value-card__desc">{desc}</p>
      </div>
    </div>
  );
}
