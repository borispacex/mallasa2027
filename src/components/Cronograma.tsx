import { useRef, useState } from 'react'
import type { Evento } from '../types'
import { diaCorto, diaLargo, minutos } from '../lib/fecha'
import { gsap, useAnimacionScroll } from '../lib/animacion'
import { Cinta, Icono, Seccion } from './ui'
import textos from '../data/textos.json'

/**
 * Celular: pestañas por día. Desktop: todos los días en columnas.
 * El día de la semana se calcula desde la fecha, así nunca queda desfasado.
 */
export function Cronograma({ evento }: { evento: Evento }) {
  const dias = evento.cronograma
  const hoy = new Date().toISOString().slice(0, 10)
  const inicial = Math.max(0, dias.findIndex((d) => d.dia === hoy))
  const [activo, setActivo] = useState(inicial)
  const gridRef = useRef<HTMLDivElement>(null)
  const nombreLugar = (id?: string) => evento.lugares.find((l) => l.id === id)?.nombre ?? id

  useAnimacionScroll(gridRef, () => {
    const el = gridRef.current
    if (!el) return
    gsap.from('.dia-card', {
      opacity: 0,
      y: 44,
      rotateX: 12,
      transformPerspective: 900,
      duration: 0.75,
      ease: 'power3.out',
      stagger: 0.14,
      scrollTrigger: { trigger: el, start: 'top 84%', once: true },
    })
  })

  const columnas = dias.length >= 3 ? 'lg:grid-cols-3' : dias.length === 2 ? 'lg:grid-cols-2' : ''

  return (
    <Seccion id="cronograma" ancho="max-w-6xl">
      <Cinta>{textos.cronograma.titulo}</Cinta>

      <div role="tablist" className="mb-6 flex justify-center gap-2 lg:hidden">
        {dias.map((d, i) => (
          <button
            key={d.dia}
            role="tab"
            aria-selected={i === activo}
            onClick={() => setActivo(i)}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${
              i === activo ? 'bg-oro text-[#3a2300] shadow-lg' : 'bg-white/10 text-white ring-1 ring-white/30'
            }`}
          >
            {diaCorto(d.dia)}
          </button>
        ))}
      </div>

      <div ref={gridRef} className={`escena-3d grid gap-6 ${columnas}`}>
        {dias.map((d, i) => (
          <div key={d.dia} className={`dia-card will-change-transform ${i === activo ? 'block' : 'hidden'} lg:block`}>
            <article className="h-full overflow-hidden rounded-3xl bg-gradient-to-b from-celeste to-[color-mix(in_srgb,var(--c-celeste)_70%,var(--c-fondo))] shadow-2xl ring-2 ring-white/40">
              <header className="border-b border-white/25 px-6 pt-6 pb-4">
                <p className="font-titulo text-2xl text-oro drop-shadow">{diaLargo(d.dia)}</p>
                {d.titulo && <p className="text-sm font-bold tracking-widest text-white/85 uppercase">{d.titulo}</p>}
              </header>
              <ol className="relative space-y-5 px-6 py-6">
                <span aria-hidden className="absolute top-8 bottom-8 left-[2.85rem] w-0.5 bg-white/30" />
                {[...d.actividades]
                  .sort((a, b) => minutos(a.hora) - minutos(b.hora))
                  .map((a, j) => (
                    <li key={j} className="relative flex gap-4">
                      <span className="relative z-10 shrink-0 self-start rounded-lg bg-oro px-2 py-1 font-titulo text-sm text-[#3a2300] shadow tabular-nums">
                        {a.hora}
                      </span>
                      <div className="text-white">
                        <p className="leading-snug font-semibold">{a.actividad}</p>
                        {a.lugar && (
                          <p className="mt-1 inline-flex items-center gap-1 text-sm text-white/80">
                            <Icono nombre="ubicacion" className="size-4" />
                            {nombreLugar(a.lugar)}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
              </ol>
            </article>
          </div>
        ))}
      </div>
    </Seccion>
  )
}
