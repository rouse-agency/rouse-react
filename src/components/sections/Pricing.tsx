"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Tag from "@/components/ui/Tag";
import PricingCard from "@/components/cards/PricingCard";

const plans = {
  standard: {
    annual: "$2800",
    monthly: "$3200",
    features: [
      "1 Dedicated senior designer",
      "Custom landing page design",
      "Monthly design review",
      "Email support",
      "Access to design resources library",
    ],
  },
  premium: {
    annual: "$4000",
    monthly: "$4800",
    features: [
      "2 dedicated senior designers",
      "Complete website design & development",
      "Bi-Weekly strategy & progress meetings",
      "Priority email & phone support",
      "Full access to design resources",
    ],
  },
};

export default function Pricing() {
  const [billing, setBilling] = useState<"annual" | "monthly">("annual");

  return (
    <motion.section
      className="section section--dark-rounded pricing"
      id="pricing"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 0.8 }}
    >
      <div className="pricing__bg" />
      <div className="pricing__content" style={{ paddingTop: 120, paddingBottom: 120 }}>
        <div className="section__header">
          <Tag variant="dark">Cennik</Tag>
          <h2 className="h2" style={{ color: "var(--color-white)" }}>
            Plany dopasowane do każdego etapu Twojego projektu
          </h2>
        </div>
        <div className="pricing-toggle" id="pricingToggle">
          <button
            className={`pricing-toggle__btn${billing === "annual" ? " active" : ""}`}
            onClick={() => setBilling("annual")}
          >
            Roczny
          </button>
          <button
            className={`pricing-toggle__btn${billing === "monthly" ? " active" : ""}`}
            onClick={() => setBilling("monthly")}
          >
            Miesięczny
          </button>
        </div>
        <div className="pricing__cards">
          <PricingCard
            variant="standard"
            name="Standard"
            desc="Essential design services"
            price={billing === "annual" ? plans.standard.annual : plans.standard.monthly}
            features={plans.standard.features}
            btnVariant="white"
          />
          <PricingCard
            variant="premium"
            name="Premium"
            desc="For projects that demand the best"
            price={billing === "annual" ? plans.premium.annual : plans.premium.monthly}
            features={plans.premium.features}
            btnVariant="dark"
          />
        </div>
      </div>
    </motion.section>
  );
}
