'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Search } from 'lucide-react';
import StudioPageIntro from '@/components/shared/StudioPageIntro';
import SkillCardAction from './SkillCardAction';
import type { ClaudeSkill } from '@/lib/claudeSkills';

export default function ClaudeSkillsClient({ skills, categories }: { skills: ClaudeSkill[]; categories: string[] }) {
  const [category, setCategory] = useState<string | 'all'>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return skills.filter((skill) => {
      const matchesCategory = category === 'all' || skill.category === category;
      const searchable = `${skill.title} ${skill.description} ${skill.category}`.toLowerCase();
      return matchesCategory && (!normalized || searchable.includes(normalized));
    });
  }, [skills, category, query]);

  return (
    <>
      <StudioPageIntro
        eyebrow="EducacionIT / Automatización con Claude"
        title={
          <>
            Skills de Claude<br /><em>listas para copiar y usar</em>
          </>
        }
        description={
          <>
            Una skill le enseña a Claude a hacer algo puntual mejor: escribir sin sonar “a IA”, armar una planilla,
            revisar código, chequear seguridad. Elegí una, copiá el texto o descargá el archivo, y pegáselo a Claude
            en tu próxima conversación. Si no sabés bien qué es una skill, {' '}
            <Link className="mga-text-link" href="/experto-ia/agent-skills/">primero leé esta explicación simple</Link>.
          </>
        }
        aside={
          <div className="mga-page-count">
            <strong>{skills.length}</strong>
            <span>skills curadas de repositorios públicos</span>
            <a className="mga-text-link" href="#skills">Ver todas<ArrowDown size={16} /></a>
          </div>
        }
      />

      <section id="skills" className="signal-editorial-index">
        <div className="signal-editorial-index__top">
          <div><span className="signal-eyebrow">Catálogo</span><h2>Skills</h2></div>
          <label className="signal-blog-search">
            <Search size={18} />
            <span className="sr-only">Buscar skills</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar: escritura, SEO, seguridad…" />
          </label>
        </div>

        <div className="signal-blog-filters" role="group" aria-label="Filtrar por categoría">
          <button className={category === 'all' ? 'is-active' : ''} aria-pressed={category === 'all'} onClick={() => setCategory('all')}>
            Todas <span>{skills.length}</span>
          </button>
          {categories.map((key) => (
            <button key={key} className={category === key ? 'is-active' : ''} aria-pressed={category === key} onClick={() => setCategory(key)}>
              {key} <span>{skills.filter((skill) => skill.category === key).length}</span>
            </button>
          ))}
        </div>

        <div className="signal-post-grid signal-skill-grid">
          {filtered.map((skill) => (
            <article key={skill.slug} className="signal-post-card signal-skill-card">
              <div className="signal-post-card__meta">
                <span>{skill.category}</span>
                <span>{skill.type === 'copy-paste' ? 'Copiar y pegar' : 'Con archivos'}</span>
              </div>
              <h3>{skill.title}</h3>
              <p>{skill.description}</p>
              <div className="signal-skill-card__footer">
                <a className="signal-skill-card__source" href={skill.sourceUrl} target="_blank" rel="noopener noreferrer">
                  Fuente: {skill.sourceLabel}
                  {skill.license ? ` · ${skill.license}` : ''}
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
                <SkillCardAction type={skill.type} copyText={skill.copyText} downloadPath={skill.downloadPath} sourceUrl={skill.sourceUrl} />
              </div>
            </article>
          ))}
        </div>

        {!filtered.length && <p className="signal-empty-state">No encontramos skills con ese criterio.</p>}
      </section>
    </>
  );
}
