import { useEffect, useState, type RefObject } from 'react'
import { Icono } from './ui'

/** Botón flotante de música con ecualizador vivo cuando está sonando. */
export function Musica({ audio }: { audio: RefObject<HTMLAudioElement | null> }) {
  const [sonando, setSonando] = useState(false)
  const [disponible, setDisponible] = useState(true)

  useEffect(() => {
    const a = audio.current
    if (!a) return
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
    if (a.paused) a.play().catch(() => setDisponible(false))
    else a.pause()
  }

  return (
    <button
      type="button"
      onClick={alternar}
      aria-label={sonando ? 'Pausar música' : 'Reproducir música'}
      className="panel-vidrio fixed right-4 bottom-4 z-40 flex h-12 cursor-pointer items-center gap-2.5 rounded-full px-4 text-oro transition hover:scale-105 active:scale-95 md:right-7 md:bottom-7"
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
      <span className="hidden text-xs font-semibold tracking-wider text-white/90 uppercase sm:inline">
        {sonando ? 'Música' : 'Pausa'}
      </span>
    </button>
  )
}
