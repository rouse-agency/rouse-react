"use client";

import { motion } from "framer-motion";
import Tag from "@/components/ui/Tag";
import { industries } from "@/data/services";

function TickerRow({ items, duration, reverse }: { items: string[]; duration: string; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className={`ticker${reverse ? " ticker--reverse" : ""}`} style={{ "--ticker-duration": duration } as React.CSSProperties}>
      <div className="ticker__track">
        {doubled.map((item, i) => (
          <span key={i} className="ticker__item">{item}</span>
        ))}
      </div>
    </div>
  );
}

export default function Industries() {
  return (
    <motion.section
      className="section section--light industries"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 0.8 }}
    >
      <div className="industries__header">
        <Tag>Branże</Tag>
        <h3 className="h3">Każda branża jest inna. Mówimy językiem Twojej branży.</h3>
        <p className="body-lg" style={{ color: "var(--color-text-dark-55)", maxWidth: 600 }}>
          Bez względu na Twoją dziedzinę, nasze doświadczenie obejmuje wiele branż. Wiemy, co działa i co przynosi rezultaty.
        </p>
      </div>
      <div className="industries__tickers">
        <TickerRow items={industries.row1} duration="40s" />
        <TickerRow items={industries.row2} duration="25s" reverse />
        <TickerRow items={industries.row3} duration="50s" />
      </div>
    </motion.section>
  );
}
