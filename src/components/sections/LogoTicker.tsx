"use client";

import { motion } from "framer-motion";
import { logoTickerImages } from "@/data/services";

export default function LogoTicker() {
  const allLogos = [...logoTickerImages, ...logoTickerImages];

  return (
    <motion.section
      className="section section--light logo-ticker"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 0.8 }}
    >
      <h4 className="h4 logo-ticker__title">Te firmy nam ufają</h4>
      <div className="ticker" style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div className="ticker__track" style={{ "--ticker-duration": "30s" } as React.CSSProperties}>
          {allLogos.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={src} alt="Logo" className="ticker__logo" />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
