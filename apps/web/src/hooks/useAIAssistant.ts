import { useCallback, useMemo, useState } from 'react';
import { events } from '@/lib/gtag';
import { useLanguage } from '@/contexts/LanguageContext';
import type { Language } from '@/contexts/LanguageContext';

type Localized = Record<Language, string>;

export type BotIcon = 'learn' | 'compass' | 'help';

export interface BotChild {
  id: string;
  label: Localized;
  icon?: BotIcon;
}

export interface BotNode {
  id: string;
  body?: Localized;
  children?: BotChild[];
}

const L = (es: string, en: string, pt: string): Localized => ({ es, en, pt });

/**
 * Closed-option guide for the Automation with Claude assistant: no free text, no
 * network call, every answer is a fixed string we already wrote. The only
 * escape hatch is the "write to me directly" button on every leaf, which
 * opens the existing contact modal.
 */
export const BOT_TREE: Record<string, BotNode> = {
  root: {
    id: 'root',
    body: L(
      '¡Hola! Soy el asistente de Automatización con Claude. Elegí una opción para orientarte.',
      "Hi! I'm the Automation with Claude assistant. Pick an option to get oriented.",
      'Olá! Sou o assistente de Automação com Claude. Escolha uma opção para se orientar.'
    ),
    children: [
      { id: 'aprender', label: L('¿Qué puedo aprender acá?', 'What can I learn here?', 'O que posso aprender aqui?'), icon: 'learn' },
      { id: 'seguir', label: L('¿Cómo sigo?', 'How do I continue?', 'Como eu continuo?'), icon: 'compass' },
      { id: 'faq', label: L('Preguntas frecuentes', 'Frequently asked questions', 'Perguntas frequentes'), icon: 'help' },
    ],
  },

  // ── Qué puedo aprender ──────────────────────────────────────────────
  aprender: {
    id: 'aprender',
    body: L('Esto es lo que vas a encontrar en el sitio:', "Here's what you'll find on the site:", 'Isto é o que você vai encontrar no site:'),
    children: [
      { id: 'aprender_curso', label: L('¿De qué trata el curso?', 'What is the course about?', 'Do que se trata o curso?') },
      { id: 'aprender_claude_code', label: L('¿Qué es Claude Code?', 'What is Claude Code?', 'O que é o Claude Code?') },
      { id: 'aprender_mcp', label: L('¿Qué es MCP / agentes / RAG?', 'What is MCP / agents / RAG?', 'O que é MCP / agentes / RAG?') },
      { id: 'aprender_mundo_claude', label: L('Mundo Claude (Chrome, Desktop, Meetings)', 'Claude World (Chrome, Desktop, Meetings)', 'Mundo Claude (Chrome, Desktop, Meetings)') },
    ],
  },
  aprender_curso: {
    id: 'aprender_curso',
    body: L(
      'Es la clase de Automatización con Claude de EducacionIT. Cada semana suma ejemplos reales, agentes y features hechas en vivo o por alumnos. Todo lo que ves en este sitio se construyó así.',
      "It's EducacionIT's Automation with Claude class. Every week adds real examples, agents and features built live or by students. Everything on this site was built that way.",
      'É a aula de Automação com Claude da EducacionIT. Toda semana soma exemplos reais, agentes e features feitas ao vivo ou por alunos. Tudo que você vê neste site foi construído assim.'
    ),
  },
  aprender_claude_code: {
    id: 'aprender_claude_code',
    body: L(
      'Es la CLI agéntica de Anthropic: lee tu repo, edita archivos y corre comandos desde la terminal. Tiene su propia entrada en la wiki, con cómo instalarlo.',
      "It's Anthropic's agentic CLI: it reads your repo, edits files and runs commands from the terminal. It has its own wiki entry, with how to install it.",
      'É a CLI agêntica da Anthropic: lê seu repositório, edita arquivos e roda comandos pelo terminal. Tem sua própria entrada na wiki, com o passo a passo de instalação.'
    ),
  },
  aprender_mcp: {
    id: 'aprender_mcp',
    body: L(
      'MCP conecta un modelo con tus herramientas (Gmail, GitHub, tu base de datos). Los agentes son flujos de IA que planifican y ejecutan tareas. RAG busca información relevante antes de responder. Las tres tienen su entrada corta en la wiki "Experto en IA".',
      'MCP connects a model to your tools (Gmail, GitHub, your database). Agents are AI flows that plan and execute tasks. RAG looks up relevant information before answering. All three have a short entry in the "AI Expert" wiki.',
      'MCP conecta um modelo às suas ferramentas (Gmail, GitHub, seu banco de dados). Agentes são fluxos de IA que planejam e executam tarefas. RAG busca informação relevante antes de responder. Os três têm uma entrada curta na wiki "Especialista em IA".'
    ),
  },
  aprender_mundo_claude: {
    id: 'aprender_mundo_claude',
    body: L(
      'Es la sección de la wiki sobre el resto del ecosistema Claude: Claude Code, Claude en Chrome, Claude Desktop y Claude Meetings. Cada una con fuentes oficiales.',
      "It's the wiki section about the rest of the Claude ecosystem: Claude Code, Claude in Chrome, Claude Desktop and Claude Meetings. Each with official sources.",
      'É a seção da wiki sobre o resto do ecossistema Claude: Claude Code, Claude no Chrome, Claude Desktop e Claude Meetings. Cada uma com fontes oficiais.'
    ),
  },

  // ── Cómo sigo ────────────────────────────────────────────────────────
  seguir: {
    id: 'seguir',
    body: L('Depende de dónde arranques:', 'Depends on where you start:', 'Depende de onde você começa:'),
    children: [
      { id: 'seguir_nuevo', label: L('Soy nuevo, ¿por dónde arranco?', "I'm new, where do I start?", 'Sou novo, por onde começo?') },
      { id: 'seguir_proyecto', label: L('Quiero sumar mi proyecto', 'I want to add my project', 'Quero adicionar meu projeto') },
    ],
  },
  seguir_nuevo: {
    id: 'seguir_nuevo',
    body: L(
      'Tres pasos: 1) mirá la wiki "Experto en IA" para los conceptos base, 2) leé un par de notas del blog, 3) instalá Claude Code y probalo en un repo chico tuyo.',
      "Three steps: 1) check the \"AI Expert\" wiki for the base concepts, 2) read a couple of blog posts, 3) install Claude Code and try it on one of your own small repos.",
      'Três passos: 1) veja a wiki "Especialista em IA" para os conceitos base, 2) leia algumas notas do blog, 3) instale o Claude Code e teste em um repositório pequeno seu.'
    ),
  },
  seguir_proyecto: {
    id: 'seguir_proyecto',
    body: L(
      'Dos formas: contá quién sos en /comunidad/, o subí un proyecto o feature que hayas hecho con Claude siguiendo la plantilla de proyectos-alumnos. Las dos terminan en un PR.',
      'Two ways: tell us who you are in /comunidad/, or submit a project or feature you built with Claude following the proyectos-alumnos template. Both end in a PR.',
      'Duas formas: conte quem você é em /comunidad/, ou envie um projeto ou feature que você fez com Claude seguindo o modelo de proyectos-alumnos. As duas terminam em um PR.'
    ),
  },

  // ── FAQ ──────────────────────────────────────────────────────────────
  faq: {
    id: 'faq',
    children: [
      { id: 'faq_programar', label: L('¿Necesito saber programar?', 'Do I need to know how to code?', 'Preciso saber programar?') },
      { id: 'faq_gratis', label: L('¿Es gratis?', 'Is it free?', 'É grátis?') },
      { id: 'faq_contenido', label: L('¿Dónde veo el contenido de la clase?', 'Where do I see the class content?', 'Onde vejo o conteúdo da aula?') },
      { id: 'faq_contacto', label: L('¿Cómo contacto a Braian?', 'How do I contact Braian?', 'Como eu contato o Braian?') },
    ],
  },
  faq_programar: {
    id: 'faq_programar',
    body: L(
      'Ayuda tener una base, pero Claude Code está pensado para acompañarte incluso si recién arrancás. Lo mejor es probarlo directo.',
      "It helps to have some base, but Claude Code is designed to work with you even if you're just starting out. Best is to try it directly.",
      'Ajuda ter uma base, mas o Claude Code foi pensado para te acompanhar mesmo se você está começando agora. O melhor é testar direto.'
    ),
  },
  faq_gratis: {
    id: 'faq_gratis',
    body: L(
      'Este repo y la wiki son gratis y abiertos. Claude Code necesita una cuenta de Claude (tiene plan gratuito limitado y planes pagos).',
      'This repo and the wiki are free and open. Claude Code needs a Claude account (there is a limited free plan and paid plans).',
      'Este repositório e a wiki são gratuitos e abertos. O Claude Code precisa de uma conta Claude (tem plano gratuito limitado e planos pagos).'
    ),
  },
  faq_contenido: {
    id: 'faq_contenido',
    body: L(
      'Todo lo de la clase vive en este sitio: blog, wiki y comunidad. No hay un campus aparte.',
      'Everything from the class lives on this site: blog, wiki and community. There is no separate campus.',
      'Tudo da aula vive neste site: blog, wiki e comunidade. Não existe um campus separado.'
    ),
  },
  faq_contacto: {
    id: 'faq_contacto',
    body: L(
      'Con el botón de abajo, directo a mi email.',
      'With the button below, straight to my email.',
      'Com o botão abaixo, direto para o meu email.'
    ),
  },
};

export function useAIAssistant() {
  const { lang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [history, setHistory] = useState<string[]>(['root']);

  const currentNode = useMemo(
    () => BOT_TREE[history[history.length - 1]] ?? BOT_TREE.root,
    [history]
  );

  const goTo = useCallback((id: string) => {
    if (!BOT_TREE[id]) return;
    events.aiAssistantMessageSent(id.length);
    setHistory((prev) => [...prev, id]);
  }, []);

  const goBack = useCallback(() => {
    setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  }, []);

  const reset = useCallback(() => setHistory(['root']), []);

  return {
    lang,
    isOpen,
    setIsOpen,
    currentNode,
    canGoBack: history.length > 1,
    goTo,
    goBack,
    reset,
  };
}
