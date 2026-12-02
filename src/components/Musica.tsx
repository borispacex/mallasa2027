import { useEffect, useState, type RefObject } from 'react'
import { Icono } from './ui'

/** Botón flotante de música. Si el archivo no existe, el botón no aparece. */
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
      className="fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full border-2 border-oro bg-fondo/90 text-oro shadow-2xl backdrop-blur md:right-8 md:bottom-8"
    >
      <span className={sonando ? 'girando' : ''}>
        <Icono nombre={sonando ? 'pausa' : 'musica'} className="size-6" />
      </span>
    </button>
  )
}
