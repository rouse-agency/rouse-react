import Link from "next/link";

interface WorkCardProps {
  slug: string;
  image: string;
  alt: string;
  category: string;
  year: string;
  title: string;
}

export default function WorkCard({ slug, image, alt, category, year, title }: WorkCardProps) {
  return (
    <Link href={`/work/${slug}`} className="work-card hover-lift">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt={alt} className="work-card__image" />
      <div className="work-card__content">
        <span className="work-card__category">{category} &middot; {year}</span>
        <h4 className="work-card__title">{title}</h4>
      </div>
    </Link>
  );
}
