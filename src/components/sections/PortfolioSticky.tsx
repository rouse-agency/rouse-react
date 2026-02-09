"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap-config";
import Tag from "@/components/ui/Tag";
import ProjectCard from "@/components/cards/ProjectCard";

const portfolioItems = [
  {
    href: "/work/lisek-app",
    tags: ["Aplikacja mobilna", "2026"],
    title: "Lisek app",
    image: "https://framerusercontent.com/images/CmU5gYA9k6R2qtOOkSHD1pAHWM.png",
    alt: "Lisek app",
  },
  {
    href: "/work/solstice",
    tags: ["Branding", "2024"],
    title: "Playmaker",
    image: "https://framerusercontent.com/images/RorO3LNabEqw0LcF2l5kOHaxyVw.png",
    alt: "Playmaker",
  },
  {
    href: "/work/klara",
    tags: ["Projektowanie produktu", "2023"],
    title: "Wishdrop",
    image: "https://framerusercontent.com/images/9CeMb4yS5PIWXOlmnj19FxskbI.jpg",
    alt: "Wishdrop",
  },
];

export default function PortfolioSticky() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const items = containerRef.current?.querySelectorAll(".portfolio-sticky__item");
      if (!items?.length) return;

      items.forEach((item) => {
        const card = item.querySelector(".project-card");
        if (!card) return;

        gsap.fromTo(
          card,
          { scale: 0.95, opacity: 0.8 },
          {
            scale: 1,
            opacity: 1,
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
              end: "top 20%",
              scrub: 1,
            },
          }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <section className="section section--light portfolio-sticky" id="portfolio" ref={containerRef}>
      <div className="portfolio-sticky__header">
        <Tag>Portfolio</Tag>
        <h3 className="h3">Wgląd w naszą kreatywną podróż — projekty, z których jesteśmy dumni</h3>
      </div>
      {portfolioItems.map((item) => (
        <div key={item.href} className="portfolio-sticky__item">
          <ProjectCard {...item} />
        </div>
      ))}
    </section>
  );
}
