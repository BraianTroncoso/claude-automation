'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Link2,
  Shuffle,
  Columns3,
  Network,
  RefreshCw,
  Play,
  Check,
  Copy,
  ExternalLink,
  Github,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

// Hardcodeado a propósito: esto es una demo visual de los 5 patrones que describió
// Anthropic, no un agente real corriendo. Nadie gasta tokens al tocar los botones.

type PatternId = 'chaining' | 'routing' | 'parallel' | 'orchestrator' | 'evaluator';

interface Node {
  label: string;
  tone?: 'chosen' | 'dim';
}

interface PatternDef {
  id: PatternId;
  icon: typeof Link2;
  title: string;
  blurb: string;
  ticks: Node[][];
  note?: string;
}

const RUN_PROMPT = `Armá la publicación del nuevo turno de Torno inicial con el equipo de subagentes:
1. El investigador lee la carpeta material/ y arma la ficha.
2. El redactor escribe la publicación con esa ficha.
3. El editor la controla.
Si el editor dice PARA CORREGIR, pasale las observaciones al redactor y volvé a controlar, dos veces como máximo.
Al final mostrame el texto y contame qué hizo cada uno.`;

const PATTERNS_ES: PatternDef[] = [
  {
    id: 'chaining',
    icon: Link2,
    title: 'Prompt chaining',
    blurb: 'La salida de un paso es la entrada del siguiente. Simple y predecible.',
    ticks: [
      [{ label: 'Entrada' }],
      [{ label: 'Paso 1: generar' }],
      [{ label: '¿Pasa el filtro?' }],
      [{ label: 'Paso 2: mejorar' }],
      [{ label: 'Salida' }],
    ],
    note: 'Ej: escribir un texto, después traducirlo, después chequear el tono.',
  },
  {
    id: 'routing',
    icon: Shuffle,
    title: 'Routing',
    blurb: 'Un clasificador decide qué camino especializado atiende el pedido.',
    ticks: [
      [{ label: 'Entrada' }],
      [{ label: 'Router: clasifica' }],
      [
        { label: 'Consulta simple', tone: 'dim' },
        { label: 'Reclamo', tone: 'chosen' },
        { label: 'Venta', tone: 'dim' },
      ],
      [{ label: 'Especialista responde' }],
    ],
    note: 'Ej: un ticket de soporte se manda al especialista correcto según el tema.',
  },
  {
    id: 'parallel',
    icon: Columns3,
    title: 'Parallelization',
    blurb: 'La misma tarea se divide (o se repite) en simultáneo, y después se junta.',
    ticks: [
      [{ label: 'Entrada' }],
      [{ label: 'Tarea A' }, { label: 'Tarea B' }, { label: 'Tarea C' }],
      [{ label: 'Agregador junta todo' }],
      [{ label: 'Salida' }],
    ],
    note: 'Ej: revisar seguridad, estilo y performance de un PR al mismo tiempo.',
  },
  {
    id: 'orchestrator',
    icon: Network,
    title: 'Orchestrator-workers',
    blurb: 'Un orquestador reparte el trabajo en vivo y arma el resultado final.',
    ticks: [
      [{ label: 'Entrada' }],
      [{ label: 'Orquestador decide cuántos workers hacen falta' }],
      [{ label: 'Worker 1' }, { label: 'Worker 2' }, { label: 'Worker 3' }],
      [{ label: 'Orquestador sintetiza' }],
      [{ label: 'Salida' }],
    ],
    note: 'Ej: investigar un tema abierto, donde no se sabe de antemano cuántas sub-búsquedas hacen falta.',
  },
  {
    id: 'evaluator',
    icon: RefreshCw,
    title: 'Evaluator-optimizer',
    blurb: 'Uno genera, otro evalúa. Si no alcanza, vuelve atrás y se corrige.',
    ticks: [
      [{ label: 'Entrada' }],
      [{ label: 'Generador escribe' }],
      [{ label: 'Evaluador: PARA CORREGIR', tone: 'dim' }],
      [{ label: 'Generador corrige' }],
      [{ label: 'Evaluador: APROBADO', tone: 'chosen' }],
    ],
    note: 'Es el patrón del equipo redactor ↔ editor de la Clase 8.',
  },
];

