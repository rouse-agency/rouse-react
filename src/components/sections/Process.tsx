"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Tag from "@/components/ui/Tag";
import ProcessCard from "@/components/cards/ProcessCard";
import { processSteps } from "@/data/services";

export default function Process() {
  return (
    <motion.section
      className="section process"
      id="process"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 0.8 }}
    >
      <div className="container">
        <div className="section__header">
          <Tag>Proces</Tag>
          <h3 className="h3">Jak ożywiamy Twoje pomysły</h3>
          <p className="body-lg">Odkryj, jak nasz etapowy proces prowadzi Cię od koncepcji do gotowego projektu.</p>
        </div>
        <div className="process__cards">
          {processSteps.map((step) => (
            <ProcessCard key={step.number} {...step} />
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 48 }}>
          <Link href="/contact" className="btn btn--medium btn--dark">Umów rozmowę</Link>
        </div>
      </div>
    </motion.section>
  );
}
