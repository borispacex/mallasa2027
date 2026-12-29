import { useRef, useState } from 'react'
import type { Evento, Lugar } from '../types'
import { diaLargo } from '../lib/fecha'
import { enlaceMapaEmbebido, enlaceMaps } from '../lib/enlaces'
import { gsap, useAnimacionScroll } from '../lib/animacion'
import { Cinta, Icono, Seccion, Tarjeta3D } from './ui'
import textos from '../data/textos.json'

function TarjetaLugar({ lugar }: { lugar: Lugar }) {
  // El mapa embebido se carga solo si el invitado lo pide (es pesado en datos móviles).
  const [mapa, setMapa] = useState(false)
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white text-tinta shadow-2xl">
      <div className="h-2 bg-gradient-to-r from-rojo via-oro to-verde" />
      {lugar.imagen && (
        <img src={lugar.imagen} alt={lugar.nombre} loading="lazy" className="aspect-video w-full object-cover" />
      )}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm font-bold tracking-widest text-rojo uppercase">{lugar.titulo}</p>
        <h3 className="mt-1 font-titulo text-2xl">{lugar.nombre}</h3>
        <p className="mt-3 flex gap-2 text-[15px]">
          <Icono nombre="ubicacion" className="mt-0.5 size-5 shrink-0 text-rojo" />
          {lugar.direccion}
        </p>
        {(lugar.dia || lugar.hora) && (
          <p className="mt-2 flex gap-2 text-[15px]">
            <Icono nombre="reloj" className="mt-0.5 size-5 shrink-0 text-rojo" />
            {lugar.dia && diaLargo(lugar.dia)}
            {lugar.hora && ` · ${lugar.hora} hrs.`}
          </p>
        )}
        {mapa && (
          <iframe
            title={`Mapa de ${lugar.nombre}`}
            src={enlaceMapaEmbebido(lugar.direccion)}
            className="mt-4 aspect-video w-full rounded-xl border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        )}
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <a href={enlaceMaps(lugar.direccion, lugar.maps)} target="_blank" rel="noopener" className="boton-oro text-sm">
            <Icono nombre="ubicacion" /> {textos.lugares.comoLlegar}
          </a>
          {!mapa && (
            <button type="button" onClick={() => setMapa(true)} className="boton-borde text-sm text-tinta">
              {textos.lugares.verMapa}
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

export function Lugares({ evento }: { evento: Evento }) {
  const gridRef = useRef<HTMLDivElement>(null)

  useAnimacionScroll(gridRef, () => {
    const el = gridRef.current
    if (!el) return
    gsap.from('.lugar-card', {
      opacity: 0,
      y: 44,
      rotateX: 12,
      scale: 0.95,
      transformPerspective: 900,
      duration: 0.75,
      ease: 'power3.out',
      stagger: 0.12,
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    })
  })

  return (
    <Seccion id="lugares" ancho="max-w-6xl">
      <Cinta>{textos.lugares.titulo}</Cinta>
      <div ref={gridRef} className="escena-3d grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {evento.lugares.map((l) => (
          <div key={l.id} className="lugar-card h-full will-change-transform">
            <Tarjeta3D className="relative h-full rounded-3xl">
              <TarjetaLugar lugar={l} />
            </Tarjeta3D>
          </div>
        ))}
      </div>
    </Seccion>
  )
}
