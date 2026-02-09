"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import type { Testimonial } from "@/data/testimonials";

interface TestimonialCardProps extends Testimonial {
  rotation?: number;
}

export default function TestimonialCard({ avatar, text, author, role, rotation = 0 }: TestimonialCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      visible: true,
    });
  };

  const handleMouseLeave = () => {
    setCursor((prev) => ({ ...prev, visible: false }));
  };

  return (
    <div
      ref={cardRef}
      className="testimonial-card"
      style={{ transform: `rotate(${rotation}deg)` }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="testimonial-card__bg-image" />
      <div className="testimonial-card__content">
        <div className="testimonial-card__avatar-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={avatar} alt={author} className="testimonial-card__avatar" />
        </div>
        <p className="testimonial-card__text">{text}</p>
      </div>
      <div className="testimonial-card__credentials">
        <p className="testimonial-card__author">{author}</p>
        <p className="testimonial-card__role">{role}</p>
      </div>
      {cursor.visible && (
        <Link
          href="/contact"
          className="testimonial-card__cursor"
          style={{
            left: cursor.x,
            top: cursor.y,
          }}
        >
          Też tak chcę →
        </Link>
      )}
    </div>
  );
}
