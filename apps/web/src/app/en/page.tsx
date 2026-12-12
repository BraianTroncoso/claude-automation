import type { Metadata } from "next";
import HomePageClient from "@/components/home/HomePageClient";
import { buildLocalizedMetadata } from "@/lib/localizedMetadata";

export const metadata: Metadata = buildLocalizedMetadata({
  path: "/",
  locale: "en",
  title: "EducacionIT Automation with Claude",
  description:
    "Living repo for EducacionIT's Automation with Claude class. Examples, agents, skills and projects built in class and by students.",
  openGraphTitle: "EducacionIT Automation with Claude",
  openGraphDescription:
    "Every class adds something new: examples, student-built features and tools made with Claude.",
});

export default function EnglishHomePage() {
  return <HomePageClient />;
}
