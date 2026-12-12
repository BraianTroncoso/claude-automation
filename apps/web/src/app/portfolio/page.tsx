import type { Metadata } from 'next';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import ScrollTracker from '@/components/shared/ScrollTracker';
import Hero from '@/components/cv/Hero';
import About from '@/components/cv/About';
import FilteredPortfolioSections from '@/components/cv/FilteredPortfolioSections';
import Dmeter from '@/components/cv/Dmeter';
import Contact from '@/components/cv/Contact';
import Terminal from '@/components/cv/Terminal';
import JsonLd from '@/components/shared/JsonLd';
import { SITE_URL } from '@/lib/site';

const PAGE_URL = `${SITE_URL}/portfolio/`;

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Braian Troncoso",
  jobTitle: "Forward Deployed Engineer & Full Stack Developer",
  description:
    "Forward Deployed Engineer y Full Stack Developer enfocado en sistemas de IA agéntica. Instructor de Automatización con Claude en EducacionIT.",
  url: PAGE_URL,
  image: `${SITE_URL}/images/colaboradores/braian-troncoso.webp`,
  email: "troncosobraianaxel@gmail.com",
  sameAs: [
    "https://www.linkedin.com/in/braian-troncoso/",
    "https://github.com/BraianTroncoso",
    "https://dmeter.com.ar/",
  ],
  knowsAbout: [
    "Agentic AI",
    "Claude Code",
    "Model Context Protocol",
    "Multi-agent orchestration",
    "Python",
    "TypeScript",
    "Context Engineering",
    "RAG",
  ],
  worksFor: {
    "@type": "Organization",
    name: "EducacionIT",
    url: "https://www.educacionit.com",
  },
  homeLocation: [
    { "@type": "Place", name: "Argentina" },
    { "@type": "Place", name: "Brasil" },
  ],
};

export const metadata: Metadata = {
  title: { absolute: 'Sobre mí | Braian Troncoso — EducacionIT Automatización con Claude' },
  description:
    'Perfil de Braian Troncoso, instructor de Automatización con Claude en EducacionIT. Forward Deployed Engineer enfocado en agentes de IA, MCP y full-stack.',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Sobre mí | Braian Troncoso',
    description:
      'Forward Deployed Engineer enfocado en agentes de IA, MCP y full-stack. Instructor de Automatización con Claude en EducacionIT.',
    url: PAGE_URL,
  },
};

export default function PortfolioPage() {
  return (
    <main id="main-content" className="min-h-screen relative signal-portfolio-page">
      <JsonLd data={personSchema} />
      <ScrollTracker />
      <Navbar />
      <Hero />
      <Terminal />
      <About />
      <FilteredPortfolioSections />
      <Dmeter />
      <Contact />
      <Footer />
    </main>
  );
}
