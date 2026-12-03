import { useCallback, useEffect, useState } from 'react'
import type { Artista, Evento } from '../types'
import { enlaceReproductor } from '../lib/enlaces'
import { diaCorto } from '../lib/fecha'
import textos from '../data/textos.json'
import { Aparecer, FranjaWiphala, Icono, Seccion } from './ui'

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
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-7">
        {a.lista.map((art, i) => {
          const conVideo = !!art.enlace && !!enlaceReproductor(art.enlace)
          return (
            <Aparecer key={i} retraso={i * 100}>
              <article className="afiche brillo group relative aspect-[3/4] overflow-hidden rounded-3xl bg-fondo shadow-2xl">
                {art.imagen ? (
                  <img
                    src={art.imagen}
                    alt={art.nombre}
                    loading="lazy"
                    className="size-full object-cover transition duration-700 group-hover:scale-110"
                  />
                ) : (
                  <div className="grid size-full place-items-center bg-gradient-to-br from-rojo via-oro-oscuro to-verde">
                    <span className="titulo-festivo text-5xl">{iniciales(art.nombre) || '♪'}</span>
                  </div>
                )}
                <div className="absolute inset-0 z-10 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/25 to-transparent p-3 text-center sm:p-5">
                  {art.tipo && (
                    <p className="mx-auto rounded-full bg-rojo px-3 py-0.5 text-[11px] font-bold tracking-widest text-white uppercase">
                      {[art.tipo, art.dia && diaCorto(art.dia)].filter(Boolean).join(' · ')}
                    </p>
                  )}
                  <h3 className="titulo-festivo mt-2 text-xl sm:text-3xl">{art.nombre}</h3>
                </div>
                {conVideo && (
                  <button
                    type="button"
                    onClick={() => setAbierto(art)}
                    aria-label={`${textos.artistas.verVideo}: ${art.nombre}`}
                    className="absolute inset-0 z-20 flex cursor-pointer items-center justify-center"
                  >
                    <span className="boton-play">▶</span>
                  </button>
                )}
              </article>
              <FranjaWiphala className="mx-6 rounded-b-xl" />
            </Aparecer>
          )
        })}
      </div>
      {abierto && <ModalVideo artista={abierto} cerrar={cerrar} />}
    </Seccion>
  )
}
