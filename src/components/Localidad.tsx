import { useRef } from 'react'
import type { Evento } from '../types'
import { gsap, useAnimacionScroll } from '../lib/animacion'
import { Cinta, Seccion, Tarjeta3D } from './ui'

/** Fotos del lugar de la fiesta. El crédito (autor y licencia) debe quedar visible si aplica. */
export function Localidad({ evento }: { evento: Evento }) {
  const m = evento.sobreLocalidad
  const gridRef = useRef<HTMLDivElement>(null)

  useAnimacionScroll(gridRef, () => {
    const el = gridRef.current
    if (!el) return
    gsap.from('.foto-localidad', {
      opacity: 0,
      y: 44,
      rotateX: 12,
      scale: 0.94,
      transformPerspective: 900,
      duration: 0.75,
      ease: 'power3.out',
      stagger: 0.12,
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    })
  })

  if (!m?.fotos.length) return null

  return (
    <Seccion id="mallasa" ancho="max-w-6xl">
      <Cinta>{m.titulo}</Cinta>
      {m.texto && <p className="mx-auto mb-8 max-w-2xl text-center text-lg">{m.texto}</p>}
      <div ref={gridRef} className="escena-3d grid gap-5 md:grid-cols-3">
        {m.fotos.map((f) => (
          <div key={f.src} className="foto-localidad will-change-transform">
            <Tarjeta3D className="relative rounded-2xl">
              <figure className="overflow-hidden rounded-2xl shadow-2xl ring-4 ring-oro/90">
                <img src={f.src} alt={f.pie} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <figcaption className="bg-black/50 p-3 text-sm text-white">
                  <span className="font-semibold">{f.pie}</span>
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
