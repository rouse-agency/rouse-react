interface BentoCardProps {
  title: string;
  desc: string;
  wide?: boolean;
}

export default function BentoCard({ title, desc, wide }: BentoCardProps) {
  return (
    <div className={`bento-card${wide ? " bento-card--wide" : ""} hover-lift`}>
      <h5 className="bento-card__title">{title}</h5>
      <p className="bento-card__desc">{desc}</p>
    </div>
  );
}