const PATTERNS_EN: PatternDef[] = [
  {
    id: 'chaining',
    icon: Link2,
    title: 'Prompt chaining',
    blurb: "One step's output is the next step's input. Simple and predictable.",
    ticks: [
      [{ label: 'Input' }],
      [{ label: 'Step 1: generate' }],
      [{ label: 'Passes the gate?' }],
      [{ label: 'Step 2: improve' }],
      [{ label: 'Output' }],
    ],
    note: 'E.g.: write a text, then translate it, then check the tone.',
  },
  {
    id: 'routing',
    icon: Shuffle,
    title: 'Routing',
    blurb: 'A classifier decides which specialized path handles the request.',
    ticks: [
      [{ label: 'Input' }],
      [{ label: 'Router: classifies' }],
      [
        { label: 'Simple question', tone: 'dim' },
        { label: 'Complaint', tone: 'chosen' },
        { label: 'Sale', tone: 'dim' },
      ],
      [{ label: 'Specialist answers' }],
    ],
    note: 'E.g.: a support ticket gets sent to the right specialist by topic.',
  },
  {
    id: 'parallel',
    icon: Columns3,
    title: 'Parallelization',
    blurb: 'The same task splits (or repeats) at the same time, then merges.',
    ticks: [
      [{ label: 'Input' }],
      [{ label: 'Task A' }, { label: 'Task B' }, { label: 'Task C' }],
      [{ label: 'Aggregator merges it all' }],
      [{ label: 'Output' }],
    ],
    note: 'E.g.: checking security, style and performance of a PR at once.',
  },
  {
    id: 'orchestrator',
    icon: Network,
    title: 'Orchestrator-workers',
    blurb: 'An orchestrator splits the work live and assembles the final result.',
    ticks: [
      [{ label: 'Input' }],
      [{ label: 'Orchestrator decides how many workers it needs' }],
      [{ label: 'Worker 1' }, { label: 'Worker 2' }, { label: 'Worker 3' }],
      [{ label: 'Orchestrator synthesizes' }],
      [{ label: 'Output' }],
    ],
    note: "E.g.: researching an open topic, where you don't know in advance how many sub-searches it'll take.",
  },
  {
    id: 'evaluator',
    icon: RefreshCw,
    title: 'Evaluator-optimizer',
    blurb: 'One generates, another evaluates. If it falls short, it loops back and gets fixed.',
    ticks: [
      [{ label: 'Input' }],
      [{ label: 'Generator writes' }],
      [{ label: 'Evaluator: NEEDS FIXING', tone: 'dim' }],
      [{ label: 'Generator fixes it' }],
      [{ label: 'Evaluator: APPROVED', tone: 'chosen' }],
    ],
    note: "It's the writer ↔ editor pattern from Class 8's subagent team.",
  },
];

const CRITERIA_ES = [
  { q: 'Quién lo hace', a: 'Anthropic', b: 'CrewAI, una empresa independiente' },
  { q: 'Dónde se define cada rol', a: 'Un archivo por rol en .claude/agents/', b: 'Todos juntos en agentes.yaml' },
  { q: 'Quién reparte el trabajo', a: 'Claude, según lo que le pedís', b: 'El orden que dejaste escrito en tareas.yaml' },
  { q: 'Si algo está mal', a: 'El editor lo devuelve al redactor', b: 'El editor lo corrige él mismo' },
  { q: 'Qué hay que mantener', a: 'Archivos de texto', b: 'Archivos de texto, código y dependencias' },
];

