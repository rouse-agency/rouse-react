"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-config";
import type { Project } from "@/data/projects";
import TestimonialCard from "@/components/cards/TestimonialCard";
import LightCircles from "./LightCircles";

const ctaText = "Po co czekać? Zrób ten krok. Spraw, by Twój proces projektowy był bezstresowy.";

export default function CaseStudyTemplate({ project }: { project: Project }) {
  const ctaRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      if (!textRef.current) return;
      const words = textRef.current.querySelectorAll(".word");
      if (!words.length) return;

      gsap.to(words, {
        opacity: 1,
        stagger: 0.05,
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
          end: "bottom 40%",
          scrub: 1,
        },
      });
    },
    { scope: ctaRef }
  );

  return (
    <>
      {/* Case Study Intro */}
      <motion.section
        className="case-study-intro"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="case-study-intro__inner">
          <div className="case-study-intro__content">
            <div className="case-study-intro__desc">
              <h2 className="h2" style={{ textAlign: "left" }}>{project.title}</h2>
              <div className="case-study-intro__overview">
                <h5 className="h-extra">Przegląd</h5>
                <p className="body-lg">{project.description}</p>
              </div>
            </div>
            <div className="case-study__core-info">
              <div className="case-study__info-item">
                <span className="case-study__info-label">Klient</span>
                <span className="case-study__info-value">{project.client}</span>
              </div>
              <div className="case-study__info-item">
                <span className="case-study__info-label">Branża</span>
                <span className="case-study__info-value">{project.industry}</span>
              </div>
              <div className="case-study__info-item">
                <span className="case-study__info-label">Rok</span>
                <span className="case-study__info-value">{project.year}</span>
              </div>
            </div>
          </div>
          <TestimonialCard
            avatar={project.testimonial.avatar}
            text={project.testimonial.text}
            author={project.testimonial.author}
            role={project.testimonial.role}
            rotation="rotate-2"
          />
        </div>
      </motion.section>

      {/* Project Images */}
      <motion.section
        className="case-study__images"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="case-study__images-grid">
          {project.images.map((row, i) => (
            <div key={i} className="case-study__images-row">
              {row.map((src, j) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={j} src={src} alt={project.title} />
              ))}
            </div>
          ))}
        </div>
      </motion.section>

      {/* CTA */}
      <section className="cta-section" ref={ctaRef}>
        <LightCircles />
        <div className="cta-section__content">
          <p className="cta-section__text" ref={textRef}>
            {ctaText.split(/\s+/).map((word, i) => (
              <span key={i} className="word">
                {word}{" "}
              </span>
            ))}
          </p>
          <Link href="/contact" className="btn btn--large btn--white">
            Rozpocznij projekt
          </Link>
        </div>
      </section>
    </>
  );
}
