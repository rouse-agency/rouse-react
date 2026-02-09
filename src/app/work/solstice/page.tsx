import type { Metadata } from "next";
import BlurGradient from "@/components/layout/BlurGradient";
import CaseStudyTemplate from "@/components/sections/CaseStudyTemplate";
import { projects } from "@/data/projects";

const project = projects.find((p) => p.slug === "solstice")!;

export const metadata: Metadata = {
  title: project.title,
};

export default function SolsticePage() {
  return (
    <>
      <BlurGradient />
      <CaseStudyTemplate project={project} />
    </>
  );
}
