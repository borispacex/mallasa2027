import { useCallback, useEffect, useRef, useState } from 'react'
import type { Evento, Invitado } from '../types'
import { obtenerEntornoNavegador } from '../lib/navegador'
import { FranjaDorada, Icono, Ornamento } from './ui'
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
  alTerminar,
}: {
  evento: Evento
  invitado: Invitado
  alAbrir: () => void
  alTerminar?: () => void
}) {
  const [fase, setFase] = useState<Fase>('sobre')
  const [paso, setPaso] = useState(0)
  const [videoError, setVideoError] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const entorno = obtenerEntornoNavegador()
  const video = evento.videoIntro
  const usarVideo = Boolean(video && !entorno.modoLigero && !videoError)
  const duracionMs = (video?.duracion ?? 8) * 1000

  useEffect(() => {
    const bloqueado = fase === 'sobre' || fase === 'intro'
    document.body.classList.toggle('bloqueado', bloqueado)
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
    alTerminar?.()
    const id = setTimeout(() => setFase('oculto'), 950)
    return () => clearTimeout(id)
  }, [fase, alTerminar])

  // Inicia el video suavemente solo cuando el usuario ya entró a la fase 'intro'
  useEffect(() => {
    if (fase !== 'intro' || !usarVideo) return
    const v = videoRef.current
    if (!v) return
    try {
      v.currentTime = 0
    } catch {
      /* el video aún está cargando metadatos */
    }
    v.play().catch(() => {})
  }, [fase, usarVideo])

  // El sobre desaparece, pero la mixtura sigue cayendo sobre la invitación
  if (fase === 'oculto') return <Mixtura />

  const abrir = () => {
    alAbrir()
    const movimientoReducido = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (video && !movimientoReducido) {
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
        style={{ backgroundColor: '#064420' }}
        className={`sobre fixed inset-0 z-50 flex flex-col overflow-x-hidden bg-fondo ${
          enIntro || saliendo ? 'overflow-hidden' : 'overflow-y-auto'
        } ${saliendo ? (video ? 'intro-saliendo pointer-events-none' : 'sobre-abriendo pointer-events-none') : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Invitación"
      >
        {video ? (
          <>
            {/* Póster aéreo inmediato (36 KB): evita montar <video> al abrir el QR y elimina el bug de pantalla blanca en Android WebView */}
            {video.poster && (
              <img
                src={video.poster}
                alt=""
                aria-hidden
                fetchPriority="high"
                className={`pointer-events-none fixed inset-0 size-full object-cover transition-transform duration-[1200ms] ease-out ${
                  enIntro ? 'scale-105' : 'scale-100'
                }`}
              />
            )}
            {/* El <video> solo se monta cuando el usuario toca "Abrir invitación" (nunca en el primer pintado del WebView) */}
            {enIntro && usarVideo && (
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
                onError={() => setVideoError(true)}
                aria-hidden
                className="pointer-events-none fixed inset-0 size-full scale-105 object-cover transition-transform duration-[1200ms] ease-out"
              />
            )}
            {/* Velos con respaldo rgba estándar (sin backdrop-filter a pantalla completa que bloquea Android WebView) */}
            <div
              aria-hidden
              style={{
                background:
                  'linear-gradient(180deg, rgba(6,68,32,0.82) 0%, rgba(6,68,32,0.6) 50%, rgba(6,68,32,0.92) 100%)',
              }}
              className={`pointer-events-none fixed inset-0 transition-opacity duration-700 ${
                enIntro ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <div
              aria-hidden
              style={{
                background:
                  'linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0.6) 100%)',
              }}
              className={`pointer-events-none fixed inset-0 transition-opacity duration-700 ${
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
                <div key="p0" className="diapositiva space-y-2.5 px-2">
                  <p className="font-script text-[clamp(2.1rem,8vw,3.75rem)] text-oro drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
                    {evento.titulo}
                  </p>
                  <p className="titulo-festivo text-[clamp(1.35rem,5.2vw,2.4rem)]">{evento.lema}</p>
                </div>
              )}

              {paso === 1 && (
                <div key="p1" className="diapositiva space-y-2.5 px-2">
                  <h2 className="titulo-festivo text-[clamp(1.75rem,7vw,3.6rem)]">
                    {evento.fraternidad?.nombre ?? evento.advocacion}
                  </h2>
                  {evento.fraternidad?.lema && (
                    <p className="font-serif text-base font-bold tracking-[0.22em] text-oro uppercase drop-shadow-[0_3px_10px_rgba(0,0,0,0.85)] sm:text-2xl">
                      ✦ {evento.fraternidad.lema} ✦
                    </p>
                  )}
                </div>
              )}

              {paso === 2 && (
                <div key="p2" className="diapositiva space-y-2 px-2">
                  <p className="font-script text-[clamp(2rem,7.5vw,3.4rem)] text-oro drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
                    {evento.anfitriones.titulo}
                  </p>
                  <div className="space-y-1 font-serif text-xl font-bold text-white drop-shadow-[0_3px_10px_rgba(0,0,0,0.85)] sm:text-3xl">
                    {evento.anfitriones.nombres.map((n) => (
                      <p key={n}>{n}</p>
                    ))}
                  </div>
                  {evento.anfitriones.subtitulo && (
                    <p className="font-serif text-lg font-semibold italic text-oro drop-shadow sm:text-xl">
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

        {/* Pantalla inicial minimalista y ultra-liviana (sin recuadro Señor(a), cabe sin scroll en cualquier móvil) */}
        {!enIntro && (
          <>
            <FranjaDorada className="sobre-contenido relative z-10 shrink-0 px-6 pt-4" />
            <div className="sobre-contenido relative z-10 m-auto flex w-full max-w-lg flex-col items-center px-6 py-8 text-center">
              <p className="text-[11px] font-semibold tracking-[0.28em] text-oro uppercase">
                ✦ {evento.titulo} · {evento.localidad} ✦
              </p>

              {evento.fraternidad && (
                <h1 className="titulo-festivo mt-3.5 text-[clamp(1.85rem,7.2vw,3.6rem)]">
                  {evento.fraternidad.nombre}
                </h1>
              )}

              {evento.fraternidad?.lema && (
                <p className="mt-2 text-[11px] font-bold tracking-[0.24em] text-oro/90 uppercase sm:text-xs sm:tracking-[0.28em]">
                  {evento.fraternidad.lema}
                </p>
              )}

              <Ornamento className="my-4 sm:my-5" />

              <p className="max-w-sm font-serif text-lg italic text-white/95 sm:text-2xl">{evento.lema}</p>

              {/* Saludo personalizado discreto solo cuando el enlace trae invitado (?n= o ?i=) */}
              {invitado.nombre && (
                <p className="mt-5 rounded-full border border-oro/40 bg-black/30 px-4 py-1.5 text-xs font-medium text-white/90 backdrop-blur-sm sm:text-sm">
                  {textos.portada.paraInvitado} <strong className="text-oro">{invitado.nombre}</strong>
                  {' · '}
                  <span className="text-white/80">
                    {invitado.cupos} {invitado.cupos === 1 ? textos.cupos.lugar : textos.cupos.lugares}
                  </span>
                </p>
              )}

              <button
                type="button"
                onClick={abrir}
                className="boton-oro mt-8 min-h-12 cursor-pointer px-8 text-base sm:text-lg"
              >
                <Icono nombre="sobre" className="size-5" /> {textos.sobre.abrir}
              </button>

              {evento.musica && (
                <p className="mt-3 text-[11px] tracking-wider text-white/75">{textos.sobre.avisoMusica}</p>
              )}
            </div>
            <FranjaDorada className="sobre-contenido relative z-10 shrink-0 px-6 pb-4" />
          </>
        )}
      </div>
    </>
  )
}
