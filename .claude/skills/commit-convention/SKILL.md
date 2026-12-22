---
name: commit-convention
description: Define el formato obligatorio de los mensajes de commit de este
  repo (asunto + Por que/Para que/Donde). Usar siempre antes de crear
  cualquier commit en este repositorio, sin importar qué agente o persona lo
  haga, para que el historial acumule contexto real en vez de asuntos sueltos.
---
Antes de correr `git commit`, armá el mensaje con este formato:

```
<Asunto corto en modo imperativo, como ya usa este repo>

Por que: <motivo o problema que origina el cambio>
Para que: <objetivo o resultado que se busca>
Donde: <archivos/áreas tocadas, con ruta relativa>
```

Reglas:
1. El asunto va solo, sin punto final, en español, compatible con
   `git log --oneline` (ver `resources/ejemplo.md` para un caso real).
2. El cuerpo tiene exactamente las 3 líneas `Por que:` / `Para que:` /
   `Donde:`, en ese orden. No inventes motivos: si no sabés el "por qué" real,
   preguntale al usuario antes de commitear — no asumas.
3. Tope de 8 líneas totales (asunto + blank + cuerpo). Hasta 10 si el `Donde:`
   necesita listar varios archivos y amerita una línea extra — nunca más.
4. Aplica a cualquier commit de este repo, lo haga la sesión principal o
   cualquiera de los agentes definidos en `.claude/agents/`.
