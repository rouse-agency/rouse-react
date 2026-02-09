"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Tag from "@/components/ui/Tag";
import TestimonialCard from "@/components/cards/TestimonialCard";
import { testimonials } from "@/data/testimonials";

const rotations = [3, -2, 2, -3];

export default function Testimonials() {
  return (
    <motion.section
      className="section section--light testimonials"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 0.8 }}
    >
      <div className="section__header">
        <Tag>Zaufali nam</Tag>
        <h3 className="h3">Prawdziwe opinie, realne wyniki.</h3>
        <p className="body-lg">
          Posłuchaj marek, z którymi współpracowaliśmy i odkryj wpływ, jaki miały nasze projekty.
        </p>
        <Link href="/contact" className="btn btn--medium btn--dark">Umów rozmowę</Link>
      </div>
      <div className="testimonials__cards">
        {testimonials.map((t, i) => (
          <TestimonialCard key={t.author} {...t} rotation={rotations[i]} />
        ))}
      </div>
    </motion.section>
  );
}
