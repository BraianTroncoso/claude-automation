'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react';

// next/image isn't involved here, but a manual `/public`-rooted href needs
// the same basePath prefix next/image would otherwise add automatically.
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export default function SkillCardAction({
  type,
  copyText,
  downloadPath,
  sourceUrl,
}: {
  type: 'copy-paste' | 'download';
  copyText: string | null;
  downloadPath: string | null;
  sourceUrl: string;
}) {
  const [copied, setCopied] = useState(false);

  if (type === 'download' && downloadPath) {
    return (
      <a className="signal-skill-card__action" href={`${BASE_PATH}${downloadPath}`} download data-analytics="skill_download">
        <Download size={16} aria-hidden="true" />
        <span>Descargar</span>
      </a>
    );
  }

  // La licencia de origen no permite que alojemos una copia: mandamos directo al repo.
  if (type === 'download' && !downloadPath) {
    return (
      <a className="signal-skill-card__action" href={sourceUrl} target="_blank" rel="noopener noreferrer" data-analytics="skill_view_source">
        <ArrowUpRight size={16} aria-hidden="true" />
        <span>Ver repositorio</span>
      </a>
    );
  }

  async function copy() {
    if (!copyText) return;
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* el navegador puede bloquear el portapapeles: no hay fallback visual, el texto sigue disponible en el repo fuente */
    }
  }

  return (
    <button type="button" className="signal-skill-card__action" onClick={copy} data-analytics="skill_copy">
      {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      <span>{copied ? 'Copiado' : 'Copiar'}</span>
    </button>
  );
}
