import { useCallback, useEffect, useState } from 'react'
import type { Artista, Evento } from '../types'
import { enlaceReproductor } from '../lib/enlaces'
import { diaCorto } from '../lib/fecha'
import textos from '../data/textos.json'
import { Aparecer, Icono, Seccion } from './ui'

const iniciales = (n: string) =>
  n
    .replace(/[[\]]/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('')

/** Ventana con el video del grupo. El reproductor se carga solo al abrirla (cuida los datos móviles). */
function ModalVideo({ artista, cerrar }: { artista: Artista; cerrar: () => void }) {
  const video = enlaceReproductor(artista.enlace!)!

  useEffect(() => {
    // Silencia la música de fondo para que se escuche el grupo
    document.querySelector('audio')?.pause()
    document.body.classList.add('bloqueado')
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && cerrar()
    window.addEventListener('keydown', tecla)
    return () => {
      document.body.classList.remove('bloqueado')
      window.removeEventListener('keydown', tecla)
    }
  }, [cerrar])

  return (
    <div
      className="modal-fondo fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={artista.nombre}
      onClick={cerrar}
    >
      <div
        className={`modal-caja w-full overflow-hidden rounded-3xl bg-fondo shadow-2xl ring-4 ring-oro ${video.vertical ? 'max-w-sm' : 'max-w-3xl'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 p-4">
          <span className="ecualizador" aria-hidden>
            <i />
            <i />
            <i />
            <i />
          </span>
          <h3 className="flex-1 font-titulo text-xl leading-tight text-oro">{artista.nombre}</h3>
          <button type="button" aria-label={textos.artistas.cerrar} onClick={cerrar} className="rounded-full bg-white/15 p-2 text-white">
            <Icono nombre="cerrar" />
          </button>
        </div>
        <iframe
          title={artista.nombre}
          src={video.src}
          allow="autoplay; encrypted-media; fullscreen"
          allowFullScreen
          className={`block w-full border-0 bg-black ${video.vertical ? 'h-[70vh]' : 'aspect-video'}`}
        />
        <a href={artista.enlace} target="_blank" rel="noopener" className="block p-3 text-center text-sm text-white/80 underline">
          {textos.artistas.abrirFuera}
        </a>
      </div>
    </div>
  )
}

export function Artistas({ evento }: { evento: Evento }) {
  const a = evento.artistas
  const [abierto, setAbierto] = useState<Artista | null>(null)
  const cerrar = useCallback(() => setAbierto(null), [])
  if (!a?.lista.length) return null
  return (
    <Seccion id="artistas" ancho="max-w-6xl">
      <Aparecer>
        <h2 className="titulo-festivo mx-auto mb-10 max-w-3xl text-center text-[clamp(1.8rem,5.5vw,3rem)] uppercase">
          {a.titulo}
        </h2>
      </Aparecer>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
        {a.lista.map((art, i) => (
          <Aparecer key={i} retraso={i * 80}>
            <article className="brillo group overflow-hidden rounded-2xl bg-fondo shadow-2xl ring-2 ring-oro/80">
              <div className="relative aspect-[4/3] overflow-hidden">
                {art.imagen ? (
                  <img
                    src={art.imagen}
                    alt={art.nombre}
                    loading="lazy"
                    className="size-full object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="grid size-full place-items-center bg-gradient-to-br from-rojo via-oro-oscuro to-verde">
                    <span className="titulo-festivo text-5xl">{iniciales(art.nombre) || '♪'}</span>
                  </div>
                )}
              </div>
              <div className="relative z-10 p-3 sm:p-4">
                <h3 className="font-titulo text-lg leading-tight text-oro sm:text-xl">{art.nombre}</h3>
                <p className="mt-1 flex items-center gap-1 text-xs text-white/80 sm:text-sm">
                  <Icono nombre="estrella" className="size-3.5" />
                  {[art.tipo, art.dia && diaCorto(art.dia)].filter(Boolean).join(' · ')}
                </p>
                {art.enlace && enlaceReproductor(art.enlace) && (
                  <button type="button" onClick={() => setAbierto(art)} className="boton-oro mt-3 w-full text-sm">
                    ▶ {textos.artistas.verVideo}
                  </button>
                )}
              </div>
            </article>
          </Aparecer>
        ))}
      </div>
      {abierto && <ModalVideo artista={abierto} cerrar={cerrar} />}
    </Seccion>
  )
}
