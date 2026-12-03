import type { Evento } from '../types'
import { fechaLarga, horaDe } from '../lib/fecha'
import { descargarIcs, enlaceGoogleCalendar, enlaceWhatsapp, type DatosCalendario } from '../lib/enlaces'
import { Aparecer, Cinta, Icono, Seccion } from './ui'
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
        <Icono nombre="calendario" className="mx-auto size-12 text-oro" />
        <p className="mt-3 font-script text-4xl text-oro sm:text-5xl">{textos.calendario.titulo}</p>
        <p className="mt-2 text-lg text-white">
          {fechaLarga(evento.fecha)} · {horaDe(evento.fecha)} hrs.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={enlaceGoogleCalendar(datos)} target="_blank" rel="noopener" className="boton-oro">
            <Icono nombre="calendario" /> {textos.calendario.google}
          </a>
          <button type="button" onClick={() => descargarIcs(datos, evento.slug)} className="boton-borde text-white">
            <Icono nombre="descargar" /> {textos.calendario.archivo}
          </button>
        </div>
      </Aparecer>
    </Seccion>
  )
}

export function Auspiciadores({ evento }: { evento: Evento }) {
  const a = evento.auspiciadores
  if (!a?.lista.length) return null
  return (
    <Seccion id="auspiciadores" ancho="max-w-6xl">
      <Cinta>{a.titulo}</Cinta>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {a.lista.map((x, i) => (
          <Aparecer key={i} retraso={i * 80}>
            <article className="flex h-full items-center gap-4 rounded-2xl bg-white p-4 text-tinta shadow-xl">
              {x.imagen ? (
                <img src={x.imagen} alt={x.nombre} loading="lazy" className="size-16 shrink-0 rounded-xl object-cover" />
              ) : (
                <div className="grid size-16 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-celeste to-fondo font-titulo text-2xl text-oro">
                  {x.nombre.replace(/[[\]]/g, '').charAt(0)}
                </div>
              )}
              <div className="min-w-0">
                <h3 className="font-titulo text-lg leading-tight">{x.nombre}</h3>
                {x.rubro && <p className="text-sm text-tinta/75">{x.rubro}</p>}
                {x.direccion && <p className="text-xs text-tinta/60">{x.direccion}</p>}
                {x.telefono && (
                  <div className="mt-2 flex gap-3 text-sm font-bold">
                    <a href={`tel:+${x.telefono.replace(/\D/g, '')}`} className="inline-flex items-center gap-1 text-celeste">
                      <Icono nombre="telefono" className="size-4" /> {textos.auspiciadores.llamar}
                    </a>
                    <a href={enlaceWhatsapp(x.telefono, textos.auspiciadores.mensaje)} target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-verde">
                      <Icono nombre="whatsapp" className="size-4" /> {textos.auspiciadores.whatsapp}
                    </a>
                  </div>
                )}
              </div>
            </article>
          </Aparecer>
        ))}
      </div>
    </Seccion>
  )
}
