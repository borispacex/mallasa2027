import { useRef } from 'react'
import type { Evento } from '../types'
import { gsap, useAnimacionScroll } from '../lib/animacion'
import { Cinta, Seccion, Tarjeta3D } from './ui'

/** Fotos del lugar de la fiesta. El crédito (autor y licencia) queda visible si aplica. */
export function Localidad({ evento }: { evento: Evento }) {
  const m = evento.sobreLocalidad
  const gridRef = useRef<HTMLDivElement>(null)

  useAnimacionScroll(gridRef, () => {
    const el = gridRef.current
    if (!el) return
    gsap.from('.foto-localidad', {
      opacity: 0,
      y: 24,
      rotateX: 8,
      scale: 0.96,
      transformPerspective: 900,
      duration: 0.55,
      ease: 'power3.out',
      stagger: 0.08,
      scrollTrigger: { trigger: el, start: 'top 86%', once: true },
    })
  })

  if (!m?.fotos.length) return null

  return (
    <Seccion id="mallasa" ancho="max-w-6xl">
      <Cinta subtitulo="Nuestra tierra">{m.titulo}</Cinta>
      {m.texto && <p className="mx-auto mb-9 max-w-2xl text-center font-serif text-xl italic text-white/85">{m.texto}</p>}
      <div ref={gridRef} className="escena-3d grid gap-6 md:grid-cols-3">
        {m.fotos.map((f) => (
          <div key={f.src} className="foto-localidad will-change-transform">
            <Tarjeta3D className="relative rounded-3xl">
              <figure className="group relative overflow-hidden rounded-3xl border border-oro/40 bg-fondo shadow-2xl">
                <img
                  src={f.src}
                  alt={f.pie}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-5 pt-10 pb-4 text-white">
                  <span className="font-serif text-lg font-semibold">{f.pie}</span>
                  {f.credito && f.fuente && (
                    <a href={f.fuente} target="_blank" rel="noopener" className="block text-xs text-white/70 underline">
                      Foto: {f.credito}
                    </a>
                  )}
                </figcaption>
              </figure>
            </Tarjeta3D>
          </div>
        ))}
      </div>
    </Seccion>
  )
}
