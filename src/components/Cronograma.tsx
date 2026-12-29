import { useRef, useState } from 'react'
import type { Evento } from '../types'
import { diaCorto, diaLargo, minutos } from '../lib/fecha'
import { gsap, useAnimacionScroll } from '../lib/animacion'
import { Cinta, Icono, Seccion } from './ui'
import textos from '../data/textos.json'

/**
 * Celular: pestañas tipo selector segmentado por día. Desktop: todos los días en columnas.
 * Encabezado inspirado en las medallas de fecha de la invitación física.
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
      y: 24,
      rotateX: 8,
      transformPerspective: 900,
      duration: 0.55,
      ease: 'power3.out',
      stagger: 0.08,
      scrollTrigger: { trigger: el, start: 'top 86%', once: true },
    })
  })

  const columnas = dias.length >= 3 ? 'lg:grid-cols-3' : dias.length === 2 ? 'lg:grid-cols-2' : ''

  return (
    <Seccion id="cronograma" ancho="max-w-6xl">
      <Cinta subtitulo="Programa oficial">{textos.cronograma.titulo}</Cinta>

      {/* Pestañas segmentadas para móvil (>= 44px táctil) */}
      <div className="mb-7 flex justify-center lg:hidden">
        <div role="tablist" aria-label="Días del programa" className="panel-vidrio inline-flex gap-1 rounded-full p-1">
          {dias.map((d, i) => (
            <button
              key={d.dia}
              id={`tab-${d.dia}`}
              role="tab"
              type="button"
              aria-selected={i === activo}
              aria-controls={`panel-${d.dia}`}
              onClick={() => setActivo(i)}
              className={`min-h-11 cursor-pointer rounded-full px-4 text-xs font-bold tracking-wider uppercase transition active:scale-[0.97] ${
                i === activo
                  ? 'bg-gradient-to-b from-[#fff5be] via-oro to-oro-oscuro text-[#2b1a00] shadow-md'
                  : 'text-white/85'
              }`}
            >
              {diaCorto(d.dia)}
            </button>
          ))}
        </div>
      </div>

      <div ref={gridRef} className={`escena-3d grid gap-6 ${columnas}`}>
        {dias.map((d, i) => {
          const numeroDia = Number(d.dia.split('-')[2])
          return (
            <div
              key={d.dia}
              id={`panel-${d.dia}`}
              role="tabpanel"
              aria-labelledby={`tab-${d.dia}`}
              className={`dia-card will-change-transform ${i === activo ? 'tab-panel-entrar block' : 'hidden'} lg:block`}
            >
              <article className="panel-vidrio flex h-full flex-col overflow-hidden rounded-3xl">
                <header className="flex items-center gap-4 border-b border-oro/25 bg-black/20 px-6 py-5">
                  <div className="grid size-14 shrink-0 place-items-center rounded-2xl border border-oro/70 bg-gradient-to-b from-[#fff5be] via-oro to-oro-oscuro font-serif text-3xl font-bold text-[#2b1a00] shadow-lg">
                    {numeroDia}
                  </div>
                  <div className="min-w-0">
                    {d.titulo && (
                      <p className="text-[11px] font-bold tracking-[0.24em] text-oro uppercase">{d.titulo}</p>
                    )}
                    <p className="font-serif text-xl font-bold text-white capitalize sm:text-2xl">{diaLargo(d.dia)}</p>
                  </div>
                </header>

                <ol className="relative flex-1 space-y-6 px-6 py-6">
                  <span aria-hidden className="absolute top-9 bottom-9 left-[1.875rem] w-px bg-gradient-to-b from-oro/75 via-oro/35 to-transparent" />
                  {[...d.actividades]
                    .sort((a, b) => minutos(a.hora) - minutos(b.hora))
                    .map((a, j) => (
                      <li key={j} className="relative flex gap-4">
                        <span
                          aria-hidden
                          className="relative z-10 mt-1.5 size-3 shrink-0 rounded-full bg-oro shadow-[0_0_10px_var(--c-oro)] ring-4 ring-fondo"
                        />
                        <div className="min-w-0 flex-1">
                          <span className="inline-block rounded-md border border-oro/40 bg-oro/15 px-2 py-0.5 text-xs font-bold tracking-wider text-oro tabular-nums">
                            {a.hora} hrs.
                          </span>
                          <p className="mt-1.5 text-[15px] leading-snug font-medium text-white/95">{a.actividad}</p>
                          {a.lugar && (
                            <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-oro/80">
                              <Icono nombre="ubicacion" className="size-3.5 shrink-0" />
                              {nombreLugar(a.lugar)}
                            </p>
                          )}
                        </div>
                      </li>
                    ))}
                </ol>
              </article>
            </div>
          )
        })}
      </div>
    </Seccion>
  )
}
