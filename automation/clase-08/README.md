# Clase 8: un mismo equipo, armado de dos formas

Acá hay dos ejemplos que hacen **exactamente el mismo trabajo**: escribir la publicación de
Instagram de Casa Arcilla (un taller de cerámica ficticio) a partir de un brief y una guía de marca.

| Carpeta | Con qué está hecho | Qué necesitás |
| --- | --- | --- |
| [`subagentes/`](subagentes/) | Subagentes de Claude Code | Claude Code |
| [`crewai/`](crewai/) | CrewAI, un framework de Python | `uv` y una API key gratuita |

En los dos trabajan los mismos tres roles, en este orden:

**investigador** (junta los datos) → **redactor** (escribe) → **editor** (controla)

## En qué se parecen y en qué no

| | Subagentes de Claude Code | CrewAI |
| --- | --- | --- |
| Quién lo hace | Anthropic | CrewAI, una empresa independiente |
| Dónde se define cada rol | Un archivo por rol en `.claude/agents/` | Todos juntos en `agentes.yaml` |
| Quién reparte el trabajo | Claude, según lo que le pedís | El orden que dejaste escrito en `tareas.yaml` |
| Qué hace el editor si algo está mal | Lo devuelve al redactor | Lo corrige él mismo |
| Qué hay que mantener | Archivos de texto | Archivos de texto, código y dependencias |

Los 5 patrones de agentes los describió Anthropic. CrewAI no es de Anthropic: es una de las
herramientas con las que se pueden armar. Este equipo usa dos de esos patrones:

- **Prompt chaining** (en cadena): lo que entrega uno es lo que recibe el siguiente.
- **Evaluator-optimizer** (uno hace, otro evalúa): el editor controla lo que escribió el redactor.
  Con subagentes se ve completo, porque el texto vuelve al redactor. En la versión de CrewAI está
  simplificado: hay una sola revisión, sin ida y vuelta.

## La pregunta para elegir

¿Vas a reutilizar este equipo muchas veces, o es de una sola vez? Si es de una sola vez, sumar un
framework es sumar una dependencia que después hay que mantener.

## Qué mirar en la demo

El brief tiene dos trampas puestas a propósito:

1. Pide "¡¡ÚLTIMOS LUGARES, NO TE LO PIERDAS!!" en mayúsculas, y la guía de marca lo prohíbe.
2. Dice que arranca "el primer sábado del mes que viene", sin fecha exacta. Nadie debería inventarla.