const CRITERIA_EN = [
  { q: 'Who built it', a: 'Anthropic', b: 'CrewAI, an independent company' },
  { q: 'Where each role lives', a: 'One file per role in .claude/agents/', b: 'All together in agentes.yaml' },
  { q: 'Who hands out the work', a: 'Claude, based on what you ask', b: 'The order written in tareas.yaml' },
  { q: 'If something is wrong', a: 'The editor sends it back to the writer', b: 'The editor fixes it directly' },
  { q: 'What you have to maintain', a: 'Text files', b: 'Text files, code and dependencies' },
];

const DEMO_SUBAGENTES_ES = [
  { who: 'Investigador', what: 'Lee material/ → ficha: detecta que falta la fecha exacta y que "ÚLTIMOS LUGARES" contradice la guía de marca.' },
  { who: 'Redactor', what: 'Escribe la publicación con esa ficha.' },
  { who: 'Editor', what: 'PARA CORREGIR: todavía queda una frase de urgencia. Se la devuelve al redactor.' },
  { who: 'Redactor', what: 'Corrige solo lo que señaló el editor.' },
  { who: 'Editor', what: 'APROBADO.' },
];

const DEMO_SUBAGENTES_EN = [
  { who: 'Researcher', what: 'Reads material/ → fact sheet: flags the missing exact date and that "LAST SPOTS" breaks the brand guide.' },
  { who: 'Writer', what: 'Writes the post using that fact sheet.' },
  { who: 'Editor', what: "NEEDS FIXING: there's still an urgency phrase left. Sends it back to the writer." },
  { who: 'Writer', what: 'Fixes only what the editor flagged.' },
  { who: 'Editor', what: 'APPROVED.' },
];

const DEMO_CREWAI_ES = [
  { who: 'investigador (Task)', what: 'Herramienta leer_material lee material/ → entrega la ficha como contexto de la próxima tarea.' },
  { who: 'redactor (Task)', what: 'Recibe la ficha por context: [investigar] y escribe el texto.' },
  { who: 'editor (Task)', what: 'Corrige el texto él mismo contra la ficha y guarda salida/publicacion.md. Una sola pasada, sin ida y vuelta.' },
];

const DEMO_CREWAI_EN = [
  { who: 'investigador (Task)', what: 'The leer_material tool reads material/ → hands the fact sheet to the next task as context.' },
  { who: 'redactor (Task)', what: 'Gets the fact sheet via context: [investigar] and writes the text.' },
  { who: 'editor (Task)', what: 'Fixes the text itself against the fact sheet and saves salida/publicacion.md. One single pass, no back-and-forth.' },
];

