"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Tag from "@/components/ui/Tag";
import FaqItemComponent from "@/components/cards/FaqItem";
import { faqItems } from "@/data/faq";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <motion.section
      className="section section--light faq-section"
      id="faq"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 0.8 }}
    >
      <div className="container flex flex-col items-center">
        <div className="section__header">
          <Tag>Pytania</Tag>
          <h3 className="h3">Masz pytania? Mamy odpowiedzi</h3>
        </div>
        <div className="faq-accordion">
          {faqItems.map((item, i) => (
            <FaqItemComponent
              key={i}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
      <div className="faq-section__accent" />
    </motion.section>
  );
}
