import { useCallback, useEffect, useRef, useState } from 'react'
import type { Evento, Invitado } from '../types'
import { ScrollTrigger } from '../lib/animacion'
import { FranjaWiphala, Icono } from './ui'
import { Mixtura } from './Mixtura'
import textos from '../data/textos.json'

type Fase = 'sobre' | 'intro' | 'saliendo' | 'oculto'

/**
 * Primera pantalla. El clic en "Abrir invitación" desbloquea el audio en celular (iPhone/Android),
 * despliega la presentación cinematográfica aérea de Mallasa y luego abre la invitación con mixtura.
 */
export function Sobre({
  evento,
  invitado,
  alAbrir,
}: {
  evento: Evento
  invitado: Invitado
  alAbrir: () => void
}) {
  const [fase, setFase] = useState<Fase>('sobre')
  const [paso, setPaso] = useState(0)
  const videoRef = useRef<HTMLVideoElement>(null)
  const video = evento.videoIntro
  const duracionMs = (video?.duracion ?? 8) * 1000

  useEffect(() => {
    const bloqueado = fase === 'sobre' || fase === 'intro'
    document.body.classList.toggle('bloqueado', bloqueado)
    if (!bloqueado) requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => document.body.classList.remove('bloqueado')
  }, [fase])

  const terminarIntro = useCallback(() => {
    setFase((actual) => (actual === 'intro' || actual === 'sobre' ? 'saliendo' : actual))
  }, [])

  // Temporizadores de las diapositivas cinematográficas y tecla Escape durante la fase 'intro'
  useEffect(() => {
    if (fase !== 'intro') return
    const t1 = setTimeout(() => setPaso(1), Math.round(duracionMs * 0.33))
    const t2 = setTimeout(() => setPaso(2), Math.round(duracionMs * 0.66))
    const tFin = setTimeout(terminarIntro, duracionMs)
    const alTecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') terminarIntro()
    }
    window.addEventListener('keydown', alTecla)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(tFin)
      window.removeEventListener('keydown', alTecla)
    }
  }, [fase, duracionMs, terminarIntro])

  // Limpia el overlay al terminar la transición de salida
  useEffect(() => {
    if (fase !== 'saliendo') return
    const id = setTimeout(() => setFase('oculto'), 950)
    return () => clearTimeout(id)
  }, [fase])

  // El sobre desaparece, pero la mixtura sigue cayendo sobre la invitación
  if (fase === 'oculto') return <Mixtura />

  const abrir = () => {
    alAbrir()
    const movimientoReducido = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (video && !movimientoReducido) {
      if (videoRef.current) {
        videoRef.current.currentTime = 0
        videoRef.current.play().catch(() => {})
      }
      setPaso(0)
      setFase('intro')
    } else {
      setFase('saliendo')
    }
  }

  const saliendo = fase === 'saliendo'
  const enIntro = fase === 'intro'

  return (
    <>
      {saliendo && <Mixtura />}
      <div
        className={`sobre fixed inset-0 z-50 flex flex-col overflow-x-hidden ${
          enIntro || saliendo ? 'overflow-hidden' : 'overflow-y-auto'
        } ${saliendo ? (video ? 'intro-saliendo pointer-events-none' : 'sobre-abriendo pointer-events-none') : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Invitación"
      >
        {video ? (
          <>
            {/* Video de fondo sin controles: se siente como presentación cinematográfica, no como reproductor */}
            <video
              ref={videoRef}
              src={video.src}
              poster={video.poster}
              autoPlay
              muted
              loop
              playsInline
              disablePictureInPicture
              preload="auto"
              aria-hidden
              className={`pointer-events-none fixed inset-0 size-full object-cover transition-transform duration-[1200ms] ease-out ${
                enIntro ? 'scale-105' : 'scale-100'
              }`}
            />
            {/* Velos separados por opacidad pura (GPU-only, sin animar backdrop-filter) */}
            <div
              aria-hidden
              className={`pointer-events-none fixed inset-0 bg-gradient-to-b from-fondo/82 via-fondo/60 to-fondo/90 backdrop-blur-[2px] transition-opacity duration-700 ${
                enIntro ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <div
              aria-hidden
              className={`pointer-events-none fixed inset-0 bg-gradient-to-b from-black/40 via-black/15 to-black/60 transition-opacity duration-700 ${
                enIntro ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </>
        ) : (
          <>
            {/* Dos hojas que se abren como las puertas de la iglesia (cuando no hay video) */}
            <div className="sobre-hoja sobre-izquierda brillo" aria-hidden />
            <div className="sobre-hoja sobre-derecha brillo" aria-hidden />
          </>
        )}

        {/* Presentación tipo diapositivas sobre el vuelo aéreo de Mallasa */}
        {enIntro && (
          <div className="relative z-20 flex flex-1 flex-col items-center justify-between px-6 py-8 text-center">
            <div className="flex w-full max-w-4xl items-center justify-between">
              <span className="rounded-full bg-black/35 px-3.5 py-1 text-xs font-semibold tracking-[0.2em] text-oro uppercase backdrop-blur-sm">
                {evento.localidad} · {evento.anio}
              </span>
              <button
                type="button"
                onClick={terminarIntro}
                className="min-h-11 cursor-pointer rounded-full bg-black/45 px-5 text-xs font-semibold tracking-wider text-white/95 uppercase ring-1 ring-white/30 backdrop-blur-sm transition active:scale-[0.96]"
              >
                Saltar ›
              </button>
            </div>

            <div className="my-auto flex max-w-2xl flex-col items-center">
              {paso === 0 && (
                <div key="p0" className="diapositiva space-y-3">
                  <p className="font-script text-4xl text-oro drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] sm:text-6xl">
                    {evento.titulo}
                  </p>
                  <p className="titulo-festivo text-2xl sm:text-4xl">{evento.lema}</p>
                </div>
              )}

              {paso === 1 && (
                <div key="p1" className="diapositiva space-y-3">
                  <h2 className="titulo-festivo text-[clamp(2rem,8vw,4rem)]">
                    {evento.fraternidad?.nombre ?? evento.advocacion}
                  </h2>
                  {evento.fraternidad?.lema && (
                    <p className="font-serif text-xl font-bold tracking-[0.25em] text-oro uppercase drop-shadow-[0_3px_10px_rgba(0,0,0,0.85)] sm:text-2xl">
                      ✦ {evento.fraternidad.lema} ✦
                    </p>
                  )}
                </div>
              )}

              {paso === 2 && (
                <div key="p2" className="diapositiva space-y-2">
                  <p className="font-script text-4xl text-oro drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] sm:text-5xl">
                    {evento.anfitriones.titulo}
                  </p>
                  <div className="space-y-1 text-xl font-extrabold text-white drop-shadow-[0_3px_10px_rgba(0,0,0,0.85)] sm:text-3xl">
                    {evento.anfitriones.nombres.map((n) => (
                      <p key={n}>{n}</p>
                    ))}
                  </div>
                  {evento.anfitriones.subtitulo && (
                    <p className="font-serif text-xl font-semibold italic text-oro drop-shadow">
                      {evento.anfitriones.subtitulo}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Barra de progreso dorada muy sutil, estilo historia/presentación */}
            <div className="w-full max-w-md">
              <div className="h-1 w-full overflow-hidden rounded-full bg-white/25 backdrop-blur-sm">
                <div
                  className="barra-intro h-full rounded-full bg-gradient-to-r from-oro via-[#fff3a0] to-oro"
                  style={{ animationDuration: `${duracionMs}ms` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Pantalla inicial del sobre (compacta para caber sin scroll en celular) */}
        {!enIntro && (
          <>
            <FranjaWiphala className="sobre-contenido relative z-10 shrink-0" />
            <div className="sobre-contenido relative z-10 m-auto flex w-full max-w-md flex-col items-center px-5 py-6 text-center">
              <div className="panel-vidrio flex w-full flex-col items-center rounded-3xl px-5 py-6 sm:px-7 sm:py-7">
                <p className="text-[11px] font-semibold tracking-[0.28em] text-oro uppercase">
                  {evento.titulo} · {evento.localidad}
                </p>

                {evento.imagenPortada && (
                  <div className="relative mt-4 w-28 sm:w-36">
                    <div className="absolute -inset-1.5 rounded-t-full bg-gradient-to-b from-oro via-oro-oscuro to-transparent opacity-80" />
                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-full bg-[radial-gradient(circle_at_50%_40%,rgb(247_208_96/0.35),var(--c-fondo)_78%)] p-1.5">
                      <img
                        src={evento.imagenPortada}
                        alt={evento.advocacion}
                        className="size-full object-contain object-bottom drop-shadow-[0_6px_12px_rgba(0,0,0,0.5)]"
                      />
                    </div>
                  </div>
                )}

                {evento.fraternidad && (
                  <h1 className="titulo-festivo mt-4 text-2xl sm:text-3xl">{evento.fraternidad.nombre}</h1>
                )}
                <p className="mt-1 font-serif text-base italic text-white/85">{evento.lema}</p>

                {/* Etiqueta "Señor(a): ... Presente" con radio anidado concéntrico */}
                <div className="mt-5 w-full rounded-xl border border-oro/45 bg-pergamino/95 px-4 py-3 text-left text-tinta shadow-lg">
                  <div className="flex items-baseline justify-between">
                    <p className="font-script text-xl text-rojo">{textos.sobre.saludo}</p>
                    <p className="font-script text-lg text-rojo/85">{textos.sobre.presente}</p>
                  </div>
                  <p className="mt-0.5 border-b border-dotted border-tinta/35 pb-1 font-serif text-xl font-bold">
                    {invitado.nombre ?? textos.sobre.invitadoGeneral}
                  </p>
                  {invitado.nombre && (
                    <p className="mt-1.5 text-center text-xs font-semibold text-tinta/80">
                      {textos.cupos.antes} <span className="font-bold text-rojo">{invitado.cupos}</span>{' '}
                      {invitado.cupos === 1 ? textos.cupos.lugar : textos.cupos.lugares} {textos.cupos.despues}
                    </p>
                  )}
                </div>

                <button type="button" onClick={abrir} className="boton-oro mt-6 w-full cursor-pointer text-base sm:w-auto sm:px-8">
                  <Icono nombre="sobre" /> {textos.sobre.abrir}
                </button>
                {evento.musica && (
                  <p className="mt-2.5 text-[11px] tracking-wide text-white/70">{textos.sobre.avisoMusica}</p>
                )}
              </div>
            </div>
            <FranjaWiphala className="sobre-contenido relative z-10 shrink-0" />
          </>
        )}
      </div>
    </>
  )
}
