import type { Testimonial } from "@/data/testimonials";

interface TestimonialCardProps extends Testimonial {
  rotation?: string;
}

export default function TestimonialCard({ avatar, text, author, role, rotation }: TestimonialCardProps) {
  return (
    <div className={`testimonial-card ${rotation || ""} hover-lift`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={avatar} alt={author} className="testimonial-card__avatar" />
      <p className="testimonial-card__text">{text}</p>
      <div>
        <p className="testimonial-card__author">{author}</p>
        <p className="testimonial-card__role">{role}</p>
      </div>
    </div>
  );
}
