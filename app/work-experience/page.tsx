import type { Metadata } from "next";
import { WorkExperience } from "@/components/work-experience/WorkExperience";

export const metadata: Metadata = {
  title: "Production work, end to end",
  description: "A scroll-through showcase of six websites designed and built by Vincent Pronel.",
  alternates: { canonical: "/work-experience" },
};

export default function WorkExperiencePage() {
  return <WorkExperience />;
}
