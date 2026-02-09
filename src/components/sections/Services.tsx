"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Tag from "@/components/ui/Tag";
import MetricCard from "@/components/cards/MetricCard";
import { offerings, metrics } from "@/data/services";

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path
        d="M3.75 9L7.5 12.75L14.25 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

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
      <div className="services__header">
        <div className="services__header-content">
          <Tag>Usługi</Tag>
          <h3 className="h3 services__title">Twoja wizja, udoskonalona designem</h3>
          <p className="services__subtitle">
            Doświadcz kompleksowych usług designu, które pomagają Ci się wyróżnić i osiągnąć cele biznesowe.
          </p>
        </div>
        <Link href="/contact" className="btn btn--medium btn--dark">Umów rozmowę</Link>
      </div>

      <div className="services__panel">
        <div className="services__desktop">
          <div className="services__desktop-bg" />
          <div className="services__desktop-content">
            <div className="services__desktop-text">
              <h4 className="services__desktop-title">
                Twój kompleksowy partner{"\n"}kreatywny.
              </h4>
              <p className="services__desktop-desc">
                Od pomysłu po realizację, obejmujemy każdy aspekt podróży Twojej marki. Nasz zespół dostarcza wszystkie usługi, których potrzebujesz do budowy i rozwoju.
              </p>
            </div>
            <div className="services__offerings-list">
              {offerings.map((title) => (
                <div key={title} className="services__offering-item">
                  <CheckIcon />
                  <span>{title}</span>
                </div>
              ))}
            </div>
            <Link href="/contact" className="services__desktop-btn">
              Book a call
            </Link>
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
