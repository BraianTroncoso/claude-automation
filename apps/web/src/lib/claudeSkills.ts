import fs from 'fs';
import path from 'path';

/**
 * Loader for the Claude Skills gallery (content/claude-skills.json), a flat
 * catalog generated from public skill repositories — see the README next to
 * the JSON file for how entries are curated and refreshed.
 */

const DATA_PATH = path.join(process.cwd(), 'src', 'content', 'claudeSkills.json');

/** Fixed display order for categories; anything not listed falls back to source order. */
export const CATEGORY_ORDER = [
  'Oficiales de Anthropic',
  'Desarrollo',
  'Escritura',
  'Productividad',
  'Negocios y marketing',
  'Datos',
  'Investigación',
  'Documentos y oficina',
  'Seguridad',
] as const;

export interface ClaudeSkill {
  slug: string;
  title: string;
  description: string;
  category: string;
  type: 'copy-paste' | 'download';
  sourceUrl: string;
  sourceLabel: string;
  license: string | null;
  copyText: string | null;
  downloadPath: string | null;
}

function fail(message: string): never {
  throw new Error(`[claude-skills] ${message}`);
}

function validate(raw: unknown): ClaudeSkill[] {
  if (!Array.isArray(raw)) fail('el catálogo debe ser un array');
  return raw.map((entry, index) => {
    if (typeof entry !== 'object' || entry === null) fail(`entrada #${index} no es un objeto`);
    const skill = entry as Record<string, unknown>;
    for (const key of ['slug', 'title', 'description', 'category', 'type', 'sourceUrl', 'sourceLabel']) {
      if (typeof skill[key] !== 'string' || !(skill[key] as string).trim()) {
        fail(`entrada #${index} (${skill.slug ?? '?'}) no tiene "${key}"`);
      }
    }
    if (skill.type !== 'copy-paste' && skill.type !== 'download') {
      fail(`entrada #${index} (${skill.slug}) tiene type inválido: ${skill.type}`);
    }
    if (skill.type === 'copy-paste' && typeof skill.copyText !== 'string') {
      fail(`entrada #${index} (${skill.slug}) es copy-paste pero no tiene copyText`);
    }
    // downloadPath puede faltar en "download" cuando la licencia de origen no permite redistribuir el
    // archivo: la card cae a un link directo al repo (sourceUrl) en vez de un zip propio.
    return {
      slug: skill.slug as string,
      title: skill.title as string,
      description: skill.description as string,
      category: skill.category as string,
      type: skill.type as 'copy-paste' | 'download',
      sourceUrl: skill.sourceUrl as string,
      sourceLabel: skill.sourceLabel as string,
      license: typeof skill.license === 'string' ? skill.license : null,
      copyText: typeof skill.copyText === 'string' ? skill.copyText : null,
      downloadPath: typeof skill.downloadPath === 'string' ? skill.downloadPath : null,
    };
  });
}

let cache: ClaudeSkill[] | null = null;

export function getAllSkills(): ClaudeSkill[] {
  if (cache) return cache;
  const raw = JSON.parse(fs.readFileSync(DATA_PATH, 'utf-8'));
  cache = validate(raw);
  return cache;
}

export function getCategories(skills: ClaudeSkill[]): string[] {
  const present = new Set(skills.map((skill) => skill.category));
  const ordered = CATEGORY_ORDER.filter((category) => present.has(category));
  const extra = Array.from(present).filter((category) => !CATEGORY_ORDER.includes(category as (typeof CATEGORY_ORDER)[number]));
  return [...ordered, ...extra];
}
