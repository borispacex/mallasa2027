# Skills de diseño y animación

Notas para este y otros proyectos. Revisado el 3 de diciembre de 2026.

Una *skill* es un conjunto de instrucciones que Claude Code sigue. Algunas traen scripts que se
ejecutan en tu PC: **revisa el contenido antes de instalar** y usa solo el repositorio original.

## Instaladas (globales, en `~/.claude/skills/`)
Solo instrucciones, sin scripts que se ejecuten solos. Sirven en cualquier proyecto.
Se ven al abrir una sesión nueva de Claude Code.

| Skill | Para qué | Origen | Instalar en otra PC |
|---|---|---|---|
| `frontend-design` | Dirección visual propia, sin diseños genéricos | [anthropics/skills](https://github.com/anthropics/skills) | `npx skills add anthropics/skills@frontend-design -g -y` |
| `emil-design-eng` | Pulido de interfaz y animaciones (Emil Kowalski) | [emilkowalski/skills](https://github.com/emilkowalski/skills) | `npx skills add emilkowalski/skills --skill emil-design-eng -g -y` |
| `review-animations` | Revisar animaciones (se llama a mano: `/review-animations`) | mismo repositorio | `npx skills add emilkowalski/skills --skill review-animations -g -y` |
| `motion-design` | Tiempos, curvas y coreografía de animación | [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) | `npx skills add LottieFiles/motion-design-skill --skill motion-design -g -y` |
| `find-skills` | Buscar skills (ya estaba) | [vercel-labs/skills](https://github.com/vercel-labs/skills) | `npx skills add vercel-labs/skills --skill find-skills -g -y` |

Ojo: es `vercel-labs`, no `vercer-labs`. Un nombre mal escrito puede llevar a un repositorio falso.

## Útiles, pero ejecutan código (no instaladas todavía)
| Skill | Para qué | Qué ejecuta | Instalar |
|---|---|---|---|
| [Impeccable](https://github.com/pbakaus/impeccable) | Diseñar, criticar y pulir (`/impeccable audit`, `polish`) | En el primer uso descarga un programa desde GitHub y lo ejecuta | `npx skills add pbakaus/impeccable --skill impeccable -g` |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | Webs de nivel premium, con referencias | Declara un *hook* que ejecuta un script al terminar cada respuesta; pesa unos 36 MB | `npx skills add Leonxlnx/taste-skill -g` |
| [Design DNA](https://github.com/zanwei/design-dna) | Copiar el estilo de capturas o webs de ejemplo | Scripts locales para medir colores | `npx skills add zanwei/design-dna -g` |

## Para otros proyectos
| Skill o herramienta | Cuándo conviene | Origen |
|---|---|---|
| GSAP (oficial) | Animaciones complejas ligadas al scroll. Aquí basta CSS | [greensock/gsap-skills](https://github.com/greensock/gsap-skills) |
| Three.js | Escenas 3D. Aquí no hay 3D y pesaría en celulares | [CloudAI-X/threejs-skills](https://github.com/cloudai-x/threejs-skills) |
| Genjutsu | Animación creativa; se parece a las ya instaladas | [AThevon/genjutsu](https://github.com/AThevon/genjutsu) |
| Figma (plugin oficial) | Pasar diseños de Figma a código. Pide iniciar sesión | `claude plugin install figma@claude-plugins-official` y luego `/mcp` |
| Playwright CLI | Pruebas automáticas en navegador | [microsoft/playwright-cli](https://github.com/microsoft/playwright-cli) |

## Cómo usarlas
Pide en palabras simples, o nombra la skill:
- "Usa frontend-design para mejorar la portada."
- "Con motion-design, anima las tarjetas de los grupos."
- "/review-animations"

Skills propias de este proyecto (`.claude/skills/`): `invitacion-digital` e `invitacion-preste`.
Canva está conectado como conector de claude.ai, no como skill.
