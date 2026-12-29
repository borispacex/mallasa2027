---
name: impeccable
description: Checklist de pulido UI/UX para React + Tailwind CSS: consistencia de espaciado, alineación óptica, estados completos de interfaz, accesibilidad AA/AAA y responsividad real.
---

# Impeccable — Pulido UI/UX y Consistencia de Producción

Usa este checklist en cada componente UI que crees o edites en `src/`. Ningún componente está terminado hasta cumplir cada bloque.

## 1. Consistencia en escala de espaciado
- Usa estrictamente la **escala de 4 px / 8 px** de Tailwind (`gap-2`, `gap-4`, `gap-6`, `p-4`, `p-6`, `p-8`); evita valores arbitrarios innecesarios (`p-[13px]`, `mt-[19px]`).
- **Regla de contención:** el padding interno de una tarjeta o botón debe ser menor o igual al espacio que lo separa de los elementos externos.
- **Radios anidados coherentes:** si una tarjeta exterior usa `rounded-3xl` (`24px`) con `p-2` (`8px`), el elemento interior debe usar `rounded-2xl` (`16px`), nunca el mismo radio que la envoltura.

## 2. Alineación óptica y micro-detalles
- Alinea íconos y texto con `inline-flex items-center gap-2` y corrige desvíos ópticos (ej. triángulos de *play* ligeramente desplazados a la derecha, fechas/contadores con `tabular-nums`).
- Mantén el mismo `line-height` y alineación base en filas de botones, metadatos y barras de navegación.
- Verifica que ninguna imagen se distorsione (`object-cover` o `object-contain` explícito) ni recorte rostros o logos importantes.
- Usa `min-w-0` en hijos de contenedores `flex` / `grid` para evitar desbordamientos de texto largo.

## 3. Estados completos de interacción
Todo elemento interactivo y vista de datos debe contemplar sus estados reales:
- **`default`**: jerarquía clara y contraste suficiente.
- **`hover`**: feedback limpio (restringido a `@media (hover: hover) and (pointer: fine)` para evitar *sticky hover* en celulares).
- **`focus-visible`**: anillo visible de alto contraste (`focus-visible:outline-2 focus-visible:outline-offset-2`), nunca `outline-none` sin reemplazo.
- **`active`**: respuesta táctil inmediata al presionar.
- **`disabled`**: opacidad reducida, `cursor-not-allowed`, sin hover ni click efectivo.
- **`loading` / `empty` / `error`**: placeholders limpios (skeleton o poster de imagen/video para evitar flashes en negro), estados vacíos bien redactados y manejo seguro cuando faltan datos opcionales.

## 4. Accesibilidad (WCAG AA / AAA)
- **Contraste:** mínimo **4.5:1** para texto normal y **3:1** para texto grande o controles UI (apunta a AAA en textos de lectura principal).
- **HTML semántico:** usa `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<button type="button">` para acciones y `<a href>` para navegación.
- **Teclado y lectores de pantalla:** orden lógico de tabulación, cierre de modales con `Escape`, `aria-label` en botones solo-ícono y `aria-hidden="true"` en elementos decorativos.
- **Área táctil móvil:** mínimo `44×44 px` (`size-11` o padding equivalente) en botones y controles tocables.

## 5. Responsividad real (Mobile-First)
- Diseña primero para **375 px** (celular), luego escala progresivamente en `sm:`, `md:` (768 px) y `lg:` (1024 px / 1366 px).
- Usa `svh` / `dvh` en pantallas completas móviles en lugar de `100vh` (evita saltos con la barra de direcciones de iOS Safari y Chrome).
- Garantiza **cero scroll horizontal accidental** (`overflow-x-hidden` solo como resguardo, nunca para ocultar un layout roto).
