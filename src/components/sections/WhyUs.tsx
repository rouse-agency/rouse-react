"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Tag from "@/components/ui/Tag";
import ValueCard from "@/components/cards/ValueCard";

const values = [
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#f0eeeb" /><path d="M16 24l6 6 10-12" stroke="#121212" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
    ),
    title: "Stworzone specjalnie dla Ciebie",
    desc: "Nie robimy szablonowych rozwiązań. Każdy projekt jest unikalny i dopasowany do Twoich potrzeb i celów biznesowych.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#f0eeeb" /><path d="M15 24h18M24 15v18" stroke="#121212" strokeWidth="2.5" strokeLinecap="round" /></svg>
    ),
    title: "Szybka realizacja",
    desc: "Wiemy, jak pracować szybko bez utraty jakości. Twoje projekty będą gotowe na czas, bez kompromisów.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#f0eeeb" /><path d="M14 32l8-8 5 5 7-11" stroke="#121212" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
    ),
    title: "Wyniki > ładne obrazki",
    desc: "Tworzymy projekty, które przynoszą realne wyniki. Design to nie tylko estetyka — to narzędzie biznesowe.",
  },
];

export default function WhyUs() {
  return (
    <motion.section
      className="section section--gray"
      id="about"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 0.8 }}
    >
      <div className="section section--cream-light" style={{ borderRadius: 0, padding: "120px 100px 12px" }}>
        <div className="section__header">
          <Tag>Dlaczego my</Tag>
          <h3 className="h3">Design, który dowozi</h3>
          <p className="body-lg">Doświadcz magii, która powstaje, gdy kreatywność spotyka strategię. Oferujemy design, który naprawdę dowozi wyniki.</p>
          <div className="section__buttons">
            <Link href="/contact" className="btn btn--medium btn--dark">Umów rozmowę</Link>
            <a href="#process" className="btn btn--medium btn--secondary">Jak to działa?</a>
          </div>
        </div>
      </div>
      <div className="about-section__panel" style={{ background: "var(--color-cream-light)" }}>
        <div className="about-section__features">
          {values.map((v) => (
            <ValueCard key={v.title} {...v} />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
