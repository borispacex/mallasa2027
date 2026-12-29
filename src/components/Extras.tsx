import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Evento } from '../types'
import { fechaLarga, horaDe } from '../lib/fecha'
import { descargarIcs, enlaceGoogleCalendar, enlaceWhatsapp, type DatosCalendario } from '../lib/enlaces'
import { useRevelar3D } from '../lib/animacion'
import { Aparecer, Cinta, Icono, Ornamento, Seccion, Tarjeta3D } from './ui'
import textos from '../data/textos.json'

export function Calendario({ evento }: { evento: Evento }) {
  const principal = evento.lugares.find((l) => l.dia === evento.fecha.slice(0, 10)) ?? evento.lugares[0]
  const datos: DatosCalendario = {
    titulo: evento.og?.titulo ?? `${evento.titulo} · ${evento.advocacion}`,
    inicio: evento.fecha,
    fin: evento.fechaFin ?? new Date(Date.parse(evento.fecha) + 8 * 3_600_000).toISOString(),
    lugar: principal ? `${principal.nombre}, ${principal.direccion}` : evento.localidad,
    detalle: `${evento.lema}. ${evento.anfitriones.titulo}: ${evento.anfitriones.nombres.join(' y ')}. ${location.href}`,
  }
  return (
    <Seccion id="calendario" ancho="max-w-3xl" className="text-center">
      <Aparecer>
        <div className="mx-auto max-w-xl px-4 py-4">
          <div className="mx-auto grid size-14 place-items-center rounded-2xl border border-oro/45 bg-oro/15 text-oro">
            <Icono nombre="calendario" className="size-7" />
          </div>
          <p className="mt-4 font-script text-4xl text-oro sm:text-5xl">{textos.calendario.titulo}</p>
          <Ornamento className="my-3" />
          <p className="font-serif text-xl text-white/95 capitalize sm:text-2xl">
            {fechaLarga(evento.fecha)} · {horaDe(evento.fecha)} hrs.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href={enlaceGoogleCalendar(datos)} target="_blank" rel="noopener" className="boton-oro min-h-11 text-sm">
              <Icono nombre="calendario" className="size-4" /> {textos.calendario.google}
            </a>
            <button
              type="button"
              onClick={() => descargarIcs(datos, evento.slug)}
              className="boton-borde min-h-11 cursor-pointer text-sm text-white"
            >
              <Icono nombre="descargar" className="size-4" /> {textos.calendario.archivo}
            </button>
          </div>
        </div>
      </Aparecer>
    </Seccion>
  )
}

export function Auspiciadores({ evento }: { evento: Evento }) {
  const a = evento.auspiciadores
  const gridRef = useRef<HTMLDivElement>(null)
  const [zoom, setZoom] = useState<{ src: string; titulo: string } | null>(null)
  const cerrarZoom = useCallback(() => setZoom(null), [])

  useRevelar3D(gridRef, '.servicio-card', { y: 22, rotateX: 8, stagger: 0.08, duration: 0.52 })

  useEffect(() => {
    if (!zoom) return
    document.body.classList.add('bloqueado')
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && cerrarZoom()
    window.addEventListener('keydown', tecla)
    return () => {
      document.body.classList.remove('bloqueado')
      window.removeEventListener('keydown', tecla)
    }
  }, [zoom, cerrarZoom])

  if (!a?.lista.length) return null

  return (
    <Seccion id="auspiciadores" ancho="max-w-6xl">
      <Cinta subtitulo="Producción">{a.titulo}</Cinta>
      <div ref={gridRef} className="escena-3d grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {a.lista.map((x, i) => (
          <div key={i} className="servicio-card h-full">
            <Tarjeta3D className="relative h-full rounded-2xl">
              <article className="panel-vidrio flex h-full flex-col overflow-hidden rounded-2xl text-white">
                {x.imagen ? (
                  <button
                    type="button"
                    onClick={() => setZoom({ src: x.imagen!, titulo: x.nombre })}
                    aria-label={`Ampliar tarjeta de ${x.nombre}`}
                    className="group relative aspect-[16/9] w-full cursor-zoom-in overflow-hidden bg-black/40 text-left"
                  >
                    <img
                      src={x.imagen}
                      alt={x.nombre}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-300 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-fondo/75 via-transparent to-transparent" />
                    {x.categoria && (
                      <span className="absolute bottom-2 left-2.5 rounded-full border border-oro/50 bg-fondo/90 px-2 py-0.5 text-[9px] font-bold tracking-[0.16em] text-oro uppercase backdrop-blur-sm sm:text-[10px]">
                        {x.categoria}
                      </span>
                    )}
                  </button>
                ) : (
                  <div className="h-1 bg-gradient-to-r from-oro-oscuro via-oro to-oro-oscuro" />
                )}

                <div className="flex flex-1 flex-col p-3 text-center sm:p-4">
                  <h3 className="font-serif text-base font-bold leading-tight text-white sm:text-lg">{x.nombre}</h3>
                  {x.rubro && <p className="mt-1 text-[11px] leading-snug text-white/80 sm:text-xs">{x.rubro}</p>}
                  {x.telefono && (
                    <div className="mt-auto flex items-center justify-center gap-1.5 pt-3">
                      <a
                        href={`tel:+${x.telefono.replace(/\D/g, '')}`}
                        aria-label={`Llamar a ${x.nombre}`}
                        className="boton-borde grid size-9 !p-0 text-white sm:size-10"
                      >
                        <Icono nombre="telefono" className="size-4" />
                      </a>
                      <a
                        href={enlaceWhatsapp(x.telefono, textos.auspiciadores.mensaje)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="boton-oro min-h-9 !py-1.5 !px-3 text-[11px] sm:min-h-10 sm:text-xs"
                      >
                        <Icono nombre="whatsapp" className="size-3.5" /> {textos.auspiciadores.whatsapp}
                      </a>
                    </div>
                  )}
                </div>
              </article>
            </Tarjeta3D>
          </div>
        ))}
      </div>

      {zoom &&
        createPortal(
          <div
            className="modal-fondo fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={zoom.titulo}
            onClick={cerrarZoom}
          >
            <div
              className="modal-caja relative flex max-h-[90dvh] max-w-3xl flex-col overflow-hidden rounded-2xl border border-oro/40 bg-fondo shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 border-b border-oro/20 px-4 py-3">
                <h3 className="min-w-0 truncate font-serif text-lg font-bold text-oro">{zoom.titulo}</h3>
                <button
                  type="button"
                  onClick={cerrarZoom}
                  aria-label="Cerrar"
                  className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition active:scale-[0.96]"
                >
                  <Icono nombre="cerrar" className="size-5" />
                </button>
              </div>
              <div className="overflow-auto p-2">
                <img src={zoom.src} alt={zoom.titulo} className="mx-auto max-h-[76dvh] w-auto rounded-xl object-contain" />
              </div>
            </div>
          </div>,
          document.body,
        )}
    </Seccion>
  )
}
