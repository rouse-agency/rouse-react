interface ProcessCardProps {
  number: string;
  title: string;
  desc: string;
}

export default function ProcessCard({ number, title, desc }: ProcessCardProps) {
  return (
    <div className="process-card hover-lift">
      <span className="process-card__number">{number}</span>
      <h5 className="process-card__title">{title}</h5>
      <p className="process-card__desc">{desc}</p>
    </div>
  );
}
