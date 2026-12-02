import type { Metadata } from "next";
import Work from "@/components/Work";

export const metadata: Metadata = {
  title: "Proyectos — Anvie Studio",
  description:
    "Una selección de proyectos de identidad, diseño de marca y experimentación digital desarrollados por Anvie Studio.",
};

export default function ProjectsPage() {
  return (
    <main className="projects-page">
      <Work />
    </main>
  );
}
