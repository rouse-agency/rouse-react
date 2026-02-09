import Link from "next/link";

interface PricingCardProps {
  variant: "standard" | "premium";
  name: string;
  desc: string;
  price: string;
  features: string[];
  btnVariant: "white" | "dark";
}

export default function PricingCard({ variant, name, desc, price, features, btnVariant }: PricingCardProps) {
  return (
    <div className={`pricing-card pricing-card--${variant}`}>
      <div>
        <h4 className="pricing-card__name" style={variant === "standard" ? { color: "var(--color-white)" } : undefined}>
          {name}
        </h4>
        <p className="pricing-card__desc">{desc}</p>
      </div>
      <div>
        <span
          className="pricing-card__price"
          style={variant === "standard" ? { color: "var(--color-white)" } : undefined}
        >
          {price}
        </span>
        <span className="pricing-card__period">/miesiąc</span>
      </div>
      <div className="pricing-card__features">
        {features.map((feature) => (
          <div
            key={feature}
            className="pricing-card__feature"
            style={variant === "standard" ? { color: "var(--color-text-light-70)" } : undefined}
          >
            {feature}
          </div>
        ))}
      </div>
      <Link
        href="/contact"
        className={`btn btn--large btn--${btnVariant}`}
        style={{ width: "100%", marginTop: "auto" }}
      >
        Rozpocznij
      </Link>
    </div>
  );
}
