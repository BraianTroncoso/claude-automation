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
    es: 'Full Stack AI Engineer con más de 5 años de experiencia y más de 30 proyectos en distintas empresas, experto en llevar agentes de IA a producción y enseñar la mejor forma de desarrollar con ellas.',
    en: 'Full Stack AI Engineer with 5+ years of experience and 30+ projects across different companies, an expert in taking AI agents to production and teaching the best way to build with them.',
    pt: 'Full Stack AI Engineer com mais de 5 anos de experiência e mais de 30 projetos em empresas diferentes, especialista em levar agentes de IA para produção e ensinar a melhor forma de desenvolver com elas.',
  }[lang];

  const personalLine = {
    es: 'Vivo yendo y viniendo entre Argentina y Brasil, remoto desde hace varios años, practicando inglés y portugués en el camino.',
    en: 'I split my time between Argentina and Brazil, remote for several years now, picking up English and Portuguese along the way.',
    pt: 'Vivo indo e vindo entre a Argentina e o Brasil, remoto há vários anos, praticando inglês e português pelo caminho.',
  }[lang];

  const principles = {
    es: [
      ['01', 'Agentes en producción', 'En Smartway construí el harness agéntico que uso para delegar en subagentes por capa (backend, QA, release), con memoria en 3 niveles y aprobación humana en todo lo que tiene efecto.'],
      ['02', 'Herramientas propias', 'MyJarbis le da memoria persistente a Claude Code. Con esa misma base armé Jarbis, TakeClass y otros proyectos open source en github.com/BraianTroncoso.'],
      ['03', 'Full-stack real', 'Más de 30 proyectos para distintos clientes en distintas empresas, con stacks heterogéneos (NestJS, Next.js, Laravel, Go), QA y CI/CD en cada entrega.'],
    ],
    en: [
      ['01', 'Agents in production', 'At Smartway I built the agentic harness I use to delegate to subagents by layer (backend, QA, release), with 3-tier memory and human approval on everything with an effect.'],
      ['02', 'Tools I build myself', 'MyJarbis gives Claude Code persistent memory. On that same base I built Jarbis, TakeClass and other open source projects at github.com/BraianTroncoso.'],
      ['03', 'Real full-stack', '30+ projects for different clients across different companies, with heterogeneous stacks (NestJS, Next.js, Laravel, Go), QA and CI/CD on every delivery.'],
    ],
    pt: [
      ['01', 'Agentes em produção', 'Na Smartway construí o harness agêntico que uso para delegar a subagentes por camada (backend, QA, release), com memória em 3 níveis e aprovação humana em tudo que tem efeito.'],
      ['02', 'Ferramentas próprias', 'O MyJarbis dá memória persistente ao Claude Code. Com essa mesma base criei o Jarbis, o TakeClass e outros projetos open source em github.com/BraianTroncoso.'],
      ['03', 'Full-stack de verdade', 'Mais de 30 projetos para diferentes clientes em diferentes empresas, com stacks heterogêneos (NestJS, Next.js, Laravel, Go), QA e CI/CD em cada entrega.'],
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
        <div className="signal-about-mascot-ledge">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={MASCOT_SRC}
            alt=""
            aria-hidden="true"
            className="signal-about-mascot"
            width={88}
            height={101}
          />
        </div>
      </motion.div>
    </section>
  );
}
