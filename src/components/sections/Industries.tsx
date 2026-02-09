"use client";

import { motion } from "framer-motion";
import Tag from "@/components/ui/Tag";
import { industries, type TickerItem } from "@/data/services";

function TickerRow({ items, duration, reverse }: { items: TickerItem[]; duration: string; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className={`ticker${reverse ? " ticker--reverse" : ""}`} style={{ "--ticker-duration": duration } as React.CSSProperties}>
      <div className="ticker__track">
        {doubled.map((item, i) => {
          if (item.type === "icon") {
            return (
              <span key={i} className="ticker__item ticker__item--icon">
                <img src={item.src} alt="" />
              </span>
            );
          }
          return (
            <span key={i} className={`ticker__item ticker__item--${item.type}`}>
              {item.text}
            </span>
          );
        })}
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
        <div className="industries__header-text">
          <h3 className="h3 industries__title">Każda branża jest inna. <span className="industries__title-strong">Mówimy językiem Twojej branży.</span></h3>
          <p className="industries__subtitle">
            Bez względu na Twoją dziedzinę, nasze doświadczenie obejmuje wiele branż, dzięki czemu rozumiemy Twoje specyficzne potrzeby i wyzwania.
          </p>
        </div>
      </div>
      <div className="industries__tickers">
        <TickerRow items={industries.row1} duration="40s" />
        <TickerRow items={industries.row2} duration="25s" reverse />
        <TickerRow items={industries.row3} duration="50s" />
      </div>
      <div className="industries__border" />
    </motion.section>
  );
}
