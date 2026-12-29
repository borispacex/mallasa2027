import { useRef, useState } from 'react'
import type { Evento, Lugar } from '../types'
import { diaLargo } from '../lib/fecha'
import { enlaceMapaEmbebido, enlaceMaps } from '../lib/enlaces'
import { gsap, useAnimacionScroll } from '../lib/animacion'
import { Cinta, Icono, Seccion, Tarjeta3D } from './ui'
import textos from '../data/textos.json'

function TarjetaLugar({ lugar }: { lugar: Lugar }) {
  // El mapa embebido se carga solo si el invitado lo pide (cuida datos móviles).
  const [mapa, setMapa] = useState(false)
  const [cargandoMapa, setCargandoMapa] = useState(true)
  return (
    <article className="panel-vidrio flex h-full flex-col overflow-hidden rounded-3xl text-white">
      {lugar.imagen ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <img
            src={lugar.imagen}
            alt={lugar.nombre}
            loading="lazy"
            className="size-full object-cover transition-transform duration-300 [@media(hover:hover)_and_(pointer:fine)]:hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-fondo/90 via-transparent to-transparent" />
          <span className="absolute bottom-3 left-5 rounded-full border border-oro/50 bg-fondo/80 px-3 py-0.5 text-[11px] font-bold tracking-[0.2em] text-oro uppercase backdrop-blur">
            {lugar.titulo}
          </span>
        </div>
      ) : (
        <div className="h-1 bg-gradient-to-r from-oro-oscuro via-oro to-oro-oscuro" />
      )}

      <div className="flex flex-1 flex-col p-6">
        {!lugar.imagen && (
          <p className="text-[11px] font-bold tracking-[0.24em] text-oro uppercase">{lugar.titulo}</p>
        )}
        <h3 className="mt-1 font-serif text-2xl font-bold text-white">{lugar.nombre}</h3>

        <div className="mt-4 space-y-2.5 text-sm text-white/85">
          <p className="flex gap-2.5">
            <Icono nombre="ubicacion" className="mt-0.5 size-4 shrink-0 text-oro" />
            <span>{lugar.direccion}</span>
          </p>
          {(lugar.dia || lugar.hora) && (
            <p className="flex gap-2.5">
              <Icono nombre="reloj" className="mt-0.5 size-4 shrink-0 text-oro" />
              <span className="capitalize">
                {lugar.dia && diaLargo(lugar.dia)}
                {lugar.hora && ` · ${lugar.hora} hrs.`}
              </span>
            </p>
          )}
        </div>

        {mapa && (
          <div className="relative mt-4 aspect-video w-full overflow-hidden rounded-2xl border border-oro/25 bg-fondo/80">
            {cargandoMapa && (
              <div className="absolute inset-0 flex items-center justify-center text-xs font-semibold tracking-widest text-oro/85 uppercase">
                Cargando mapa…
              </div>
            )}
            <iframe
              title={`Mapa de ${lugar.nombre}`}
              src={enlaceMapaEmbebido(lugar.direccion)}
              onLoad={() => setCargandoMapa(false)}
              className="size-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}

        <div className="mt-auto flex flex-wrap gap-2.5 pt-6">
          <a href={enlaceMaps(lugar.direccion, lugar.maps)} target="_blank" rel="noopener" className="boton-oro !py-2.5 !px-5 text-xs">
            <Icono nombre="ubicacion" className="size-4" /> {textos.lugares.comoLlegar}
          </a>
          {!mapa && (
            <button
              type="button"
              onClick={() => setMapa(true)}
              className="boton-borde cursor-pointer !py-2.5 !px-4 text-xs text-white"
            >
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

  return (
    <Seccion id="lugares" ancho="max-w-6xl">
      <Cinta subtitulo="Ubicaciones">{textos.lugares.titulo}</Cinta>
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
