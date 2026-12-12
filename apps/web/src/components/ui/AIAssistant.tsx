"use client";

import { useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowLeft, ArrowUpRight, BookOpen, Compass, CircleHelp } from "lucide-react";
import { useAIAssistant, type BotIcon } from "@/hooks/useAIAssistant";
import { events } from "@/lib/gtag";
import { openContactModal } from "@/components/shared/ContactModal";

/**
 * next/image doesn't prefix a manual `/public`-rooted src with basePath
 * when `images.unoptimized` is set (required for static export) — see
 * apps/web/next.config.js. Same pattern as ComunidadClient.tsx.
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const CLAUDE_ICON_SRC = `${BASE_PATH}/images/colaboradores/claude-icon.png`;

const OPTION_ICONS: Record<BotIcon, typeof BookOpen> = {
  learn: BookOpen,
  compass: Compass,
  help: CircleHelp,
};

export function AIAssistant() {
  const { lang, isOpen, setIsOpen, currentNode, canGoBack, goTo, goBack, reset } =
    useAIAssistant();
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const openAssistant = useCallback(() => {
    if (isOpen) return;
    openerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    if (window.history.state?.mgaLayer !== "assistant") {
      window.history.pushState(
        { ...window.history.state, mgaLayer: "assistant" },
        "",
        window.location.href
      );
    }
    setIsOpen(true);
  }, [isOpen, setIsOpen]);

  const closeAssistant = useCallback(
    (method = "button") => {
      events.uiLayerClose("assistant", method, "assistant");
      setIsOpen(false);
      if (window.history.state?.mgaLayer === "assistant") {
        window.history.back();
      }
      setTimeout(reset, 300);
    },
    [setIsOpen, reset]
  );

  useEffect(() => {
    if (!isOpen) return;
    const onPopState = () => {
      if (window.history.state?.mgaLayer !== "assistant") {
        events.uiLayerClose("assistant", "browser_back", "assistant");
        setIsOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeAssistant("escape");
    };
    window.addEventListener("popstate", onPopState);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeAssistant, setIsOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLButtonElement>("button:not(:disabled)")?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const keepFocusInPanel = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const controls = Array.from(
      panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not(:disabled), [tabindex="0"]'
      ) ?? []
    );
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  };

  // Global event listener to open assistant from other components
  useEffect(() => {
    const handleOpen = () => {
      openAssistant();
    };
    window.addEventListener("open-ai-assistant", handleOpen);
    return () => window.removeEventListener("open-ai-assistant", handleOpen);
  }, [openAssistant]);

  const handleOpenContact = () => {
    events.aiAssistantContactClick();
    openContactModal("ai_assistant");
  };

  const isLeaf = !currentNode.children || currentNode.children.length === 0;

  return (
    <>
      <AnimatePresence
        onExitComplete={() => {
          if (
            openerRef.current?.isConnected &&
            openerRef.current.getClientRects().length
          )
            openerRef.current.focus();
          else if (window.matchMedia("(max-width: 820px)").matches)
            document
              .querySelector<HTMLButtonElement>(
                '.mga-mobile-bar button[aria-controls="mga-mobile-explore"]'
              )
              ?.focus();
          else triggerRef.current?.focus();
        }}
      >
        {isOpen && (
          <motion.div
            className="mga-chat-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => closeAssistant("outside")}
          >
            <motion.div
              id="mga-assistant-dialog"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="mga-chat-title"
              className="mga-chat"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.18 }}
              onClick={(event) => event.stopPropagation()}
              onKeyDown={keepFocusInPanel}
            >
              <header className="mga-chat__header">
                <div className="mga-chat__heading">
                  <span>{lang === "en" ? "Automation with Claude Assistant" : lang === "pt" ? "Assistente de Automação com Claude" : "Asistente de Automatización con Claude"}</span>
                </div>
                <h2 id="mga-chat-title" className="sr-only">
                  {lang === "en" ? "Automation with Claude assistant" : lang === "pt" ? "Assistente de Automação com Claude" : "Asistente de Automatización con Claude"}
                </h2>
                <button
                  className="mga-chat__icon-button"
                  type="button"
                  onClick={() => closeAssistant("button")}
                  aria-label={
                    lang === "en" ? "Close assistant" : lang === "pt" ? "Fechar assistente" : "Cerrar asistente"
                  }
                >
                  <X size={19} />
                </button>
              </header>

              <div className="mga-chat__body">
                <div className="mga-chat__message">
                  <span className="mga-chat__message-label">Claude</span>
                  <div className="mga-chat__message-body">
                    <div className="mga-chat__content">
                      {currentNode.body && (
                        <div className="mga-chat__prose">
                          <p>{currentNode.body[lang]}</p>
                        </div>
                      )}

                      {!isLeaf && (
                        <div className="mga-chat__options">
                          {currentNode.children!.map((child) => {
                            const OptionIcon = child.icon ? OPTION_ICONS[child.icon] : null;
                            return (
                              <button
                                key={child.id}
                                type="button"
                                className="mga-chat__option"
                                onClick={() => goTo(child.id)}
                              >
                                <span className="mga-chat__option-label">
                                  {OptionIcon && <OptionIcon size={16} className="mga-chat__option-icon" />}
                                  {child.label[lang]}
                                </span>
                                <ArrowUpRight size={14} />
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {isLeaf && (
                        <button onClick={handleOpenContact} className="mga-chat__contact">
                          <ArrowUpRight size={16} />
                          <span>
                            {lang === "en" ? "Write to me directly" : lang === "pt" ? "Me escreva direto" : "Escribime directo"}
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {canGoBack && (
                <div className="mga-chat__composer">
                  <button type="button" className="mga-chat__back" onClick={goBack}>
                    <ArrowLeft size={16} />
                    {lang === "en" ? "Back to menu" : lang === "pt" ? "Voltar ao menu" : "Volver al menú"}
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        ref={triggerRef}
        onClick={isOpen ? () => closeAssistant("trigger") : openAssistant}
        className={`signal-assistant-trigger ${isOpen ? "is-open" : ""}`}
        aria-expanded={isOpen}
        aria-controls="mga-assistant-dialog"
        aria-label={
          isOpen
            ? lang === "en"
              ? "Close Claude assistant"
              : lang === "pt"
                ? "Fechar assistente de Claude"
                : "Cerrar asistente de Claude"
            : lang === "en"
              ? "Ask Claude"
              : lang === "pt"
                ? "Pergunte ao Claude"
                : "Preguntale a Claude"
        }
      >
        <span
          className={`signal-assistant-trigger__icon${isOpen ? "" : " signal-assistant-trigger__icon--claude"}`}
        >
          {isOpen ? (
            <X size={17} />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={CLAUDE_ICON_SRC} alt="" width={30} height={30} />
          )}
        </span>
        <span>
          {lang === "en" ? "Ask Claude" : lang === "pt" ? "Pergunte ao Claude" : "Preguntale a Claude"}
        </span>
      </button>
    </>
  );
}
