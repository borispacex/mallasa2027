# Instrucciones del Proyecto (`mallasa2027`)

Aplicación web frontend construida con **React + TypeScript + Vite + Tailwind CSS v4** (ver también `CLAUDE.md` para detalles de contenido y scripts).

## Design Skills obligatorias para UI/UX

En **cualquier tarea de creación, rediseño o edición de componentes UI o estilos en `src/`**, antes de escribir o modificar código debes consultar y aplicar estas tres skills del proyecto:

1. **Dirección de arte y criterio visual:** `.agent/skills/taste-skill/SKILL.md`
2. **Pulido UI/UX, estados, accesibilidad y responsividad:** `.agent/skills/impeccable/SKILL.md`
3. **Micro-interacciones y movimiento con propósito:** `.agent/skills/emil-kowalski-design/SKILL.md`

## Reglas de verificación

- Mantener intactos los textos y estructura de datos en `src/data/evento.json` salvo que el usuario pida cambiarlos explícitamente.
- Antes de dar por terminada cualquier modificación, ejecutar:
  - `npm run validar`
  - `npm run build`
- Verificar siempre el diseño en **375 px (móvil)** y **1366 px (escritorio)**, respetando `prefers-reduced-motion`.
