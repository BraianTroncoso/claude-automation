'use client';

import { useLanguage } from '@/contexts/LanguageContext';

/**
 * next/image doesn't prefix a manual `/public`-rooted src with basePath
 * when `images.unoptimized` is set (required for static export) — see
 * apps/web/next.config.js. Same pattern as Hero.tsx.
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const DMETER_LOGO_DARK_BG = `${BASE_PATH}/images/logos/dmeter-white.png`;
const DMETER_LOGO_LIGHT_BG = `${BASE_PATH}/images/logos/dmeter-black.png`;

/**
 * Deliberately low-key: a question and a link, not a pitch. Braian doesn't
 * want this reading as a second job competing with his day-to-day work, so
 * no process, no tagline, no heavy section heading like the chapters above.
 */
export default function Dmeter() {
  const { lang } = useLanguage();
  const es = lang === 'es';
  const pt = lang === 'pt';

  return (
    <section id="dmeter" data-section="dmeter" className="signal-portfolio-chapter signal-dmeter-v2">
      <div className="signal-dmeter-v2__row">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={DMETER_LOGO_DARK_BG} alt="Dmeter" className="signal-dmeter-v2__logo signal-dmeter-v2__logo--dark" width={40} height={40} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={DMETER_LOGO_LIGHT_BG} alt="Dmeter" className="signal-dmeter-v2__logo signal-dmeter-v2__logo--light" width={40} height={40} />
        <p className="signal-dmeter-v2__text">
          {es
            ? '¿Ya nos conocías? Fuera de la clase (y del trabajo), con 4 amigos armamos Dmeter. '
            : pt
              ? 'Já nos conhecia? Fora da aula (e do trabalho), com 4 amigos montamos a Dmeter. '
              : 'Already know us? Outside the class (and my day job), 4 friends and I started Dmeter. '}
          <a href="https://dmeter.com.ar/" target="_blank" rel="noopener noreferrer">
            {es
              ? '¿Necesitás un equipo para un desarrollo complejo?'
              : pt
                ? 'Precisa de um time para um desenvolvimento complexo?'
                : 'Need a team for a complex build?'}
            {' ↗'}
          </a>
        </p>
      </div>
    </section>
  );
}
