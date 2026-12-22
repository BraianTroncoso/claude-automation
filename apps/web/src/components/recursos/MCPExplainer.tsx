'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  Plug,
  Sparkles,
  Wrench,
  Eye,
  FileText,
  ExternalLink,
  Play,
  MessageSquare,
  Database,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Github,
} from 'lucide-react';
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

const GITHUB_MCP_PROMPT = `Quiero conectar el MCP oficial de GitHub a mi Claude, para practicar cómo se instala un MCP externo real (uno que no armé yo).

Ayudame así:
1. Preguntame primero si estoy en la app de Claude (ex Cowork) o en Claude Code en una terminal, porque el paso cambia según dónde esté.
2. Si estoy en la app de Claude: guiame a Configuración → Conectores → agregar el conector de GitHub, y a autorizarlo con mi cuenta.
3. Si estoy en Claude Code: dame el comando exacto para agregar el servidor MCP oficial de GitHub, y cómo autenticarme.
4. Antes de dejarme usarlo, hacé que yo mismo conteste las 3 preguntas de todo conector: qué puede hacer, quién lo hizo, y qué permisos pide.
5. Una vez conectado, dame un ejemplo simple para probarlo (por ejemplo, listar mis propios repositorios) y confirmame que funcionó.
6. Después de probarlo, revisá vos mismo la seguridad real de la conexión: qué permisos quedaron habilitados en la práctica (no solo lo que decía antes de conectar), si hay alguno que no voy a usar y convendría sacar, y decime explícitamente si algo te preocupa antes de que siga usándolo.

Explicame todo en criollo, sin asumir que programo.`;

type Scenario = 'success' | 'notfound' | 'fail';
type Phase = 'idle' | 'out' | 'result';

const REQUEST_EXAMPLES_ES = [
  { request: '¿Cuántas ventas tuvimos hoy?', response: '128 ventas, por $4,2M' },
  { request: '¿Cuál es el stock de "Producto A"?', response: '42 unidades disponibles' },
  { request: 'Mostrame el estado del pedido #1024', response: 'En camino, llega mañana' },
  { request: '¿Quién es el dueño de la cuenta Acme?', response: 'Equipo Comercial Norte' },
];

const REQUEST_EXAMPLES_EN = [
  { request: 'How many sales did we have today?', response: '128 sales, for $4.2M' },
  { request: 'What is the stock of "Product A"?', response: '42 units available' },
  { request: 'Show me the status of order #1024', response: 'On the way, arrives tomorrow' },
  { request: 'Who owns the Acme account?', response: 'North Sales Team' },
];

// Las dos familias de error, tal cual se las explica en la clase (Anexo D): no encontró la
// puerta (la herramienta no está conectada) vs. la encontró pero algo falló adentro.
const NOTFOUND_ES = { request: 'Le pediste usar una herramienta que no está conectada.', result: 'No encontró la puerta: esa herramienta no está conectada.' };
const NOTFOUND_EN = { request: "You asked it to use a tool that isn't connected.", result: "Didn't find the door: that tool isn't connected." };
const FAIL_ES = { request: 'El servidor del proveedor está caído y no contesta.', result: 'Encontró la puerta, pero falló: el servidor no contesta.' };
const FAIL_EN = { request: "The provider's server is down and isn't answering.", result: "Found the door, but it failed: the server isn't answering." };

const STORY_STEPS_ES = [
  { icon: MessageSquare, text: 'Ayer dejaste una decisión tomada en el proyecto.' },
  { icon: Database, text: 'MyJarbis la guarda en su memoria, hablando por MCP.' },
  { icon: Sparkles, text: 'Mañana Claude ya la sabe, sin que se la repitas.' },
];

const STORY_STEPS_EN = [
  { icon: MessageSquare, text: 'Yesterday you made a decision on the project.' },
  { icon: Database, text: 'MyJarbis stores it in memory, talking over MCP.' },
  { icon: Sparkles, text: "Tomorrow Claude already knows it, you don't repeat it." },
];

// Ejemplos ilustrativos del agente del curso: no hace falta saber en qué clase se vio el tema.
const AGENT_QA_ES = [
  {
    tag: 'Clase 7',
    q: '¿Cuáles son las 3 preguntas antes de confiar en un MCP?',
    a: 'Qué hace, quién lo hizo, y qué permisos pide: las mismas que harías antes de instalar una app nueva en el celular.',
  },
  {
    tag: 'Clase 8',
    q: '¿Cuál es la diferencia entre workflow y agente?',
    a: 'Si el espacio de pasos se puede predecir de antemano, es un workflow. Si el modelo decide su propio camino, es un agente.',
  },
  {
    tag: 'Roadmap',
    q: 'Estoy en la Clase 7, ¿qué ya vi?',
    a: 'Todo el Módulo 4 (MCP): qué es, cómo evaluarlo sin leer código, y ahora cómo usarlo como usuario avanzado.',
  },
];

