"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap-config";
import Link from "next/link";
import LightCircles from "./LightCircles";

const ctaText = "Po co czekać? Zrób ten krok. Spraw, by Twój proces projektowy był bezstresowy.";

export default function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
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
    { scope: sectionRef }
  );

  return (
    <section className="cta-section" id="cta" ref={sectionRef}>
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
  );
}
