import type { Metadata } from "next";
import Link from "next/link";
import BlurGradient from "@/components/layout/BlurGradient";
import Tag from "@/components/ui/Tag";
import BentoCard from "@/components/cards/BentoCard";

export const metadata: Metadata = {
  title: "O nas",
  description: "Jesteśmy Sol, kreatywną siłą oddaną tworzeniu wyjątkowych doświadczeń cyfrowych.",
};

const bentoCards = [
  { title: "Innovative Design Approach", desc: "We leverage the latest trends to keep your brand ahead of the curve.", wide: true },
  { title: "Results-Driven", desc: "We design with your business goals in mind, ensuring impactful results." },
  { title: "Collaborative Process", desc: "We work closely with you, blending your vision with our creative expertise." },
  { title: "End-to-End Service Offering", desc: "From concept to launch, we handle every aspect of the design process.", wide: true },
];

export default function AboutPage() {
  return (
    <>
      <BlurGradient />

      {/* Hero */}
      <section className="about-hero">
        <h4 className="h4 about-hero__text">
          Jesteśmy Sol, kreatywną siłą oddaną tworzeniu wyjątkowych doświadczeń cyfrowych. Z ponad 9-letnim doświadczeniem specjalizujemy się w przekształcaniu pomysłów w wizualnie oszałamiające i przyjazne dla użytkownika projekty, od startupów po uznane marki.
        </h4>
        <div className="services-ticker">
          <div className="ticker">
            <div className="ticker__track" style={{ "--ticker-duration": "40s" } as React.CSSProperties}>
              {["Web Design", "Branding", "UI/UX", "Product Design", "Mobile Apps", "Development", "Web Design", "Branding", "UI/UX", "Product Design", "Mobile Apps", "Development"].map((item, i) => (
                <span key={i} className="ticker__item">{item}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="about-content fade-in">
        <div className="about-content__text">
          <h3 className="h3" style={{ textAlign: "left" }}>Projektanci. Budowniczowie. Wieczni uczniowie.</h3>

          <div className="about-content__section">
            <h5 className="h-extra">Nasza historia</h5>
            <p className="body-md" style={{ color: "var(--color-text-dark-55)" }}>
              Założone z pasji do designu i zaangażowania w innowacje, nasze studio wyrosło z małego zespołu entuzjastów w wiodące studio projektowe. Przez lata zrealizowaliśmy setki projektów dla klientów z różnych branż, zawsze stawiając jakość i innowację na pierwszym miejscu.
            </p>
          </div>

          <div className="about-content__section">
            <h5 className="h-extra">O nas</h5>
            <p className="body-md" style={{ color: "var(--color-text-dark-55)" }}>
              W Studio wierzymy w siłę designu napędzającego sukces. Nasz zespół to zróżnicowana grupa kreatywnych i strategów, oddanych przekształcaniu Twoich pomysłów w wyjątkowe doświadczenia cyfrowe, które naprawdę rezonują z użytkownikami.
            </p>
          </div>

          <Link href="/contact" className="btn btn--large btn--dark">Rozpocznij projekt</Link>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://framerusercontent.com/images/D5tJGueIgLXf7LXArw0xvs8PlY.jpg" alt="Nasz zespół" className="about-content__photo" />
      </section>

      {/* Bento Grid */}
      <section className="section section--cream fade-in">
        <div className="container">
          <div className="section__header">
            <Tag>Cechy</Tag>
            <h3 className="h3">Co nas wyróżnia?</h3>
            <p className="body-lg">Każdy szczegół się liczy. Oto co sprawia, że jesteśmy wyjątkowi.</p>
          </div>
          <div className="bento-grid">
            {bentoCards.map((card) => (
              <BentoCard key={card.title} {...card} />
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <Link href="/contact" className="btn btn--medium btn--dark">Umów rozmowę</Link>
          </div>
        </div>
      </section>
    </>
  );
}