export default function AgentPatternsExplainer() {
  const { lang } = useLanguage();
  const es = lang === 'es';
  const patterns = es ? PATTERNS_ES : PATTERNS_EN;
  const criteria = es ? CRITERIA_ES : CRITERIA_EN;
  const demoSubagentes = es ? DEMO_SUBAGENTES_ES : DEMO_SUBAGENTES_EN;
  const demoCrewai = es ? DEMO_CREWAI_ES : DEMO_CREWAI_EN;

  const [activePattern, setActivePattern] = useState<PatternId>('chaining');
  const [tick, setTick] = useState(0);
  const [playing, setPlaying] = useState(false);
  const patternTimers = useRef<number[]>([]);

  const [demoStep, setDemoStep] = useState(0);
  const [demoPlaying, setDemoPlaying] = useState(false);
  const demoTimers = useRef<number[]>([]);

  const [copied, setCopied] = useState(false);

  const current = patterns.find((p) => p.id === activePattern) ?? patterns[0];

  function selectPattern(id: PatternId) {
    if (playing) return;
    patternTimers.current.forEach(window.clearTimeout);
    setActivePattern(id);
    setTick(0);
  }

  function playPattern() {
    if (playing) return;
    patternTimers.current.forEach(window.clearTimeout);
    setTick(0);
    setPlaying(true);
    const steps = current.ticks.length;
    const timers: number[] = [];
    for (let i = 1; i < steps; i += 1) {
      timers.push(window.setTimeout(() => setTick(i), i * 650));
    }
    timers.push(window.setTimeout(() => setPlaying(false), steps * 650));
    patternTimers.current = timers;
  }

  // Igual que la demo de abajo: arranca sola para que el diagrama nunca se vea apagado.
  useEffect(() => {
    playPattern();
    return () => patternTimers.current.forEach(window.clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function playDemo() {
    if (demoPlaying) return;
    demoTimers.current.forEach(window.clearTimeout);
    setDemoStep(0);
    setDemoPlaying(true);
    const steps = Math.max(demoSubagentes.length, demoCrewai.length);
    const timers: number[] = [];
    for (let i = 1; i <= steps; i += 1) {
      timers.push(window.setTimeout(() => setDemoStep(i), i * 750));
    }
    timers.push(window.setTimeout(() => setDemoPlaying(false), (steps + 1) * 750));
    demoTimers.current = timers;
  }

  // Se reproduce sola al entrar para que la columna nunca se vea vacía; el botón solo la repite.
  useEffect(() => {
    playDemo();
    return () => demoTimers.current.forEach(window.clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(RUN_PROMPT);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* el navegador puede bloquear el portapapeles: el texto sigue visible para copiar a mano */
    }
  }

  return (
    <div className="signal-mcp">
      <div className="signal-mcp__banner">
        <Network size={18} aria-hidden="true" />
        <p>
          {es
            ? 'Anthropic describió 5 formas de armar un equipo de agentes. Esto es una demo visual hardcodeada: no corre ningún modelo, no gasta tokens.'
            : 'Anthropic described 5 ways to build an agent team. This is a hardcoded visual demo: it runs no model, spends no tokens.'}
        </p>
      </div>

      <div className="signal-mcp__scenario-buttons" role="group" aria-label={es ? 'Elegir patrón' : 'Choose a pattern'}>
        {patterns.map((p) => {
          const Icon = p.icon;
          return (
            <button
              key={p.id}
              type="button"
              className="signal-mcp__try"
              aria-pressed={activePattern === p.id}
              onClick={() => selectPattern(p.id)}
              disabled={playing}
              data-analytics={`agent_pattern_select_${p.id}`}
            >
              <Icon size={13} aria-hidden="true" />
              {p.title}
            </button>
          );
        })}
      </div>

      <div className="signal-patterns__stage">
        <div className="signal-patterns__stage-head">
          <div>
            <strong>{current.title}</strong>
            <span>{current.blurb}</span>
          </div>
          <button type="button" className="signal-mcp__try" onClick={playPattern} disabled={playing} data-analytics={`agent_pattern_play_${current.id}`}>
            <Play size={13} aria-hidden="true" />
            {es ? 'Reproducir' : 'Play'}
          </button>
        </div>

        <div className="signal-patterns__flow">
          {current.ticks.map((row, rowIndex) => (
            <div key={rowIndex} className="signal-patterns__tick">
              <div className="signal-patterns__tick-row">
                {row.map((node) => {
                  const state = rowIndex > tick ? 'pending' : rowIndex === tick ? 'active' : 'done';
                  const toneClass = node.tone === 'chosen' ? ' signal-patterns__node--chosen' : node.tone === 'dim' && state !== 'active' ? ' signal-patterns__node--dim' : '';
                  return (
                    <motion.div
                      key={node.label}
                      className={`signal-patterns__node signal-patterns__node--${state}${toneClass}`}
                      animate={{ opacity: state === 'pending' ? 0.35 : 1, scale: state === 'active' ? 1.03 : 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      {node.label}
                    </motion.div>
                  );
                })}
              </div>
              {rowIndex < current.ticks.length - 1 && <div className="signal-patterns__tick-arrow" aria-hidden="true" />}
            </div>
          ))}
        </div>

        {current.note && <p className="signal-patterns__note">{current.note}</p>}
      </div>

      <div className="signal-mcp__spotlight">
        <span className="signal-mcp__example-tag">{es ? 'Dos formas de armar el mismo equipo' : 'Two ways to build the same team'}</span>
        <div className="signal-mcp__spotlight-grid">
          <div className="signal-mcp__spotlight-copy">
            <h3>{es ? 'Subagentes de Claude Code vs CrewAI' : 'Claude Code subagents vs CrewAI'}</h3>
            <p>
              {es
                ? 'En la Clase 8, el mismo equipo (investigador → redactor → editor) se arma de dos formas distintas para escribir la misma publicación. Esto compara cómo se ve cada una por dentro.'
                : 'In Class 8, the same team (researcher → writer → editor) gets built two different ways to write the same post. This compares what each one looks like inside.'}
            </p>
            <div className="signal-mcp__example-actions">
              <button type="button" className="signal-mcp__try" onClick={playDemo} disabled={demoPlaying} data-analytics="agent_pattern_play_demo">
                <Play size={13} aria-hidden="true" />
                {es ? 'Ver la demo' : 'See the demo'}
              </button>
              <a href="https://github.com/BraianTroncoso/claude-automation/tree/main/automation/clase-08" target="_blank" rel="noopener noreferrer">
                {es ? 'Ver el ejercicio completo' : 'See the full exercise'}
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="signal-patterns__criteria">
            {criteria.map((row) => (
              <div key={row.q} className="signal-patterns__criteria-row">
                <span>{row.q}</span>
                <div>
                  <strong>{row.a}</strong>
                  <strong>{row.b}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="signal-patterns__demo-grid">
        <div className="signal-patterns__demo-col">
          <span className="signal-mcp__example-tag">{es ? 'Subagentes de Claude Code' : 'Claude Code subagents'}</span>
          <div className="signal-mcp__story">
            {demoSubagentes.map((step, index) => (
              <div key={step.who + index} className="signal-mcp__story-row">
                {index > 0 && <div className="signal-mcp__story-arrow" aria-hidden="true" style={{ transform: 'none' }}>↓</div>}
                <AnimatePresence>
                  {demoStep > index && (
                    <motion.div className="signal-mcp__story-step" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                      <span><strong>{step.who}:</strong> {step.what}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        <div className="signal-patterns__demo-col">
          <span className="signal-mcp__example-tag">CrewAI</span>
          <div className="signal-mcp__story">
            {demoCrewai.map((step, index) => (
              <div key={step.who + index} className="signal-mcp__story-row">
                {index > 0 && <div className="signal-mcp__story-arrow" aria-hidden="true" style={{ transform: 'none' }}>↓</div>}
                <AnimatePresence>
                  {demoStep > index && (
                    <motion.div className="signal-mcp__story-step" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                      <span><strong>{step.who}:</strong> {step.what}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="signal-mcp__build">
        <div>
          <span className="signal-eyebrow">
            <Github size={14} aria-hidden="true" style={{ marginRight: 6, verticalAlign: '-2px' }} />
            {es ? 'Para probarlo de verdad' : 'To try it for real'}
          </span>
          <h3>{es ? 'Corré el equipo de subagentes en tu Claude Code' : 'Run the subagent team in your own Claude Code'}</h3>
          <p>
            {es
              ? 'Cloná el repo, entrá a automation/clase-08/subagentes y pegale este pedido a Claude Code.'
              : 'Clone the repo, cd into automation/clase-08/subagentes and paste this request to Claude Code.'}
          </p>
        </div>
        <button type="button" className="signal-mcp__copy" onClick={copyPrompt} data-analytics="agent_pattern_copy_prompt">
          {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          <span>{copied ? (es ? 'Copiado' : 'Copied') : (es ? 'Copiar prompt' : 'Copy prompt')}</span>
        </button>
      </div>
    </div>
  );
}
