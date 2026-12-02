import type { Metadata } from "next";
import { ResumeSwitcher } from "@/components/ResumeSwitcher";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "View and download Vincent Pronel's three resumes for software engineering, AI and ML, and data roles.",
  alternates: { canonical: "/resume" },
  openGraph: {
    title: "Resume · Vincent Pronel",
    description:
      "View and download three resume versions for software engineering, AI and ML, and data roles.",
    images: ["/opengraph-image"],
  },
};

export default function ResumePage() {
  return (
    <div data-resume-page className="container-site pt-36 pb-8 sm:pt-44">
      <ResumeSwitcher />
    </div>
  );
}
