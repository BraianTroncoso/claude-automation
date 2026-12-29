# Ejemplo 2: el mismo equipo con CrewAI

CrewAI es un framework (una base de código ya armada) para crear equipos de agentes en Python. Es
de una empresa independiente, no de Anthropic, y funciona con modelos de distintas marcas. Acá usa
Gemini o Groq, que tienen un plan gratuito.

## Las cuatro piezas y dónde verlas

| Pieza | Pregunta | Archivo |
| --- | --- | --- |
| Agents | ¿Quiénes son? | `agentes.yaml` |
| Tasks | ¿Qué hace cada uno? | `tareas.yaml` |
| Tools | ¿Con qué trabajan? | `main.py`, función `leer_material` |
| Crew | ¿Cómo se arma el equipo? | `main.py`, clase `EquipoDeContenido` |

De cada agente se define `role` (su puesto), `goal` (qué busca) y `backstory` (cómo trabaja). No es
decoración: son las instrucciones que recibe el modelo.

## Cómo probarlo

1. Instalá `uv`, que descarga Python y todo lo necesario. En Windows, desde PowerShell:

   ```powershell
   powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
   ```

   En Mac o Linux:

   ```bash
   curl -LsSf https://astral.sh/uv/install.sh | sh
   ```

   Cerrá la terminal y volvé a abrirla.

2. Entrá a esta carpeta y creá tu archivo de claves:

   ```bash
   cd automation/clase-08/crewai
   cp .env.example .env
   ```

3. Sacá una clave gratuita en <https://aistudio.google.com/apikey> y pegala en `.env`, después de
   `GEMINI_API_KEY=`. No la compartas ni la subas a GitHub.

4. Ejecutalo:

   ```bash
   uv run main.py
   ```

   La primera vez tarda más, porque descarga las dependencias.

En pantalla vas a ver trabajar a cada agente. El resultado queda en `salida/publicacion.md`.

## Para jugar

- Cambiá el `backstory` del redactor en `agentes.yaml` y volvé a ejecutar.
- Cambiá `material/brief.md` por un brief tuyo.

## Si algo falla

- **"Falta GEMINI_API_KEY"**: no existe el archivo `.env` o la clave quedó vacía.
- **Error 429**: llegaste al límite del plan gratuito. Esperá un minuto o pasá a Groq (opción B de
  `.env.example`).

Documentación oficial: <https://docs.crewai.com>
