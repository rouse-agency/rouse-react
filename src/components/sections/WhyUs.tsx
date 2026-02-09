"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Tag from "@/components/ui/Tag";
import ValueCard from "@/components/cards/ValueCard";

const values = [
  {
    icon: "/assets/images/about-icon-1.png",
    title: "Stworzone specjalnie dla Ciebie",
    desc: "Nie robimy szablonowych rozwiązań. Każdy projekt jest dopasowany, by odzwierciedlać serce Twojej marki.",
  },
  {
    icon: "/assets/images/about-icon-2.png",
    title: "Szybka realizacja",
    desc: "Wiemy, jak pracować szybko. Możesz oczekiwać aktualizacji co dwa dni.",
  },
  {
    icon: "/assets/images/about-icon-3.png",
    title: "Wyniki > ładne obrazki",
    desc: "Tworzymy projekty, które nie tylko dobrze wyglądają, ale przynoszą realne, mierzalne wyniki.",
  },
];

export default function WhyUs() {
  return (
    <motion.section
      className="section section--cream-light about-section"
      id="about"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 0.8 }}
    >
      <div className="about-section__header">
        <div className="about-section__header-content">
          <div className="about-section__header-text">
            <Tag>Dlaczego my</Tag>
            <h3 className="h3">Design, który dowozi</h3>
            <p className="body-lg">
              Doświadcz magii, która powstaje, gdy kreatywność spotyka strategię — oto korzyści ze współpracy z nami.
            </p>
          </div>
          <div className="about-section__buttons">
            <Link href="/contact" className="btn btn--medium btn--dark">Umów rozmowę</Link>
            <a href="#process" className="btn btn--medium btn--secondary">Jak to działa?</a>
          </div>
        </div>
      </div>
      <div className="about-section__panel">
        <div className="about-section__video-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/images/about-video-card.png"
            alt="Intro video"
            className="about-section__video-img"
          />
          <div className="about-section__video-overlay">
            <div className="about-section__video-play">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M6 4l12 6-12 6V4z" fill="#fff" />
              </svg>
            </div>
            <span className="about-section__video-label">Watch an intro</span>
          </div>
        </div>
        <div className="about-section__features">
          {values.map((v) => (
            <ValueCard key={v.title} {...v} />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
