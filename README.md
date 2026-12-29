<p align="center">
  <img src="apps/web/public/og.png" alt="EducacionIT Automatización con Claude" width="640" />
</p>

<p align="center">
  <a href="https://braiantroncoso.github.io/claude-automation/"><strong>Sitio en vivo</strong></a> ·
  <a href="apps/web/content/colaboradores/README.md">Sumate como colaborador</a> ·
  <a href="apps/web/content/proyectos-alumnos/README.md">Publicá tu proyecto</a>
</p>

<p align="center">
  <img src="https://github.com/BraianTroncoso/claude-automation/actions/workflows/deploy.yml/badge.svg" alt="Build & Deploy" />
  <img src="https://img.shields.io/badge/Next.js-16-black" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/idiomas-ES%20%C2%B7%20EN%20%C2%B7%20PT-4f6bff" alt="ES · EN · PT" />
</p>

# EducacionIT Automatización con Claude

Repo vivo de la clase de **Automatización con Claude** en EducacionIT. Cada clase suma algo nuevo: ejemplos, agentes, skills y features hechas por alumnos. La idea no es solo mirar el código — es forkearlo, romperlo, abrir un PR y aprender a usar Claude Code sobre un proyecto real, no sobre un tutorial de juguete.

Es un monorepo: el sitio del curso + dos sitios de clientes de ejemplo. Next.js 16, export estático, un único toolchain y lockfile para las tres apps.

## Qué hay para explorar

| | |
| --- | --- |
| <img src="data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjkxLjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS11c2VycyIKICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciCiAgd2lkdGg9IjE4IgogIGhlaWdodD0iMTgiCiAgdmlld0JveD0iMCAwIDI0IDI0IgogIGZpbGw9Im5vbmUiCiAgc3Ryb2tlPSIjOGI5NDllIgogIHN0cm9rZS13aWR0aD0iMiIKICBzdHJva2UtbGluZWNhcD0icm91bmQiCiAgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIKPgogIDxwYXRoIGQ9Ik0xNiAyMXYtMmE0IDQgMCAwIDAtNC00SDZhNCA0IDAgMCAwLTQgNHYyIiAvPgogIDxwYXRoIGQ9Ik0xNiAzLjEyOGE0IDQgMCAwIDEgMCA3Ljc0NCIgLz4KICA8cGF0aCBkPSJNMjIgMjF2LTJhNCA0IDAgMCAwLTMtMy44NyIgLz4KICA8Y2lyY2xlIGN4PSI5IiBjeT0iNyIgcj0iNCIgLz4KPC9zdmc+Cg==" width="18" height="18" alt="" /> [**/comunidad/**](https://braiantroncoso.github.io/claude-automation/comunidad/) | Quién aportó a este repo y qué construyó con Claude. |
| <img src="data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjkxLjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1ib3QiCiAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIxOCIKICBoZWlnaHQ9IjE4IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzhiOTQ5ZSIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTIgOFY0SDgiIC8+CiAgPHJlY3Qgd2lkdGg9IjE2IiBoZWlnaHQ9IjEyIiB4PSI0IiB5PSI4IiByeD0iMiIgLz4KICA8cGF0aCBkPSJNMiAxNGgyIiAvPgogIDxwYXRoIGQ9Ik0yMCAxNGgyIiAvPgogIDxwYXRoIGQ9Ik0xNSAxM3YyIiAvPgogIDxwYXRoIGQ9Ik05IDEzdjIiIC8+Cjwvc3ZnPgo=" width="18" height="18" alt="" /> [**/experto-ia/**](https://braiantroncoso.github.io/claude-automation/experto-ia/) | Wiki corta de tecnologías de IA — MCP, agentes, RAG, y la sección **Mundo Claude** (Claude Code, Claude en Chrome, Claude Desktop, Claude Meetings, Claude Duet). |
| <img src="data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjkxLjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1sYW5ndWFnZXMiCiAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIxOCIKICBoZWlnaHQ9IjE4IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzhiOTQ5ZSIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJtNSA4IDYgNiIgLz4KICA8cGF0aCBkPSJtNCAxNCA2LTYgMi0zIiAvPgogIDxwYXRoIGQ9Ik0yIDVoMTIiIC8+CiAgPHBhdGggZD0iTTcgMmgxIiAvPgogIDxwYXRoIGQ9Im0yMiAyMi01LTEwLTUgMTAiIC8+CiAgPHBhdGggZD0iTTE0IDE4aDYiIC8+Cjwvc3ZnPgo=" width="18" height="18" alt="" /> **ES · EN · PT** | Todo el sitio cambia de idioma con el selector del navbar. |

## Inicio rápido

```bash
nvm use
npm ci
npm run doctor
npm run dev
```

El sitio principal queda disponible en `http://localhost:3000`. Antes de entregar un cambio ejecutá `npm run check`.

## Sumate

Este repo crece con cada alumno que pasa por la clase. Dos formas simples de dejar tu huella:

- **Aparecé en `/comunidad/`** siguiendo la [plantilla de colaboradores](apps/web/content/colaboradores/README.md) — tu nombre, rol y 2-3 líneas sobre vos.
- **Mostrá lo que construiste** con la [plantilla de proyectos](apps/web/content/proyectos-alumnos/README.md) — tu propio repo o una feature que le sumaste a este.

Después corré `npm run check` y abrí el PR.

## Aplicaciones

| Workspace | Ruta | Destino |
| --- | --- | --- |
| `cv` | `apps/web/` | dominio principal |
| `neil-landing` | `apps/neil/` | `/neil-site/` |
| `elportugues-landing` | `apps/el-portugues/` | `/elportugues-site/` |

Comandos habituales:

```bash
npm run dev
npm run dev:neil
npm run dev:elportugues
npm run build:all
npm run deploy
```

## Mapa del repositorio

- `apps/`: código, contenido y assets públicos de cada sitio.
- `automation/n8n/`: workflows exportados y sus assets.
- `automation/clase-08/`: el mismo equipo de agentes hecho con [subagentes de Claude Code](automation/clase-08/subagentes/) y con [CrewAI](automation/clase-08/crewai/).
- `infra/sqlite/`: contenido del sitio (schema + datos), un único archivo SQLite compilado en build-time.
- `scripts/`: build, diagnóstico, verificaciones y utilidades.
- `docs/`: arquitectura, decisiones, runbooks, planes y material histórico.
- `.github/`: CI, deploy y convenciones de colaboración.

La guía operativa para agentes está en [AGENTS.md](AGENTS.md). La documentación durable comienza en [docs/index.md](docs/index.md).

## Configuración

Copiá el `.env.example` de la aplicación que vas a ejecutar a `.env.local`. No se versionan secretos. Las variables `NEXT_PUBLIC_*` se exponen al navegador y nunca deben contener credenciales privadas.

## Despliegue

GitHub Actions compila cada workspace, ensambla los tres exports y publica `gh-pages`. Cloudflare Pages puede usar `npm run deploy` con `_site/` como directorio de salida. Ver [docs/runbooks/deployment.md](docs/runbooks/deployment.md).

---

## Sobre el instructor

<img src="apps/web/public/images/colaboradores/braian-troncoso.webp" alt="Braian Troncoso" width="96" align="left" />

**Braian Troncoso.** Full Stack AI Engineer con más de 5 años de experiencia. Da esta clase en EducacionIT.

**[Conectemos en LinkedIn ↗](https://www.linkedin.com/in/braian-troncoso/)** · [GitHub](https://github.com/BraianTroncoso) · [dmeter.com.ar](https://dmeter.com.ar/)

<br clear="left" />
