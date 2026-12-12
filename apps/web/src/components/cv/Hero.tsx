"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { localizePath } from "@/lib/i18n-routes";
import { events } from "@/lib/gtag";

/**
 * next/image doesn't prefix a manual `/public`-rooted src with basePath
 * when `images.unoptimized` is set (required for static export) — see
 * apps/web/next.config.js. Same pattern as AIAssistant.tsx.
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const SMARTWAY_LOGO_DARK_BG = `${BASE_PATH}/images/logos/smartway-white.webp`;
const SMARTWAY_LOGO_LIGHT_BG = `${BASE_PATH}/images/logos/smartway.webp`;

export default function Hero() {
  const { lang } = useLanguage();
  const es = lang === "es";

  return (
    <>
      <section
        className="mga-founder-hero mga-container"
        aria-labelledby="portfolio-title"
      >
        <div>
          <span className="mga-kicker">
            Braian Troncoso / {es ? "Sobre mí" : "About me"}
          </span>
          <h1 id="portfolio-title">
            Braian Troncoso
            <br />
            <em>{es ? "Agentes con Claude." : "Agents with Claude."}</em>
          </h1>
          <p className="mga-founder-hero__role">
            {es ? "Forward Deployed Engineer & Full Stack Developer" : "Forward Deployed Engineer & Full Stack Developer"}
          </p>
          <a
            href="https://www.smartway.com.ar/"
            target="_blank"
            rel="noopener noreferrer"
            className="mga-founder-hero__employer"
          >
            <span>at</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={SMARTWAY_LOGO_DARK_BG}
              alt="Smartway"
              width={113}
              height={28}
              className="mga-founder-hero__employer-logo--dark"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={SMARTWAY_LOGO_LIGHT_BG}
              alt="Smartway"
              width={113}
              height={28}
              className="mga-founder-hero__employer-logo--light"
            />
          </a>
          <p className="mga-founder-hero__lead">
            {es
              ? "Construyo sistemas de IA agéntica, doy la clase de Automatización con Claude en EducacionIT, y ayudo a otros equipos de desarrollo a adoptar la IA de forma crítica y con buenas prácticas."
              : "I build agentic AI systems, teach the Automation with Claude class at EducacionIT, and help other dev teams adopt AI critically, with good practices."}
          </p>
          <div className="mga-founder-hero__actions">
            <Link
              href={localizePath("/", lang)}
              className="mga-button mga-button--lime"
              onClick={() => events.consultingClick()}
            >
              {es ? "Conocé la clase" : "Explore the class"}
              <ArrowUpRight size={18} />
            </Link>
          </div>
          <div
            className="signal-social-links"
            aria-label={es ? "Perfiles profesionales" : "Professional profiles"}
          >
            <a
              href="https://www.linkedin.com/in/braian-troncoso/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
            <a
              href="https://github.com/BraianTroncoso"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={16} />
              GitHub
            </a>
            <a href="mailto:troncosobraianaxel@gmail.com">
              <Mail size={16} />
              Email
            </a>
          </div>
          <dl className="mga-founder-facts">
            <div>
              <dt>{es ? "Foco" : "Focus"}</dt>
              <dd>{es ? "Agentes, MCP y producto" : "Agents, MCP & product"}</dd>
            </div>
            <div>
              <dt>{es ? "Base" : "Based in"}</dt>
              <dd>Argentina · Brasil · {es ? "Remoto" : "Remote"}</dd>
            </div>
          </dl>
        </div>
      </section>
      <nav
        className="mga-section-nav mga-container"
        aria-label={es ? "Secciones del portfolio" : "Portfolio sections"}
      >
        <a href="#about">{es ? "Perfil" : "Profile"}</a>
        <a href="#projects">{es ? "Proyectos" : "Projects"}</a>
        <a href="#contact">{es ? "Contacto" : "Contact"}</a>
      </nav>
    </>
  );
}
