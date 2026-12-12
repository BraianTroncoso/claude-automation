'use client';

import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

/**
 * next/image doesn't prefix a manual `/public`-rooted src with basePath
 * when `images.unoptimized` is set (required for static export) — see
 * apps/web/next.config.js. Same pattern as AIAssistant.tsx.
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const MASCOT_SRC = `${BASE_PATH}/images/mascota/dmetercito.svg`;

export default function About() {
  const { lang } = useLanguage();
  const profileSummary = {
    es: 'Full Stack AI Engineer en Smartway, donde construí mi propio harness agéntico: orquestación multi-agente, memoria en capas y aprobación humana en cada acción con efecto, reutilizado en ~25 proyectos de clientes. Más de 5 años construyendo productos web end-to-end. Instructor de Automatización con Claude y Claude Code en EducacionIT.',
    en: 'Full Stack AI Engineer at Smartway, where I built my own agentic harness: multi-agent orchestration, layered memory and human approval on every action with effect, reused across ~25 client projects. 5+ years building web products end-to-end. Claude & Claude Code Automation Instructor at EducacionIT.',
    pt: 'Full Stack AI Engineer na Smartway, onde construí meu próprio harness agêntico: orquestração multi-agente, memória em camadas e aprovação humana em cada ação com efeito, reutilizado em ~25 projetos de clientes. Mais de 5 anos construindo produtos web de ponta a ponta. Instrutor de Automação com Claude e Claude Code na EducacionIT.',
  }[lang];

  const personalLine = {
    es: 'Vive yendo y viniendo entre Argentina y Brasil, 100% remoto desde 2021. Entre clase y clase, practica inglés y portugués, y labura desde donde el momento lo permita.',
    en: 'Splits time between Argentina and Brazil, fully remote since 2021. Between classes, practices English and Portuguese, and works from wherever the moment allows.',
    pt: 'Vive entre a Argentina e o Brasil, 100% remoto desde 2021. Entre uma aula e outra, pratica inglês e português, e trabalha de onde o momento permitir.',
  }[lang];

  const principles = {
    es: [
      ['01', 'Agentes en producción', 'En Smartway construí el harness agéntico que uso para delegar en subagentes por capa (backend, QA, release), con memoria en 3 niveles y aprobación humana en todo lo que tiene efecto.'],
      ['02', 'Herramientas propias', 'MyJarbis le da memoria persistente a Claude Code. Con esa misma base armé Jarbis, TakeClass y otros proyectos open source en github.com/BraianTroncoso.'],
      ['03', 'Full-stack real', 'De los 25 proyectos de clientes en Smartway a stacks heterogéneos (NestJS, Next.js, Laravel, Go), con QA y CI/CD en cada entrega.'],
    ],
    en: [
      ['01', 'Agents in production', 'At Smartway I built the agentic harness I use to delegate to subagents by layer (backend, QA, release), with 3-tier memory and human approval on everything with an effect.'],
      ['02', 'Tools I build myself', 'MyJarbis gives Claude Code persistent memory. On that same base I built Jarbis, TakeClass and other open source projects at github.com/BraianTroncoso.'],
      ['03', 'Real full-stack', 'From 25 client projects at Smartway to heterogeneous stacks (NestJS, Next.js, Laravel, Go), with QA and CI/CD on every delivery.'],
    ],
    pt: [
      ['01', 'Agentes em produção', 'Na Smartway construí o harness agêntico que uso para delegar a subagentes por camada (backend, QA, release), com memória em 3 níveis e aprovação humana em tudo que tem efeito.'],
      ['02', 'Ferramentas próprias', 'O MyJarbis dá memória persistente ao Claude Code. Com essa mesma base criei o Jarbis, o TakeClass e outros projetos open source em github.com/BraianTroncoso.'],
      ['03', 'Full-stack de verdade', 'Dos 25 projetos de clientes na Smartway a stacks heterogêneos (NestJS, Next.js, Laravel, Go), com QA e CI/CD em cada entrega.'],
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
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={MASCOT_SRC}
              alt=""
              aria-hidden="true"
              className="signal-about-mascot"
              width={120}
              height={138}
            />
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
