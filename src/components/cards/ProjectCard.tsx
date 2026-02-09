import Link from "next/link";

interface ProjectCardProps {
  href: string;
  tags: string[];
  title: string;
  image: string;
  alt: string;
}

export default function ProjectCard({ href, tags, title, image, alt }: ProjectCardProps) {
  return (
    <Link href={href}>
      <div className="project-card">
        <div className="project-card__tags">
          {tags.map((tag) => (
            <span key={tag} className="project-card__tag">{tag}</span>
          ))}
        </div>
        <h3 className="project-card__title">{title}</h3>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt={alt} className="project-card__image" />
      </div>
    </Link>
  );
}
