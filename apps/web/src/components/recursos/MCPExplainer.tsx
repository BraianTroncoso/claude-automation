'use client';

import { useState } from 'react';
import { ArrowRight, Check, Copy, Plug, Sparkles, Wrench, Eye, FileText, ExternalLink } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const BUILD_PROMPT = `Quiero que me ayudes a crear mi primer servidor MCP, bien simple, para aprender cómo funciona el protocolo (no necesito que sea complejo ni para producción).

Seguí estos pasos conmigo:
1. Preguntame qué herramienta quiero "enchufar" a la IA (por ejemplo: leer archivos de una carpeta, consultar una lista de precios, o una API simple que ya use).
2. Con esa respuesta, armá un servidor MCP mínimo (en TypeScript o Python, el que yo prefiera) usando el SDK oficial de Model Context Protocol, que exponga:
   - Una Tool (una acción) o un Resource (una consulta) — explicame cuál de las dos corresponde a mi caso y por qué.
3. Explicame cada archivo que crees en una frase simple, sin asumir que sé programar.
4. Dame los pasos exactos para conectarlo y probarlo en Claude Code o Claude Desktop, en mi máquina.
5. Al final, resumime qué aprendí: qué es el Host, qué es el Server, y qué hace mi Tool/Resource.

Explicame todo en criollo, como si no supiera nada de protocolos. Priorizá que entienda el para qué, no el cómo técnico de MCP por dentro.`;

export default function MCPExplainer() {
  const { lang } = useLanguage();
  const es = lang === 'es';
  const [copied, setCopied] = useState(false);

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(BUILD_PROMPT);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* el navegador puede bloquear el portapapeles: el texto sigue visible para seleccionar a mano */
    }
  }

  return (
    <div className="signal-mcp">
      <div className="signal-mcp__banner">
        <Plug size={18} aria-hidden="true" />
        <p>
          {es
            ? 'MCP es el enchufe universal entre una IA y las herramientas que ya usás.'
            : 'MCP is the universal plug between an AI and the tools you already use.'}
        </p>
      </div>

      <div className="signal-mcp__diagram" role="img" aria-label={es ? 'Diagrama: la IA se conecta a una herramienta a través de un enchufe MCP' : 'Diagram: the AI connects to a tool through an MCP plug'}>
        <div className="signal-mcp__box signal-mcp__box--host">
          <Sparkles size={20} aria-hidden="true" />
          <strong>Host</strong>
          <span>{es ? 'La app que usás: Claude, Claude Code' : 'The app you use: Claude, Claude Code'}</span>
        </div>
        <div className="signal-mcp__link">
          <ArrowRight size={22} aria-hidden="true" />
          <small>{es ? 'Client (invisible, no lo tocás nunca)' : 'Client (invisible, you never touch it)'}</small>
          <ArrowRight size={22} aria-hidden="true" />
        </div>
        <div className="signal-mcp__box signal-mcp__box--server">
          <Plug size={20} aria-hidden="true" />
          <strong>Server</strong>
          <span>{es ? 'El enchufe del lado de la herramienta' : "The plug on the tool's side"}</span>
        </div>
      </div>

      <div className="signal-mcp__grid">
        <div className="signal-mcp__card signal-mcp__card--tool">
          <Wrench size={18} aria-hidden="true" />
          <h3>Tool</h3>
          <p>{es ? 'Algo que la IA hace por vos. Deja huella: envía, escribe, borra, crea.' : 'Something the AI does for you. It leaves a trace: sends, writes, deletes, creates.'}</p>
          <span>{es ? 'Ej: enviar un mensaje' : 'E.g.: send a message'}</span>
        </div>
        <div className="signal-mcp__card signal-mcp__card--resource">
          <Eye size={18} aria-hidden="true" />
          <h3>Resource</h3>
          <p>{es ? 'Algo que la IA solo consulta. Nunca cambia nada.' : 'Something the AI only looks at. It never changes anything.'}</p>
          <span>{es ? 'Ej: leer un documento' : 'E.g.: read a document'}</span>
        </div>
        <div className="signal-mcp__card signal-mcp__card--prompt">
          <FileText size={18} aria-hidden="true" />
          <h3>Prompt</h3>
          <p>{es ? 'Una plantilla lista para usar, que vos disparás.' : 'A ready-made template that you trigger.'}</p>
          <span>{es ? 'Ej: "Resumime esto en 3 líneas"' : 'E.g.: "Summarize this in 3 lines"'}</span>
        </div>
      </div>

      <div className="signal-mcp__build">
        <div>
          <span className="signal-eyebrow">{es ? 'Para armar el tuyo' : 'To build your own'}</span>
          <h3>{es ? 'Pedíselo a la IA, con este prompt' : 'Ask the AI, with this prompt'}</h3>
          <p>{es ? 'Copialo y pegaselo a Claude Code (o Claude) para que te guíe paso a paso.' : 'Copy it and paste it to Claude Code (or Claude) so it walks you through it.'}</p>
        </div>
        <button type="button" className="signal-mcp__copy" onClick={copyPrompt} data-analytics="mcp_copy_build_prompt">
          {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          <span>{copied ? (es ? 'Copiado' : 'Copied') : (es ? 'Copiar prompt' : 'Copy prompt')}</span>
        </button>
      </div>

      <div className="signal-mcp__examples">
        <article className="signal-mcp__example">
          <span className="signal-mcp__example-tag">{es ? 'Ejemplo real · propio' : 'Real example · own'}</span>
          <h3>MyJarbis</h3>
          <p>
            {es
              ? 'El cuaderno que el asistente nunca tuvo: un MCP que le da memoria persistente a Claude Code entre sesiones, para que no te vuelvas a re-explicar el proyecto cada mañana.'
              : "The notebook the assistant never had: an MCP that gives Claude Code persistent memory across sessions, so you don't re-explain the project every morning."}
          </p>
          <a href="https://github.com/BraianTroncoso/myjarbis" target="_blank" rel="noopener noreferrer">
            {es ? 'Ver el repo' : 'View the repo'}
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </article>
        <article className="signal-mcp__example">
          <span className="signal-mcp__example-tag">{es ? 'Ejemplo básico · ya lo tenés' : 'Basic example · you already have it'}</span>
          <h3>{es ? 'Tus conectores de Claude' : 'Your Claude connectors'}</h3>
          <p>
            {es
              ? 'Cada conector activo en Claude (Google Drive, Gmail, etc.) ya es un enchufe MCP conectado. No instalaste nada técnico: alguien ya lo construyó, y Claude sabe hablarle.'
              : 'Every active connector in Claude (Google Drive, Gmail, etc.) is already a connected MCP plug. You installed nothing technical: someone already built it, and Claude knows how to talk to it.'}
          </p>
          <span className="signal-mcp__example-hint">{es ? 'Buscalo en Configuración → Conectores' : 'Find it in Settings → Connectors'}</span>
        </article>
      </div>
    </div>
  );
}
