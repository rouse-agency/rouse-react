import type { Metadata } from "next";
import BlurGradient from "@/components/layout/BlurGradient";
import WorkCard from "@/components/cards/WorkCard";
import { workPageProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Nasze prace mówią same za siebie — zanurz się w projektach, które nas definiują.",
};

export default function WorkPage() {
  return (
    <>
      <BlurGradient />

      <section className="work-hero">
        <h3 className="h3 work-hero__title">
          Nasze prace mówią same za siebie — zanurz się w projektach, które nas definiują
        </h3>
        <p className="body-lg work-hero__subtitle">
          Przejrzyj nasze starannie wyselekcjonowane portfolio, prezentujące różnorodność i doskonałość naszych prac projektowych i deweloperskich.
        </p>
      </section>

      <section className="work-grid">
        <div className="work-grid__inner">
          {workPageProjects.map((project) => (
            <WorkCard key={project.slug} {...project} />
          ))}
        </div>
      </section>
    </>
  );
}
