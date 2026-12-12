import type { Metadata } from "next";
import HomePageClient from "@/components/home/HomePageClient";
import { buildLocalizedMetadata } from "@/lib/localizedMetadata";

export const metadata: Metadata = buildLocalizedMetadata({
  path: "/",
  locale: "pt",
  title: "EducacionIT Automação com Claude",
  description:
    "Repo vivo da aula de Automação com Claude da EducacionIT. Exemplos, agentes, skills e projetos construídos em aula e por alunos.",
  openGraphTitle: "EducacionIT Automação com Claude",
  openGraphDescription:
    "Cada aula soma algo novo: exemplos, features feitas por alunos e ferramentas construídas com Claude.",
});

export default function PortugueseHomePage() {
  return <HomePageClient />;
}
