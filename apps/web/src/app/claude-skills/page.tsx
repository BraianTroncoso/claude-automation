import type { Metadata } from 'next';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import ScrollTracker from '@/components/shared/ScrollTracker';
import ClaudeSkillsClient from '@/components/claude-skills/ClaudeSkillsClient';
import { buildLocalizedMetadata } from '@/lib/localizedMetadata';
import { getAllSkills, getCategories } from '@/lib/claudeSkills';

export const metadata: Metadata = buildLocalizedMetadata({
  path: '/claude-skills/',
  locale: 'es',
  title: 'Skills de Claude para copiar y usar | Automatización con Claude',
  description:
    'Catálogo curado de skills de Claude listas para copiar o descargar: escritura, desarrollo, marketing, seguridad y más, con la fuente original de cada una.',
});

export default function ClaudeSkillsPage() {
  const skills = getAllSkills();
  const categories = getCategories(skills);

  return (
    <main id="main-content" className="min-h-screen signal-editorial-page">
      <ScrollTracker site_section="claude-skills" />
      <Navbar />
      <ClaudeSkillsClient skills={skills} categories={categories} />
      <Footer />
    </main>
  );
}