const AGENT_QA_EN = [
  {
    tag: 'Class 7',
    q: 'What are the 3 questions before trusting an MCP?',
    a: "What it does, who made it, and what permissions it asks for: the same ones you'd ask before installing a new app on your phone.",
  },
  {
    tag: 'Class 8',
    q: "What's the difference between a workflow and an agent?",
    a: 'If the steps can be predicted ahead of time, it\'s a workflow. If the model decides its own path, it\'s an agent.',
  },
  {
    tag: 'Roadmap',
    q: "I'm on Class 7, what have I already seen?",
    a: 'All of Module 4 (MCP): what it is, how to evaluate it without reading code, and now how to use it as a power user.',
  },
];

export default function MCPExplainer() {
  const { lang } = useLanguage();
  const es = lang === 'es';
  const [copied, setCopied] = useState(false);
  const [copiedGithub, setCopiedGithub] = useState(false);
  const [scenario, setScenario] = useState<Scenario>('success');
  const [phase, setPhase] = useState<Phase>('idle');
  const [exampleIndex, setExampleIndex] = useState(0);
  const [storyStep, setStoryStep] = useState(0);
  const [agentIndex, setAgentIndex] = useState(0);
  const [agentPhase, setAgentPhase] = useState<'idle' | 'thinking' | 'answered'>('idle');
  const pulseTimers = useRef<number[]>([]);
  const storyTimers = useRef<number[]>([]);
  const agentTimers = useRef<number[]>([]);

  const examples = es ? REQUEST_EXAMPLES_ES : REQUEST_EXAMPLES_EN;
  const notfound = es ? NOTFOUND_ES : NOTFOUND_EN;
  const fail = es ? FAIL_ES : FAIL_EN;
  const current = examples[exampleIndex];
  const agentQa = es ? AGENT_QA_ES : AGENT_QA_EN;
  const agentCurrent = agentQa[agentIndex];

  const requestText = scenario === 'success' ? current.request : scenario === 'notfound' ? notfound.request : fail.request;

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(BUILD_PROMPT);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* el navegador puede bloquear el portapapeles: el texto sigue visible para seleccionar a mano */
    }
  }

  async function copyGithubPrompt() {
    try {
      await navigator.clipboard.writeText(GITHUB_MCP_PROMPT);
      setCopiedGithub(true);
      window.setTimeout(() => setCopiedGithub(false), 1800);
    } catch {
      /* el navegador puede bloquear el portapapeles: el texto sigue visible para seleccionar a mano */
    }
  }

  function runScenario(next: Scenario) {
    if (phase !== 'idle') return;
    pulseTimers.current.forEach(window.clearTimeout);
    if (next === 'success') setExampleIndex((index) => (index + 1) % examples.length);
    setScenario(next);
    setPhase('out');
    const outDuration = next === 'notfound' ? 850 : 1100;
    pulseTimers.current = [
      window.setTimeout(() => setPhase('result'), outDuration),
      window.setTimeout(() => setPhase('idle'), outDuration + 1200),
    ];
  }

  // Dónde está el "paquete" viajando por el diagrama en cada escenario/fase:
  // éxito y falla hacen el viaje completo (ida y vuelta), "no encontró la puerta" se queda a mitad de camino.
  const pulseLeft =
    phase === 'out' ? (scenario === 'notfound' ? '42%' : '98%')
    : phase === 'result' ? (scenario === 'notfound' ? '42%' : '2%')
    : '2%';
  const pulseTone = phase === 'out' ? 'request' : scenario === 'success' ? 'response' : scenario === 'fail' ? 'fail' : 'notfound';
  const pulseLabel =
    phase === 'out' ? (es ? 'Pedido' : 'Request')
    : scenario === 'success' ? (es ? 'Respuesta' : 'Response')
    : scenario === 'fail' ? (es ? 'Error' : 'Error')
    : (es ? 'No encontrada' : 'Not found');

  function runStoryDemo() {
    storyTimers.current.forEach(window.clearTimeout);
    setStoryStep(0);
    storyTimers.current = [
      window.setTimeout(() => setStoryStep(1), 150),
      window.setTimeout(() => setStoryStep(2), 950),
      window.setTimeout(() => setStoryStep(3), 1750),
    ];
  }

  // Se reproduce sola al entrar para que la columna nunca se vea vacía; el botón solo la repite.
  useEffect(() => {
    runStoryDemo();
    return () => storyTimers.current.forEach(window.clearTimeout);
  }, []);

  function askAgent(index: number) {
    if (agentPhase !== 'idle') return;
    agentTimers.current.forEach(window.clearTimeout);
    setAgentIndex(index);
    setAgentPhase('thinking');
    agentTimers.current = [
      window.setTimeout(() => setAgentPhase('answered'), 700),
      window.setTimeout(() => setAgentPhase('idle'), 3200),
    ];
  }

  useEffect(() => () => agentTimers.current.forEach(window.clearTimeout), []);

  const storySteps = es ? STORY_STEPS_ES : STORY_STEPS_EN;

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

      <div className="signal-mcp__prompt-bar">
        <div className="signal-mcp__prompt-text">
          <span className="signal-eyebrow">{es ? 'Conectaste el MCP de tu empresa. Le preguntás a Claude:' : "You connected your company's MCP. You ask Claude:"}</span>
          <strong>&ldquo;{requestText}&rdquo;</strong>
          <AnimatePresence mode="wait">
            {phase === 'result' && (
              <motion.span
                key={`${scenario}-${exampleIndex}`}
                className={`signal-mcp__prompt-response signal-mcp__prompt-response--${scenario}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                {scenario === 'success' && `${es ? 'Tu sistema responde: ' : 'Your system answers: '}${current.response}`}
                {scenario === 'notfound' && notfound.result}
                {scenario === 'fail' && fail.result}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <div className="signal-mcp__scenario-buttons">
          <button type="button" className="signal-mcp__try" onClick={() => runScenario('success')} disabled={phase !== 'idle'} data-analytics="mcp_try_success">
            <CheckCircle2 size={13} aria-hidden="true" />
            {es ? 'Caso con éxito' : 'Success case'}
          </button>
          <button type="button" className="signal-mcp__try signal-mcp__try--notfound" onClick={() => runScenario('notfound')} disabled={phase !== 'idle'} data-analytics="mcp_try_notfound">
            <XCircle size={13} aria-hidden="true" />
            {es ? 'No encontró la puerta' : "Didn't find the door"}
          </button>
          <button type="button" className="signal-mcp__try signal-mcp__try--fail" onClick={() => runScenario('fail')} disabled={phase !== 'idle'} data-analytics="mcp_try_fail">
            <AlertTriangle size={13} aria-hidden="true" />
            {es ? 'La encontró, pero falló' : 'Found it, but it failed'}
          </button>
        </div>
      </div>

      <div className="signal-mcp__diagram" role="img" aria-label={es ? 'Diagrama: la IA se conecta a una herramienta a través de un enchufe MCP' : 'Diagram: the AI connects to a tool through an MCP plug'}>
        <div className="signal-mcp__box signal-mcp__box--host">
          <Sparkles size={20} aria-hidden="true" />
          <strong>Host</strong>
          <span>{es ? 'La app que usás: Claude, Claude Code' : 'The app you use: Claude, Claude Code'}</span>
        </div>

        <div className="signal-mcp__link">
          <div className="signal-mcp__track">
            <ArrowRight size={18} aria-hidden="true" className="signal-mcp__track-arrow" />
            <AnimatePresence>
              {phase !== 'idle' && (
                <motion.div
                  className={`signal-mcp__pulse signal-mcp__pulse--${pulseTone}`}
                  initial={{ left: '2%', opacity: 0 }}
                  animate={{ left: pulseLeft, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.85, ease: 'easeInOut' }}
                >
                  <i aria-hidden="true" />
                  {pulseLabel}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <small>{es ? 'Client (invisible, no lo tocás nunca)' : 'Client (invisible, you never touch it)'}</small>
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

      <div className="signal-mcp__spotlight">
        <span className="signal-mcp__example-tag">{es ? 'Ejemplo con un MCP propio adaptado' : 'Example with an own adapted MCP'}</span>
        <div className="signal-mcp__spotlight-grid">
          <div className="signal-mcp__spotlight-copy">
            <h3>MyJarbis</h3>
            <p>
              {es
                ? 'El cuaderno que el asistente nunca tuvo: le da memoria persistente a Claude Code entre sesiones.'
                : 'The notebook the assistant never had: it gives Claude Code persistent memory across sessions.'}
            </p>
            <div className="signal-mcp__example-actions">
              <button type="button" className="signal-mcp__try" onClick={runStoryDemo} data-analytics="mcp_try_myjarbis">
                <Play size={13} aria-hidden="true" />
                {es ? 'Ver cómo funciona' : 'See how it works'}
              </button>
              <a href="https://github.com/BraianTroncoso/myjarbis" target="_blank" rel="noopener noreferrer">
                {es ? 'Ver el repo' : 'View the repo'}
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="signal-mcp__story">
            {storySteps.map((step, index) => {
              const Icon = step.icon;
              const revealed = storyStep > index;
              return (
                <div key={step.text} className="signal-mcp__story-row">
                  {index > 0 && <ArrowRight size={14} className="signal-mcp__story-arrow" aria-hidden="true" />}
                  <AnimatePresence>
                    {revealed && (
                      <motion.div
                        className="signal-mcp__story-step"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35 }}
                      >
                        <Icon size={16} aria-hidden="true" />
                        <span>{step.text}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="signal-mcp__example signal-mcp__example--secondary">
        <span className="signal-mcp__example-tag">{es ? 'Ejemplo básico · ya lo tenés' : 'Basic example · you already have it'}</span>
        <h3>{es ? 'Tus conectores de Claude' : 'Your Claude connectors'}</h3>
        <p>
          {es
            ? 'Cada conector activo en Claude (Google Drive, Gmail, etc.) ya es un enchufe MCP conectado. No instalaste nada técnico: alguien ya lo construyó, y Claude sabe hablarle.'
            : 'Every active connector in Claude (Google Drive, Gmail, etc.) is already a connected MCP plug. You installed nothing technical: someone already built it, and Claude knows how to talk to it.'}
        </p>
        <span className="signal-mcp__example-hint">{es ? 'Buscalo en Configuración → Conectores' : 'Find it in Settings → Connectors'}</span>
      </div>

      <div className="signal-mcp__build">
        <div>
          <span className="signal-eyebrow">
            <Github size={14} aria-hidden="true" style={{ marginRight: 6, verticalAlign: '-2px' }} />
            {es ? 'Ejercicio: instalá un MCP externo de verdad' : 'Exercise: install a real external MCP'}
          </span>
          <h3>{es ? 'Conectá el MCP oficial de GitHub' : "Connect GitHub's official MCP"}</h3>
          <p>
            {es
              ? 'No es uno que armaste vos: es un MCP real, hecho por un tercero. Copiá este prompt: te guía a conectarlo, practicar las 3 preguntas, y después te hace revisar la seguridad real de los permisos que quedaron habilitados.'
              : "It's not one you built: it's a real MCP, made by a third party. Copy this prompt: it walks you through connecting it, practicing the 3 questions, and then reviewing the real security of the permissions it ended up with."}
          </p>
        </div>
        <button type="button" className="signal-mcp__copy" onClick={copyGithubPrompt} data-analytics="mcp_copy_github_prompt">
          {copiedGithub ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          <span>{copiedGithub ? (es ? 'Copiado' : 'Copied') : (es ? 'Copiar prompt' : 'Copy prompt')}</span>
        </button>
      </div>

      <div className="signal-mcp__example signal-mcp__example--secondary">
        <span className="signal-mcp__example-tag">{es ? 'Solo para alumnos del curso' : 'Only for students in the course'}</span>
        <h3>{es ? 'El agente de Automatización con Claude' : 'The Automatización con Claude agent'}</h3>
        <p>
          {es
            ? 'Además existe un MCP privado que convierte a Claude en el agente de este curso: le podés preguntar cualquier tema de Automatización con Claude y te contesta según lo que se vio en cada clase, sin que tengas que saber el número. Es material de EducacionIT, así que no es público: pedile acceso a tu docente y te invita como colaborador del repo. Una vez invitado, instalarlo es el mismo paso a paso que ya viste arriba (clonar, entorno virtual, claude mcp add).'
            : "There's also a private MCP that turns Claude into this course's agent: ask it anything about Automatización con Claude and it answers based on what each class actually covered, no need to know the class number. It's EducacionIT material, so it's not public: ask your instructor for access and they'll invite you as a repo collaborator. Once invited, installing it is the same steps you already saw above (clone, virtual env, claude mcp add)."}
        </p>

        <div className="signal-mcp__prompt-bar">
          <div className="signal-mcp__prompt-text">
            <span className="signal-eyebrow">{es ? 'Probá cómo te contestaría' : 'Try how it would answer you'}</span>
            <strong>&ldquo;{agentCurrent.q}&rdquo;</strong>
            <AnimatePresence mode="wait">
              {agentPhase === 'thinking' && (
                <motion.span
                  key="thinking"
                  className="signal-mcp__prompt-response"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {es ? 'Buscando en las clases…' : 'Searching through the classes…'}
                </motion.span>
              )}
              {agentPhase === 'answered' && (
                <motion.span
                  key={`answer-${agentIndex}`}
                  className="signal-mcp__prompt-response signal-mcp__prompt-response--success"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  {agentCurrent.a} — {agentCurrent.tag}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          <div className="signal-mcp__scenario-buttons">
            {agentQa.map((item, index) => (
              <button
                key={item.q}
                type="button"
                className="signal-mcp__try"
                onClick={() => askAgent(index)}
                disabled={agentPhase !== 'idle'}
                data-analytics="mcp_agent_demo_ask"
              >
                {item.tag}
              </button>
            ))}
          </div>
        </div>

        <span className="signal-mcp__example-hint">{es ? 'Pedí acceso por el canal del curso (Discord)' : "Ask for access through the course's channel (Discord)"}</span>
      </div>
    </div>
  );
}
