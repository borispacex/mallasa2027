import { useEffect, useState, type ChangeEvent, type RefObject } from 'react'
import { Icono } from './ui'

const VOLUMEN_INICIAL = 40

/** Control flotante de música: inicia al 40 % y permite pausar o regular el volumen. */
export function Musica({ audio }: { audio: RefObject<HTMLAudioElement | null> }) {
  const [sonando, setSonando] = useState(false)
  const [disponible, setDisponible] = useState(true)
  const [volumen, setVolumen] = useState(VOLUMEN_INICIAL)
  const [mostrarVolumen, setMostrarVolumen] = useState(false)
  const [sinAlto, setSinAlto] = useState(
    () => typeof window !== 'undefined' && (window.innerHeight || 0) < 120,
  )

  useEffect(() => {
    const f = () => setSinAlto((window.innerHeight || 0) < 120)
    f()
    window.addEventListener('resize', f, { passive: true })
    return () => window.removeEventListener('resize', f)
  }, [])

  useEffect(() => {
    const a = audio.current
    if (!a) return
    a.volume = VOLUMEN_INICIAL / 100
    const on = () => setSonando(true)
    const off = () => setSonando(false)
    const error = () => setDisponible(false)
    a.addEventListener('play', on)
    a.addEventListener('pause', off)
    a.addEventListener('error', error)
    if (a.error) setDisponible(false)
    return () => {
      a.removeEventListener('play', on)
      a.removeEventListener('pause', off)
      a.removeEventListener('error', error)
    }
  }, [audio])

  if (!disponible) return null

  const alternar = () => {
    const a = audio.current
    if (!a) return
    if (a.paused) {
      a.volume = volumen / 100
      a.muted = volumen === 0
      a.play().catch(() => setDisponible(false))
    } else {
      a.pause()
    }
  }

  const cambiarVolumen = (e: ChangeEvent<HTMLInputElement>) => {
    const v = Number(e.target.value)
    setVolumen(v)
    const a = audio.current
    if (!a) return
    a.volume = v / 100
    a.muted = v === 0
  }

  return (
    <div
      className={`fixed z-40 flex items-center gap-1 rounded-full border border-oro/65 bg-fondo/95 p-1 text-oro shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-md ${
        sinAlto ? 'top-3 right-3' : 'right-4 bottom-4 md:right-7 md:bottom-7'
      }`}
    >
      {mostrarVolumen && (
        <div className="tab-panel-entrar flex items-center gap-2.5 pr-1 pl-3">
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={volumen}
            onChange={cambiarVolumen}
            aria-label="Volumen de la música"
            className="slider-oro w-20 cursor-pointer sm:w-28"
          />
          <span className="w-8 text-right text-[11px] font-bold text-white/90 tabular-nums">
            {volumen}%
          </span>
        </div>
      )}

      <button
        type="button"
        onClick={() => setMostrarVolumen((x) => !x)}
        aria-label={mostrarVolumen ? 'Ocultar regulador de volumen' : 'Regular volumen'}
        aria-expanded={mostrarVolumen}
        className="grid size-11 cursor-pointer place-items-center rounded-full text-oro/90 transition [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/10 active:scale-[0.95]"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden>
          <path d="M11 5 6 9H2v6h4l5 4V5Z" />
          {volumen === 0 ? (
            <path d="m22 9-6 6M16 9l6 6" />
          ) : volumen < 55 ? (
            <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          ) : (
            <>
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path d="M19 5a10 10 0 0 1 0 14" />
            </>
          )}
        </svg>
      </button>

      <button
        type="button"
        onClick={alternar}
        aria-label={sonando ? 'Pausar música' : 'Reproducir música'}
        className="flex h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-oro/15 px-3.5 text-oro transition [@media(hover:hover)_and_(pointer:fine)]:hover:bg-oro/25 active:scale-[0.95]"
      >
        {sonando ? (
          <span className="ecualizador" aria-hidden>
            <i />
            <i />
            <i />
            <i />
          </span>
        ) : (
          <Icono nombre="musica" className="size-5" />
        )}
        <span className="hidden text-xs font-semibold tracking-wider text-white/95 uppercase sm:inline">
          {sonando ? 'Música' : 'Pausa'}
        </span>
      </button>
    </div>
  )
}
