import type { Evento } from '../types'
import { fechaLarga, horaDe } from '../lib/fecha'
import { descargarIcs, enlaceGoogleCalendar, enlaceWhatsapp, type DatosCalendario } from '../lib/enlaces'
import { Aparecer, Cinta, Icono, Ornamento, Seccion } from './ui'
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
        <div className="panel-vidrio rounded-3xl px-6 py-10 sm:px-10">
          <div className="mx-auto grid size-14 place-items-center rounded-2xl border border-oro/40 bg-oro/15 text-oro">
            <Icono nombre="calendario" className="size-7" />
          </div>
          <p className="mt-4 font-script text-4xl text-oro sm:text-5xl">{textos.calendario.titulo}</p>
          <Ornamento className="my-3" />
          <p className="font-serif text-xl text-white/90 capitalize sm:text-2xl">
            {fechaLarga(evento.fecha)} · {horaDe(evento.fecha)} hrs.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href={enlaceGoogleCalendar(datos)} target="_blank" rel="noopener" className="boton-oro text-sm">
              <Icono nombre="calendario" className="size-4" /> {textos.calendario.google}
            </a>
            <button
              type="button"
              onClick={() => descargarIcs(datos, evento.slug)}
              className="boton-borde cursor-pointer text-sm text-white"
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
  if (!a?.lista.length) return null
  return (
    <Seccion id="auspiciadores" ancho="max-w-6xl">
      <Cinta subtitulo="Auspiciadores">{a.titulo}</Cinta>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {a.lista.map((x, i) => (
          <Aparecer key={i} retraso={i * 80}>
            <article className="panel-vidrio flex h-full items-start gap-4 rounded-2xl p-5 text-white">
              {x.imagen ? (
                <img src={x.imagen} alt={x.nombre} loading="lazy" className="size-14 shrink-0 rounded-xl object-cover ring-1 ring-oro/40" />
              ) : (
                <div className="grid size-14 shrink-0 place-items-center rounded-xl border border-oro/50 bg-gradient-to-b from-oro/25 to-oro-oscuro/15 font-serif text-2xl font-bold text-oro">
                  {x.nombre.replace(/[[\]"]/g, '').charAt(0)}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <h3 className="font-serif text-lg font-bold leading-snug text-white">{x.nombre}</h3>
                {x.rubro && <p className="mt-0.5 text-sm text-oro/85">{x.rubro}</p>}
                {x.direccion && <p className="mt-1 text-xs leading-relaxed text-white/65">{x.direccion}</p>}
                {x.telefono && (
                  <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
                    <a
                      href={`tel:+${x.telefono.replace(/\D/g, '')}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-white transition hover:border-oro hover:text-oro"
                    >
                      <Icono nombre="telefono" className="size-3.5" /> {textos.auspiciadores.llamar}
                    </a>
                    <a
                      href={enlaceWhatsapp(x.telefono, textos.auspiciadores.mensaje)}
                      target="_blank"
                      rel="noopener"
                      className="inline-flex items-center gap-1.5 rounded-full border border-oro/40 bg-oro/15 px-3 py-1.5 text-oro transition hover:bg-oro hover:text-[#2b1a00]"
                    >
                      <Icono nombre="whatsapp" className="size-3.5" /> {textos.auspiciadores.whatsapp}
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
