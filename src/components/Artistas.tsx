import { useCallback, useEffect, useRef, useState } from 'react'
import type { Artista, Evento } from '../types'
import { enlaceReproductor } from '../lib/enlaces'
import { diaCorto } from '../lib/fecha'
import { gsap, useAnimacionScroll } from '../lib/animacion'
import textos from '../data/textos.json'
import { Aparecer, Cinta, Icono, Seccion, Tarjeta3D } from './ui'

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
  const gridRef = useRef<HTMLDivElement>(null)

  useAnimacionScroll(gridRef, () => {
    const el = gridRef.current
    if (!el) return
    gsap.from('.artista-card', {
      opacity: 0,
      y: 48,
      rotateX: 16,
      scale: 0.92,
      transformPerspective: 900,
      duration: 0.75,
      ease: 'power3.out',
      stagger: 0.08,
      scrollTrigger: { trigger: el, start: 'top 84%', once: true },
    })
  })

  if (!a?.lista.length) return null
  return (
    <Seccion id="artistas" ancho="max-w-6xl">
      <Aparecer>
        <Cinta subtitulo="Estará amenizada por">{a.titulo}</Cinta>
      </Aparecer>
      <div ref={gridRef} className="escena-3d grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-7">
        {a.lista.map((art, i) => {
          const conVideo = !!art.enlace && !!enlaceReproductor(art.enlace)
          const etiqueta = [art.tipo, art.dia && diaCorto(art.dia)].filter(Boolean).join(' · ')
          return (
            <div key={i} className="artista-card will-change-transform">
              <Tarjeta3D className="relative rounded-3xl">
                <article
                  className={`afiche brillo group relative aspect-[3/4] overflow-hidden rounded-3xl ${
                    art.recorte
                      ? 'bg-[radial-gradient(circle_at_50%_36%,rgb(247_208_96/0.32),var(--c-fondo2)_58%,var(--c-fondo))]'
                      : 'bg-fondo'
                  }`}
                >
                  {art.imagen ? (
                    <img
                      src={art.imagen}
                      alt={art.nombre}
                      loading="lazy"
                      className={
                        art.recorte
                          ? 'size-full object-contain p-3 drop-shadow-[0_12px_22px_rgba(0,0,0,0.55)] transition duration-500 group-hover:scale-105 sm:p-4'
                          : 'size-full object-cover transition duration-700 group-hover:scale-105'
                      }
                    />
                  ) : (
                    <div className="grid size-full place-items-center bg-gradient-to-br from-rojo via-oro-oscuro to-verde">
                      <span className="titulo-festivo text-5xl">{iniciales(art.nombre) || '♪'}</span>
                    </div>
                  )}
                  {art.recorte ? (
                    <>
                      <h3 className="sr-only">{art.nombre}</h3>
                      {etiqueta && (
                        <p className="absolute top-3 left-3 z-10 rounded-full border border-oro/40 bg-fondo/80 px-2.5 py-0.5 text-[10px] font-bold tracking-widest text-oro uppercase backdrop-blur-sm">
                          {etiqueta}
                        </p>
                      )}
                    </>
                  ) : (
                    <div className="absolute inset-0 z-10 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/30 to-transparent p-4 text-center">
                      {etiqueta && (
                        <p className="mx-auto rounded-full border border-oro/40 bg-fondo/80 px-3 py-0.5 text-[10px] font-bold tracking-widest text-oro uppercase">
                          {etiqueta}
                        </p>
                      )}
                      <h3 className="titulo-oro mt-2 text-lg sm:text-2xl">{art.nombre}</h3>
                    </div>
                  )}
                  {conVideo && (
                    <button
                      type="button"
                      onClick={() => setAbierto(art)}
                      aria-label={`${textos.artistas.verVideo}: ${art.nombre}`}
                      className={
                        art.recorte
                          ? 'absolute inset-0 z-20 flex cursor-pointer items-start justify-end p-3'
                          : 'absolute inset-0 z-20 flex cursor-pointer items-center justify-center'
                      }
                    >
                      <span className={art.recorte ? 'boton-play !size-10 !text-sm sm:!size-11 sm:!text-base' : 'boton-play'}>
                        ▶
                      </span>
                    </button>
                  )}
                </article>
              </Tarjeta3D>
            </div>
          )
        })}
      </div>
      {abierto && <ModalVideo artista={abierto} cerrar={cerrar} />}
    </Seccion>
  )
}
