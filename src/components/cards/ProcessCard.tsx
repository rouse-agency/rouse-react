interface ProcessCardProps {
  title: string;
  desc: string;
  image: string;
}

export default function ProcessCard({ title, desc, image }: ProcessCardProps) {
  return (
    <div className="process-card">
      <div className="process-card__image-wrap">
        <img src={image} alt={title} className="process-card__image" />
      </div>
      <div className="process-card__content">
        <h5 className="process-card__title">{title}</h5>
        <p className="process-card__desc">{desc}</p>
      </div>
    </div>
  );
}
