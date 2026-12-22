# Ejercicio: reglas de negocio en un CLAUDE.md

Hands-on 1 de la Clase 5 del curso "Automatización con Claude", resuelto por **Enzo Santoni**
([@EnzoSantoni](https://github.com/EnzoSantoni)).

La consigna pedía declarar reglas de negocio de ejemplo en formato CLAUDE.md: cómo correr
tests, cómo tratar el tipado estricto, qué carpetas proteger, cómo manejar migraciones y
qué convención seguir en los mensajes de commit. Este archivo es el resultado del ejercicio,
no una regla viva de este repositorio — el `CLAUDE.md` real del repo vive en la raíz y no se
modifica para incorporar ejercicios de alumnos.

## Lo que escribió Enzo

- Tests: correr con `npm run test:unit`. Nunca usar `npm test` a secas.
- TypeScript en modo strict: prohibido `any`. Si el tipo no se conoce, usar `unknown` y validarlo.
- `legacy/`: no editar, mover ni borrar nada ahí. Si una tarea lo requiere, frenar y avisar.
- `migrations/`: se pueden escribir, pero nunca aplicar sin revisión humana explícita. Pedirla antes.
- Commits: el mensaje no puede superar las 8 líneas (título incluido).
