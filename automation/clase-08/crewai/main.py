"""Un equipo de CrewAI que escribe una publicación de Instagram.

Se ejecuta con:  uv run main.py
"""

import os
import sys
from pathlib import Path

from dotenv import load_dotenv

CARPETA = Path(__file__).parent
load_dotenv(CARPETA / ".env")

from crewai import LLM, Agent, Crew, Process, Task  # noqa: E402
from crewai.project import CrewBase, agent, crew, task  # noqa: E402
from crewai.tools import tool  # noqa: E402

MODELO = os.getenv("MODELO", "gemini/gemini-3.8-flash")


# TOOLS: con qué trabajan. Esta herramienta deja leer la carpeta material/.
@tool("leer_material")
def leer_material() -> str:
    """Devuelve el brief y la guía de marca completos."""
    archivos = sorted((CARPETA / "material").glob("*.md"))
    return "\n\n".join(archivo.read_text(encoding="utf-8") for archivo in archivos)


# CREW: el equipo. Junta a los agentes de agentes.yaml con las tareas de tareas.yaml.
@CrewBase
class EquipoDeContenido:
    agents_config = str(CARPETA / "agentes.yaml")
    tasks_config = str(CARPETA / "tareas.yaml")

    @agent
    def investigador(self) -> Agent:
        return Agent(
            config=self.agents_config["investigador"],
            tools=[leer_material],
            llm=LLM(model=MODELO),
        )

    @agent
    def redactor(self) -> Agent:
        return Agent(config=self.agents_config["redactor"], llm=LLM(model=MODELO))

    @agent
    def editor(self) -> Agent:
        return Agent(config=self.agents_config["editor"], llm=LLM(model=MODELO))

    @task
    def investigar(self) -> Task:
        return Task(config=self.tasks_config["investigar"])

    @task
    def escribir(self) -> Task:
        return Task(config=self.tasks_config["escribir"])

    @task
    def editar(self) -> Task:
        return Task(
            config=self.tasks_config["editar"],
            output_file="salida/publicacion.md",
        )

    @crew
    def crew(self) -> Crew:
        return Crew(
            agents=self.agents,
            tasks=self.tasks,
            process=Process.sequential,  # uno después del otro
            verbose=True,  # muestra en pantalla qué hace cada agente
            tracing=False,  # no envía el detalle de la ejecución a CrewAI
        )


def main() -> None:
    clave = "GROQ_API_KEY" if MODELO.startswith("groq/") else "GEMINI_API_KEY"
    if not os.getenv(clave):
        sys.exit(f"Falta {clave}. Copiá .env.example como .env y pegá tu clave ahí.")

    os.chdir(CARPETA)
    resultado = EquipoDeContenido().crew().kickoff()
    print("\n===== PUBLICACIÓN FINAL =====\n")
    print(resultado.raw)
    print("\nGuardada en salida/publicacion.md")


if __name__ == "__main__":
    main()
