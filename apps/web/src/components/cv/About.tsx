'use client';

import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function About() {
  const { lang } = useLanguage();
  const profileSummary = {
    es: 'Forward Deployed Engineer y Full Stack Developer con más de 5 años construyendo productos web end-to-end, hoy enfocado en sistemas de IA agéntica: orquestación multi-agente, servidores MCP propios, context engineering y evals. Construyó agentes con Claude en producción para reducir costos reales de operación. Instructor de Automatización con Claude y Claude Code en EducacionIT.',
    en: 'Forward Deployed Engineer & Full Stack Developer with 5+ years building web products end-to-end, now focused on agentic AI systems: multi-agent orchestration, custom MCP servers, context engineering and evals. Built AI agents with Claude in production to cut real operating costs. Claude & Claude Code Automation Instructor at EducacionIT.',
    pt: 'Forward Deployed Engineer e Full Stack Developer com mais de 5 anos construindo produtos web de ponta a ponta, hoje focado em sistemas de IA agêntica: orquestração multi-agente, servidores MCP próprios, context engineering e evals. Construiu agentes com Claude em produção para reduzir custos reais de operação. Instrutor de Automação com Claude e Claude Code na EducacionIT.',
  }[lang];

  const personalLine = {
    es: 'Vive yendo y viniendo entre Argentina y Brasil, 100% remoto desde 2021. Entre clase y clase, practica inglés y portugués, y labura desde donde el momento lo permita.',
    en: 'Splits time between Argentina and Brazil, fully remote since 2021. Between classes, practices English and Portuguese, and works from wherever the moment allows.',
    pt: 'Vive entre a Argentina e o Brasil, 100% remoto desde 2021. Entre uma aula e outra, pratica inglês e português, e trabalha de onde o momento permitir.',
  }[lang];

  const principles = {
    es: [
      ['01', 'Ingeniería agéntica', 'Orquestación multi-agente, servidores MCP, tool calling, RAG, evals y human-in-the-loop.'],
      ['02', 'Full-stack end-to-end', 'Desde el modelado de datos y la arquitectura de APIs hasta frontends en Vue/React y despliegues con Docker.'],
      ['03', 'Calidad como hábito', 'TDD, tests automatizados, code reviews y CI/CD en cada entrega.'],
    ],
    en: [
      ['01', 'Agentic engineering', 'Multi-agent orchestration, MCP servers, tool calling, RAG, evals and human-in-the-loop.'],
      ['02', 'Full-stack ownership', 'From data modeling and API architecture to Vue/React frontends and Dockerized deployments.'],
      ['03', 'Quality as a habit', 'TDD, test automation, code reviews and CI/CD on every delivery.'],
    ],
    pt: [
      ['01', 'Engenharia agêntica', 'Orquestração multi-agente, servidores MCP, tool calling, RAG, evals e human-in-the-loop.'],
      ['02', 'Full-stack de ponta a ponta', 'Da modelagem de dados e arquitetura de APIs a frontends em Vue/React e deploys com Docker.'],
      ['03', 'Qualidade como hábito', 'TDD, testes automatizados, code reviews e CI/CD em cada entrega.'],
    ],
  }[lang];

  const heading = {
    es: { eyebrow: 'Perfil', title: 'Liderazgo técnico con mirada de producto.' },
    en: { eyebrow: 'Profile', title: 'Technical leadership with a product mindset.' },
    pt: { eyebrow: 'Perfil', title: 'Liderança técnica com visão de produto.' },
  }[lang];

  return (
    <section id="about" data-section="about" className="signal-portfolio-chapter signal-about-v2">
      <motion.div initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }}>
        <div className="signal-chapter-heading">
          <span className="signal-eyebrow">01 / {heading.eyebrow}</span>
          <h2>{heading.title}</h2>
          <ArrowDownRight size={28} aria-hidden="true" />
        </div>

        <div className="signal-about-v2__grid">
          <div className="signal-about-v2__statement">
            <p>{profileSummary}</p>
            <p>{personalLine}</p>
          </div>
          <div className="signal-principles">
            {principles.map(([number, title, body]) => (
              <article key={number}>
                <span>{number}</span><div><h3>{title}</h3><p>{body}</p></div>
              </article>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
