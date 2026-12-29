---
name: emil-kowalski-design
description: Principios de micro-interacciones y movimiento con propósito en React + CSS/Tailwind: curvas naturales, duraciones cortas (150ms–300ms), propiedades GPU, feedback táctil y prefers-reduced-motion.
---

# Emil Kowalski Design — Movimiento con Propósito y Artesanía

La animación en una interfaz debe sentirse **rápida, natural e invisible**: ayuda al usuario a entender qué ocurrió, de dónde viene un elemento y que el sistema respondió al instante.

## 1. Movimiento con propósito (nunca decorativo en exceso)
- Anima solo cuando aporte **continuidad espacial, jerarquía o confirmación** (abrir un modal, cambiar de pestaña, revelar una sección, confirmar una pulsación).
- Si una animación hace esperar al usuario para leer o hacer clic, es demasiado lenta: recórtala o elimínala.
- Prioriza transiciones **interrumpibles**: si el usuario cambia de estado a mitad de una animación, el CSS/spring debe redirigirse con suavidad sin saltos.

## 2. Curvas de aceleración naturales
- **Nunca uses `linear`** para movimiento UI (solo aceptable en rotaciones continuas o barras de progreso ligadas al tiempo/scroll).
- **Entradas y revelados (`ease-out` fuerte):** `cubic-bezier(0.22, 1, 0.36, 1)` o `cubic-bezier(0.23, 1, 0.32, 1)` — arranca rápido y aterriza con suavidad.
- **Cambios de posición en pantalla (`ease-in-out`):** `cubic-bezier(0.77, 0, 0.175, 1)` para desplazamientos simétricos (puertas, drawers, tabs).
- **Springs** (en librerías físicas o CSS): ideales para gestos, arrastres y micro-rebotes muy sutiles (sin exceso de rebote caricaturesco).

## 3. Tiempos cortos y precisos
- **Micro-interacciones** (hover, focus, press, toggles, tooltips): **`150ms – 200ms`**.
- **Modales, drawers, popovers y cambios de vista:** **`200ms – 300ms`**.
- **Salidas ligeramente más rápidas que entradas** (ej. entrar en `240ms`, salir en `180ms`) para mantener sensación de agilidad.
- En listas con `stagger`, usa retrasos mínimos (`40ms – 80ms` por ítem) y tope total corto para que los últimos elementos no tarden en aparecer.

## 4. Rendimiento: solo propiedades GPU
- Anima exclusivamente **`transform`** (`translate3d`, `scale`, `rotate`) y **`opacity`** (y `clip-path` cuando sea necesario).
- **Nunca animes** propiedades que disparen *layout* o *paint*: `width`, `height`, `top`, `left`, `margin`, `padding`, `border-width`.
- Aplica `will-change: transform` solo en elementos que realmente se animan de forma continua o con scroll, sin abusar en toda la página.

## 5. Feedback táctil sutil
- **Botones:** ligera compresión al presionar (`active:scale-[0.97]`) y elevación sutil en hover solo en dispositivos con puntero fino (`@media (hover: hover) and (pointer: fine)`).
- **Modales y diálogos:** entrada combinando `opacity: 0 → 1` y `scale(0.95) translateY(8px) → scale(1) translateY(0)` (evita escalas extremas desde `0`).
- **Listas y tarjetas:** desplazamientos cortos (`12px – 24px`) en lugar de recorridos largos que marean en móvil.

## 6. Accesibilidad obligatoria: `prefers-reduced-motion`
- Toda animación, parallax o transición de movimiento debe incluir un bloque `@media (prefers-reduced-motion: reduce)` (o `gsap.matchMedia()`).
- En modo de movimiento reducido: desactiva traslaciones, rotaciones, parallax y partículas; conserva solo cambios instantáneos o un `opacity` suave (`150ms – 200ms`).
