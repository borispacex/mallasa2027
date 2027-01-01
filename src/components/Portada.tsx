import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Evento, Invitado } from '../types'
import { fechaLarga } from '../lib/fecha'
import { gsap, useAnimacionScroll } from '../lib/animacion'
import { obtenerEntornoNavegador } from '../lib/navegador'
import { Aparecer, FranjaDorada } from './ui'
import textos from '../data/textos.json'

const CHISPAS_ALTAR = Array.from({ length: 14 }, (_, i) => {
  const s = (k: number) => {
    const v = Math.sin(i * 23.7 + k * 61.3) * 43758.5453
    return v - Math.floor(v)
  }
  return {
    left: `${12 + s(1) * 76}%`,
    tam: `${4 + s(2) * 5}px`,
    dur: `${3.8 + s(3) * 3.6}s`,
    del: `${-s(4) * 6}s`,
    deriva: `${(s(5) - 0.5) * 44}px`,
    estrella: i % 3 === 0,
  }
})

export function Portada({ evento, invitado }: { evento: Evento; invitado: Invitado }) {
  const { fraternidad, anfitriones } = evento
  const headerRef = useRef<HTMLElement>(null)
  const [enVista, setEnVista] = useState(true)
  const modoLigero = obtenerEntornoNavegador().modoLigero

  useEffect(() => {
    const el = headerRef.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      ([entry]) => setEnVista(entry.isIntersecting),
      { rootMargin: '120px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useAnimacionScroll(headerRef, () => {
    const el = headerRef.current
    if (!el) return
    const scrub = { trigger: el, start: 'top top', end: 'bottom top', scrub: 0.45 }
    gsap.to('.capa-fondo', { yPercent: 14, scale: 1.08, ease: 'none', scrollTrigger: scrub })
    gsap.to('.capa-virgen', { y: -22, scale: 1.02, ease: 'none', scrollTrigger: scrub })
    gsap.to('.capa-iglesia', { y: -8, ease: 'none', scrollTrigger: scrub })
  })

  return (
    <header
      ref={headerRef}
      id="portada"
      data-pausado={!enVista ? 'true' : undefined}
      className="brillo escena-3d relative flex min-h-screen min-h-[100dvh] flex-col justify-between overflow-hidden"
    >
      {/* Fondo panorámico de Mallasa con velo esmeralda y foco dorado celestial */}
      {evento.imagenFondoPortada && (
        <div className="capa-fondo pointer-events-none absolute inset-0 z-0" aria-hidden>
          <img
            src={evento.imagenFondoPortada}
            alt=""
            decoding="async"
            className="size-full object-cover object-center opacity-34"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 82% 62% at 50% 46%, rgba(255,230,115,0.28), transparent 62%), linear-gradient(180deg, rgba(6,68,32,0.88) 0%, rgba(13,117,55,0.48) 46%, var(--c-fondo) 100%)',
            }}
          />
        </div>
      )}

      <FranjaDorada className="relative z-10 shrink-0 px-6 pt-2.5 sm:pt-4" />

      {/* Layout flex-1 que se adapta automáticamente a cualquier alto de pantalla (móvil y desktop) */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-between gap-1 px-5 py-2 text-center sm:px-8 sm:py-4">
        {/* Encabezado ceremonial */}
        <Aparecer className="flex shrink-0 flex-col items-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-oro/60 bg-oro/18 px-4 py-1 text-[10px] font-bold tracking-[0.26em] text-oro uppercase shadow-[0_0_24px_rgba(255,212,59,0.32)] backdrop-blur-sm sm:text-xs">
            ✦ {evento.titulo} ✦
          </span>
          <p className="mt-1 font-serif text-[14.5px] italic text-white/95 sm:mt-1.5 sm:text-xl">{evento.lema}</p>
          {fraternidad && (
            <>
              <h1 className="titulo-festivo mt-0.5 text-[clamp(1.5rem,5.6vw,3.15rem)]">
                {fraternidad.nombre}
              </h1>
              {fraternidad.lema && (
                <p className="mt-0.5 text-[10px] font-bold tracking-[0.26em] text-oro uppercase sm:text-xs">
                  ✦ {fraternidad.lema} ✦
                </p>
              )}
            </>
          )}
        </Aparecer>

        {/* Altar central con altura explícita grande y responsiva (móvil y escritorio) */}
        {evento.imagenPortada && (
          <div className="relative my-1 flex w-full items-center justify-center sm:my-2">
            <figure className="relative isolate mx-auto flex h-[clamp(340px,48dvh,430px)] w-full max-w-[390px] flex-col items-center justify-end sm:h-[clamp(410px,52dvh,500px)] sm:max-w-[490px] lg:h-[clamp(470px,56dvh,580px)] lg:max-w-[580px]">
              {/* Triple resplandor celestial */}
              <div className="resplandor" aria-hidden />
              <div className="resplandor-pulso" aria-hidden />
              <div className="halo-virgen" aria-hidden />

              {/* Chispas y destellos dorados ascendentes de fiesta patronal */}
              <div aria-hidden className="chispas-altar pointer-events-none absolute inset-0 z-25 overflow-hidden">
                {CHISPAS_ALTAR.map((c, idx) => (
                  <span
                    key={idx}
                    className={c.estrella ? 'chispa-altar-estrella' : 'chispa-altar-punto'}
                    style={
                      {
                        left: c.left,
                        width: c.estrella ? undefined : c.tam,
                        height: c.estrella ? undefined : c.tam,
                        animationDuration: c.dur,
                        animationDelay: c.del,
                        '--deriva': c.deriva,
                      } as CSSProperties
                    }
                  >
                    {c.estrella ? '✦' : null}
                  </span>
                ))}
              </div>

              {/* Estrellas titilantes simétricas alrededor de la corona */}
              <span aria-hidden className="estrella-corona top-[2%] left-1/2 -translate-x-1/2" style={{ animationDelay: '0.2s' }}>✧</span>
              <span aria-hidden className="estrella-corona top-[9%] left-[18%]" style={{ animationDelay: '0s' }}>✦</span>
              <span aria-hidden className="estrella-corona top-[9%] right-[18%]" style={{ animationDelay: '1.0s' }}>✦</span>
              <span aria-hidden className="estrella-corona top-[25%] left-[8%]" style={{ animationDelay: '0.6s' }}>✦</span>
              <span aria-hidden className="estrella-corona top-[25%] right-[8%]" style={{ animationDelay: '1.6s' }}>✦</span>
              <span aria-hidden className="estrella-corona top-[43%] left-[5%]" style={{ animationDelay: '2.1s' }}>✧</span>
              <span aria-hidden className="estrella-corona top-[43%] right-[5%]" style={{ animationDelay: '1.3s' }}>✧</span>

              {/* Virgen grande y protagónica ocupando casi todo el altar (sin salirse del marco) */}
              <div className="pointer-events-none absolute inset-x-0 top-0 bottom-[4%] z-10 flex items-end justify-center">
                <img
                  src={evento.imagenPortada}
                  alt={evento.advocacion}
                  fetchPriority="high"
                  decoding="async"
                  className={`capa-virgen h-full w-auto max-w-[92%] object-contain ${
                    modoLigero
                      ? 'drop-shadow-[0_0_16px_rgba(255,212,59,0.65)]'
                      : '[filter:drop-shadow(0_0_16px_rgba(255,250,210,0.9))_drop-shadow(0_0_46px_rgba(255,212,59,0.72))]'
                  }`}
                />
              </div>

              {/* Iglesia centrada al pie con proporción equilibrada (45 %) */}
              {evento.imagenIglesiaPortada && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-[45%] items-end justify-center">
                  <img
                    src={evento.imagenIglesiaPortada}
                    alt=""
                    aria-hidden
                    decoding="async"
                    className={`capa-iglesia h-full w-auto max-w-[78%] object-contain ${
                      modoLigero
                        ? 'drop-shadow-[0_8px_16px_rgba(0,0,0,0.42)]'
                        : '[filter:drop-shadow(0_0_24px_rgba(255,222,95,0.52))_drop-shadow(0_10px_22px_rgba(0,0,0,0.45))]'
                    }`}
                  />
                </div>
              )}

              {/* Base luminosa dorada y velo esmeralda para fundir suavemente la escena */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 -bottom-1 z-25 h-14 bg-[radial-gradient(ellipse_66%_80%_at_50%_75%,rgb(255_240_150/0.72),rgb(255_212_59/0.22)_46%,transparent_75%)] blur-md"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 -bottom-2 z-26 h-10 bg-gradient-to-t from-fondo via-fondo/65 to-transparent"
              />

              <figcaption className="sr-only">{evento.advocacion}</figcaption>
            </figure>
          </div>
        )}

        {/* Placa simétrica de Prestes - Pasantes 2027 */}
        <Aparecer retraso={160} className="relative z-30 w-full max-w-xl shrink-0">
          <div className="panel-vidrio relative overflow-hidden rounded-2xl px-4 py-2.5 text-center shadow-[0_14px_36px_rgba(0,0,0,0.42)] sm:px-7 sm:py-3.5">
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-oro to-transparent"
            />
            <p className="font-script text-[1.5rem] leading-none text-oro sm:text-3xl">{anfitriones.titulo}</p>
            <ul className="mt-1 flex flex-col items-center gap-0.5 font-serif text-[16.5px] leading-snug font-bold text-white sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-3 sm:text-2xl">
              {anfitriones.nombres.map((n, idx) => (
                <li key={n} className="inline-flex items-center gap-3">
                  {idx > 0 && <span aria-hidden className="hidden text-sm text-oro sm:inline">·</span>}
                  <span>{n}</span>
                </li>
              ))}
            </ul>
            {anfitriones.subtitulo && (
              <p className="mt-0.5 font-serif text-sm font-semibold italic text-oro sm:text-lg">
                {anfitriones.subtitulo}
              </p>
            )}
            {anfitriones.hijos?.length ? (
              <p className="mt-1 text-xs text-white/85 sm:text-sm">
                {textos.portada.hijos} {anfitriones.hijos.join(textos.portada.union)}
              </p>
            ) : null}
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
            <p className="inline-flex items-center gap-2 rounded-full border border-oro/40 bg-black/30 px-4 py-1 text-[11px] font-semibold tracking-wide text-white/95 backdrop-blur-sm sm:text-xs">
              <span className="text-oro">◆</span>
              <span className="capitalize">{fechaLarga(evento.fecha)}</span>
              <span className="text-oro/60">·</span>
              <span>{evento.localidad}</span>
            </p>
            {invitado.nombre && (
              <p className="rounded-full border border-oro/40 bg-oro/15 px-3.5 py-1 text-[11px] font-medium text-white sm:text-xs">
                {textos.portada.paraInvitado} <strong className="text-oro">{invitado.nombre}</strong>
              </p>
            )}
          </div>
        </Aparecer>
      </div>

      <FranjaDorada className="relative z-10 shrink-0 px-6 pb-2.5 sm:pb-4" />
    </header>
  )
}
