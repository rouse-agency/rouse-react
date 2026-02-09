"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Tag from "@/components/ui/Tag";
import MetricCard from "@/components/cards/MetricCard";
import { offerings, metrics } from "@/data/services";

export default function Services() {
  return (
    <motion.section
      className="section services"
      id="services"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 0.8 }}
    >
      <div className="container">
        <div className="section__header">
          <Tag>Usługi</Tag>
          <h3 className="h3">Twoja wizja, udoskonalona designem</h3>
          <p className="body-lg">Doświadcz kompleksowych usług designu, które przekształcą Twoją markę i przyniosą realne wyniki.</p>
          <Link href="/contact" className="btn btn--medium btn--dark">Umów rozmowę</Link>
        </div>

        <div className="services__offerings">
          <div className="offerings__header">
            <h4 className="h-extra">Twój kompleksowy partner kreatywny.</h4>
            <p className="body-md" style={{ color: "var(--color-text-dark-55)", marginTop: 8 }}>
              Od pomysłu po realizację, obejmujemy każdy aspekt podróży Twojej marki.
            </p>
          </div>
          <div className="offerings__list">
            {offerings.map((title) => (
              <div key={title} className="offerings__item">
                <span className="offerings__item-title">{title}</span>
                <svg className="offerings__item-arrow" viewBox="0 0 20 20" fill="none">
                  <path d="M5 10h10m-4-4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            ))}
          </div>
        </div>

        <div className="services__metrics">
          {metrics.map((m) => (
            <MetricCard key={m.label} {...m} />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
