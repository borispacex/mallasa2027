---
name: taste-skill
description: Dirección de arte, tipografía expresiva, jerarquía visual estricta, uso intencional del espacio negativo y prohibición de diseños genéricos de IA en interfaces React + Tailwind CSS.
---

# Taste Skill — Dirección de Arte y Criterio Visual

Aplica esta skill antes de diseñar o refactorizar cualquier pantalla o componente en React + Tailwind CSS. El objetivo es que la interfaz tenga identidad propia, intención editorial y cero apariencia de "plantilla genérica de IA".

## 1. Dirección de arte con intención
- Define **una atmósfera clara** (paleta base, temperatura de color, materialidad) antes de escribir JSX.
- Usa **una paleta sobria y coherente**: 1 color de fondo dominante (con 2–3 escalones de profundidad), 1 color de superficie, 1 color de texto principal (+ variantes de opacidad) y **máximo 1–2 acentos** reservados para acciones y jerarquía real.
- Respeta siempre los tokens del tema (`--c-*`, `--f-*` o `@theme` en Tailwind v4); nunca introduzcas colores arbitrarios desconectados del sistema.

## 2. Tipografía expresiva y jerarquía estricta
- **Un solo punto focal por pantallazo (viewport):** el ojo debe saber al instante qué leer primero, segundo y tercero.
- Combina como máximo **2 familias tipográficas con contraste real** (por ejemplo, una *serif* editorial o *display* con carácter para títulos + una *sans-serif* geométrica/humanista para lectura e interfaz).
- Usa **escala tipográfica deliberada** (`clamp(...)`, `leading-tight` en encabezados grandes, `leading-relaxed` en párrafos largos) y `tracking` amplio solo en micro-etiquetas en mayúsculas (`text-[11px] uppercase tracking-[0.2em]`).
- Evita textos planos sin ritmo: alterna peso, tamaño, cursiva editorial y opacidad (`text-white`, `text-white/80`, `text-white/60`) en lugar de llenar todo de cajas y bordes.

## 3. Espacio en blanco (espacio negativo) intencional
- El espacio vacío es un elemento de diseño, no espacio desperdiciado. Deja que las secciones respiren (`py-16 md:py-24`) y separa bloques por proximidad antes de recurrir a líneas o contenedores.
- Limita el ancho de lectura de párrafos (`max-w-prose` o `max-w-2xl`) para evitar líneas interminables en escritorio.
- Agrupa elementos relacionados más cerca entre sí que respecto a otros grupos (ley de proximidad).

## 4. Prohibiciones absolutas (Anti-"AI Slop")
- **NO** uses degradados clichés (púrpura-cian neón, arcoíris sin motivo o fondos saturados planos sin profundidad).
- **NO** apiles sombras pesadas y borrosas (`shadow-2xl` negro puro en cada tarjeta). Prefiere sombras multicapa suaves, bordes translúcidos de `1px` (`border-white/15`) y contraste de superficie.
- **NO** abuses de bordes gruesos (`border-4`, `ring-4`) ni encierres cada párrafo o ícono dentro de una caja redundante.
- **NO** uses *glassmorphism* indiscriminadamente sobre fondos caóticos donde comprometa la legibilidad; úsalo con contraste controlado y propósito.
- **NO** recicles layouts genéricos de "3 tarjetas iguales con ícono en círculo arriba" si el contenido merece una composición editorial más expresiva.
- **NO** sacrifiques claridad por adorno: si un efecto visual no refuerza la emoción o la comprensión, elimínalo.
