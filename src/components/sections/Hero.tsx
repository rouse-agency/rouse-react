"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SocialProof from "@/components/ui/SocialProof";
import TimeDisplay from "@/components/ui/TimeDisplay";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__bg" />
      <div className="hero__content">
        <h1 className="hero__title">
          <span className="hero__title-muted">Z właściwym partnerem Twój biznes staje się </span>
          <span className="hero__title-strong">silniejszy</span>
        </h1>
        <p className="hero__subtitle">
          Od koncepcji po wdrożenie tworzymy spójne doświadczenia cyfrowe, które rezonują z Twoją publicznością.
        </p>
        <Link href="/contact" className="hero__cta-btn">
          Rozpocznij projekt
        </Link>
        <SocialProof />
      </div>
      <div className="hero__bottom-info">
        <div className="hero__bottom-bg" />
        <span className="hero__bottom-label">Warszawa</span>
        <div className="hero__bottom-separator" />
        <TimeDisplay />
      </div>
      <div className="hero__dashed-border" />
      {/* Cursor 1: Purple */}
      <motion.div
        className="hero__cursor hero__cursor-1"
        animate={{
          x: [0, 6, -4, 8, -2, 0],
          y: [0, -8, 4, -3, 7, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <img src="/assets/icons/cursor-purple.svg" alt="" className="hero__cursor-svg" />
        <div className="hero__cursor-bubble hero__cursor-bubble--purple">Główny projektant</div>
      </motion.div>
      {/* Cursor 2: Green */}
      <motion.div
        className="hero__cursor hero__cursor-2"
        animate={{
          x: [0, -5, 7, -3, 4, 0],
          y: [0, 6, -5, 8, -4, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <img src="/assets/icons/cursor-green.svg" alt="" className="hero__cursor-svg" />
        <div className="hero__cursor-bubble hero__cursor-bubble--green">Może Ty?</div>
      </motion.div>
    </section>
  );
}
