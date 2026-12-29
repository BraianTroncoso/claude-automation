# Ejemplo 1: subagentes de Claude Code

Tres subagentes que trabajan en equipo. Cada uno es un archivo de texto dentro de
`.claude/agents/` (la carpeta donde Claude Code busca los subagentes de un proyecto).

```
subagentes/
├── .claude/agents/
│   ├── investigador.md   junta los datos (solo puede leer)
│   ├── redactor.md       escribe (puede leer y crear archivos)
│   └── editor.md         controla (solo puede leer)
├── material/             el brief y la guía de marca
└── salida/               acá aparece la publicación
```

## Cómo probarlo

1. Abrí una terminal en esta carpeta y entrá a Claude Code:

   ```bash
   cd automation/clase-08/subagentes
   claude
   ```

2. Pegá este pedido:

   ```
   Armá la publicación del nuevo turno de Torno inicial con el equipo de subagentes:
   1. El investigador lee la carpeta material/ y arma la ficha.
   2. El redactor escribe la publicación con esa ficha.
   3. El editor la controla.
   Si el editor dice PARA CORREGIR, pasale las observaciones al redactor y volvé a
   controlar, dos veces como máximo.
   Al final mostrame el texto y contame qué hizo cada uno.
   ```

3. Cuando el redactor quiera guardar el archivo, Claude Code puede pedirte permiso. Aceptalo.

El resultado queda en `salida/publicacion.md`.

## Cómo es un subagente por dentro

Abrí `editor.md`. Arriba, entre las líneas `---`, está la configuración:

- `name`: cómo se llama.
- `description`: cuándo usarlo. Claude la lee para decidir a quién le pasa el trabajo.
- `tools`: qué puede hacer. El editor solo tiene `Read`, así que no puede modificar el texto.
- `model`: qué modelo usa. El investigador usa uno más liviano porque su tarea es simple.

Abajo están las instrucciones, escritas como se las darías a una persona.

## Para jugar

- Llamá a uno solo: `@agent-editor controlá salida/publicacion.md`
- Agregá "ÚLTIMOS LUGARES" a mano en `salida/publicacion.md` y pedile al editor que lo controle.
- Cambiá el brief por uno tuyo y repetí el pedido.

Si Claude no encuentra a los subagentes, fijate que lo hayas abierto desde esta carpeta. Vas a ver
también los agentes generales del repo: es normal, Claude Code los suma desde las carpetas de arriba.

Documentación oficial: <https://code.claude.com/docs/en/sub-agents>
