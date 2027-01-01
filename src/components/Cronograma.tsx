import { useRef, useState, type CSSProperties } from 'react'
import type { Evento } from '../types'
import { diaCorto, diaLargo, minutos } from '../lib/fecha'
import { useRevelar3D } from '../lib/animacion'
import { Cinta, Icono, Seccion } from './ui'
import textos from '../data/textos.json'

const CHISPAS = [
  { x: '-26px', y: '-18px' },
  { x: '-10px', y: '-26px' },
  { x: '12px', y: '-25px' },
  { x: '28px', y: '-16px' },
  { x: '-22px', y: '14px' },
  { x: '24px', y: '14px' },
]

/**
 * Celular (< 1024 px): selector segmentado simétrico por día (arranca en el día central del evento salvo durante la fiesta).
 * Escritorio (>= 1024 px): los 3 días visibles en columnas simultáneas.
 */
export function Cronograma({ evento }: { evento: Evento }) {
  const dias = evento.cronograma
  const hoy = new Date().toISOString().slice(0, 10)
  const indiceHoy = dias.findIndex((d) => d.dia === hoy)
  const indicePrincipal = dias.findIndex((d) => d.dia === evento.fecha.slice(0, 10))
  const [activo, setActivo] = useState(
    indiceHoy >= 0 ? indiceHoy : indicePrincipal >= 0 ? indicePrincipal : 0,
  )
  const [pulso, setPulso] = useState(0)
  const gridRef = useRef<HTMLDivElement>(null)
  const nombreLugar = (id?: string) => evento.lugares.find((l) => l.id === id)?.nombre ?? id

  // Revelado 3D en el contenedor (nunca deja un día individual atrapado en opacity: 0)
  useRevelar3D(gridRef, undefined, { y: 20, rotateX: 6, duration: 0.5 })

  const columnas = dias.length >= 3 ? 'lg:grid-cols-3' : dias.length === 2 ? 'lg:grid-cols-2' : ''

  return (
    <Seccion id="cronograma" ancho="max-w-6xl">
      <Cinta subtitulo="Programa oficial">{textos.cronograma.titulo}</Cinta>

      {/* Pestañas segmentadas simétricas para móvil y tablet (3 columnas iguales, >= 44 px táctil) */}
      <div className="mb-6 flex justify-center lg:hidden">
        <div
          role="tablist"
          aria-label="Días del programa"
          className="panel-vidrio grid w-full max-w-sm grid-cols-3 gap-1 rounded-full p-1"
        >
          {dias.map((d, i) => (
            <button
              key={d.dia}
              id={`tab-${d.dia}`}
              role="tab"
              type="button"
              aria-selected={i === activo}
              aria-controls={`panel-${d.dia}`}
              onClick={() => {
                setActivo(i)
                setPulso((p) => p + 1)
              }}
              className={`relative min-h-11 cursor-pointer rounded-full px-2 text-[11px] font-bold tracking-wider uppercase transition active:scale-[0.97] sm:text-xs ${
                i === activo
                  ? 'bg-gradient-to-b from-[#fff5be] via-oro to-oro-oscuro text-[#2b1a00] shadow-md'
                  : 'text-white/85'
              }`}
            >
              {diaCorto(d.dia)}
              {i === activo && pulso > 0 && (
                <span key={pulso} aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  {CHISPAS.map((c, idx) => (
                    <i
                      key={idx}
                      className="chispa-tab"
                      style={{ '--cx': c.x, '--cy': c.y } as CSSProperties}
                    />
                  ))}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div ref={gridRef} className={`escena-3d grid gap-5 lg:gap-6 ${columnas}`}>
        {dias.map((d, i) => {
          const numeroDia = Number(d.dia.split('-')[2])
          return (
            <div
              key={d.dia}
              id={`panel-${d.dia}`}
              role="tabpanel"
              aria-labelledby={`tab-${d.dia}`}
              className={`${i === activo ? 'tab-panel-entrar block' : 'hidden'} lg:block`}
            >
              <article className="panel-vidrio flex h-full flex-col overflow-hidden rounded-3xl">
                <header className="flex items-center gap-3 border-b border-oro/25 bg-black/20 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5">
                  <div className="grid size-11 shrink-0 place-items-center rounded-xl border border-oro/70 bg-gradient-to-b from-[#fff5be] via-oro to-oro-oscuro font-serif text-2xl font-bold text-[#2b1a00] shadow-lg sm:size-14 sm:rounded-2xl sm:text-3xl">
                    {numeroDia}
                  </div>
                  <div className="min-w-0">
                    {d.titulo && (
                      <p className="text-[10px] font-bold tracking-[0.2em] text-oro uppercase sm:text-[11px] sm:tracking-[0.24em]">
                        {d.titulo}
                      </p>
                    )}
                    <p className="font-serif text-[17px] font-bold leading-tight text-white capitalize sm:text-2xl">
                      {diaLargo(d.dia)}
                    </p>
                  </div>
                </header>

                <ol className="relative flex-1 space-y-5 px-4 py-5 sm:space-y-6 sm:px-6 sm:py-6">
                  <span
                    aria-hidden
                    className="absolute top-8 bottom-8 left-[1.375rem] w-px bg-gradient-to-b from-oro/75 via-oro/35 to-transparent sm:top-9 sm:bottom-9 sm:left-[1.875rem]"
                  />
                  {[...d.actividades]
                    .sort((a, b) => minutos(a.hora) - minutos(b.hora))
                    .map((a, j) => (
                      <li key={j} className="relative flex gap-3 sm:gap-4">
                        <span
                          aria-hidden
                          className="relative z-10 mt-1.5 size-3 shrink-0 rounded-full bg-oro shadow-[0_0_10px_var(--c-oro)] ring-4 ring-fondo"
                        />
                        <div className="min-w-0 flex-1">
                          <span className="inline-block rounded-md border border-oro/40 bg-oro/15 px-2 py-0.5 text-[11px] font-bold tracking-wider text-oro tabular-nums sm:text-xs">
                            {a.hora} hrs.
                          </span>
                          <p className="mt-1.5 text-[14px] leading-relaxed font-medium text-white/95 sm:text-[15px] sm:leading-snug">
                            {a.actividad}
                          </p>
                          {a.lugar && (
                            <p className="mt-1 inline-flex max-w-full items-center gap-1.5 text-[11.5px] font-medium text-oro/85 sm:text-xs">
                              <Icono nombre="ubicacion" className="size-3.5 shrink-0" />
                              <span className="truncate">{nombreLugar(a.lugar)}</span>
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
