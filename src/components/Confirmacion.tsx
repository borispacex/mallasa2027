import { useState } from 'react'
import type { Evento, Invitado } from '../types'
import { diaCorto, diaLargo } from '../lib/fecha'
import { enlaceWhatsapp } from '../lib/enlaces'
import { Aparecer, Cinta, Icono, Seccion } from './ui'
import textos from '../data/textos.json'
import { rellenar } from '../lib/texto'

/** Confirmación sin backend: arma un mensaje de WhatsApp prellenado. */
export function Confirmacion({ evento, invitado }: { evento: Evento; invitado: Invitado }) {
  const [nombre, setNombre] = useState(invitado.nombre ?? '')
  const [asiste, setAsiste] = useState(true)
  const [cantidad, setCantidad] = useState(invitado.cupos)
  const [dias, setDias] = useState<string[]>(evento.cronograma.map((d) => d.dia))
  const [mensaje, setMensaje] = useState('')

  const alternarDia = (d: string) =>
    setDias((xs) => (xs.includes(d) ? xs.filter((x) => x !== d) : [...xs, d].sort()))

  const m = textos.mensajeConfirmacion
  const fiesta = rellenar(evento.tipo === 'preste' ? m.fiestaPreste : m.fiestaOtra, {
    advocacion: evento.advocacion,
    anio: evento.anio,
  })
  const texto = [
    rellenar(m.saludo, { nombre: nombre.trim() || m.sinNombre }),
    rellenar(asiste ? m.asiste : m.noAsiste, { fiesta }),
    asiste ? rellenar(m.personas, { cantidad }) : '',
    asiste && evento.cronograma.length > 1 ? rellenar(m.dias, { dias: dias.map(diaCorto).join(', ') || '—' }) : '',
    mensaje.trim() ? rellenar(m.mensaje, { mensaje: mensaje.trim() }) : '',
  ]
    .filter(Boolean)
    .join('\n')

  const limite = evento.rsvp.fechaLimite
  const campo = 'w-full rounded-xl border-2 border-tinta/20 bg-white px-4 py-3 text-tinta outline-none focus:border-oro-oscuro'

  return (
    <Seccion id="confirmacion" ancho="max-w-3xl">
      <Cinta>{textos.confirmacion.titulo}</Cinta>
      <Aparecer>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="rounded-3xl bg-pergamino p-6 text-tinta shadow-2xl ring-4 ring-oro sm:p-10"
        >
          <p className="text-center font-semibold">
            {textos.cupos.antes} <span className="font-titulo text-2xl text-rojo">{invitado.cupos}</span>{' '}
            {invitado.cupos === 1 ? textos.cupos.lugar : textos.cupos.lugares} {textos.cupos.despues}.
            {limite && (
              <>
                <br />
                {textos.confirmacion.fechaLimite} <strong>{diaLargo(limite).toLowerCase()}</strong>.
              </>
            )}
          </p>

          <label className="mt-6 block text-sm font-bold">
            {textos.confirmacion.nombre}
            <input className={`${campo} mt-1`} value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder={textos.confirmacion.nombreEjemplo} />
          </label>

          <fieldset className="mt-5 grid grid-cols-2 gap-3">
            <legend className="mb-1 text-sm font-bold">{textos.confirmacion.pregunta}</legend>
            {[
              [true, textos.confirmacion.si],
              [false, textos.confirmacion.no],
            ].map(([v, t]) => (
              <label
                key={String(v)}
                className={`cursor-pointer rounded-xl border-2 px-4 py-3 text-center font-bold transition ${
                  asiste === v ? 'border-oro-oscuro bg-oro text-[#3a2300]' : 'border-tinta/20 bg-white'
                }`}
              >
                <input type="radio" name="asiste" className="sr-only" checked={asiste === v} onChange={() => setAsiste(v as boolean)} />
                {t as string}
              </label>
            ))}
          </fieldset>

          {asiste && (
            <>
              <label className="mt-5 block text-sm font-bold">
                {textos.confirmacion.cuantas}
                <select className={`${campo} mt-1`} value={cantidad} onChange={(e) => setCantidad(Number(e.target.value))}>
                  {Array.from({ length: invitado.cupos }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? textos.confirmacion.persona : textos.confirmacion.personas}
                    </option>
                  ))}
                </select>
              </label>
              {evento.cronograma.length > 1 && (
                <fieldset className="mt-5">
                  <legend className="mb-2 text-sm font-bold">{textos.confirmacion.queDias}</legend>
                  <div className="flex flex-wrap gap-2">
                    {evento.cronograma.map((d) => (
                      <label
                        key={d.dia}
                        className={`cursor-pointer rounded-full border-2 px-4 py-2 text-sm font-bold transition ${
                          dias.includes(d.dia) ? 'border-celeste bg-celeste text-white' : 'border-tinta/20 bg-white'
                        }`}
                      >
                        <input type="checkbox" className="sr-only" checked={dias.includes(d.dia)} onChange={() => alternarDia(d.dia)} />
                        {diaCorto(d.dia)}
                        {d.titulo ? ` · ${d.titulo}` : ''}
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}
            </>
          )}

          <label className="mt-5 block text-sm font-bold">
            {textos.confirmacion.mensaje}
            <textarea className={`${campo} mt-1 min-h-24`} value={mensaje} onChange={(e) => setMensaje(e.target.value)} placeholder={textos.confirmacion.mensajeEjemplo} />
          </label>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {evento.rsvp.contactos.map((c) => (
              <a
                key={c.etiqueta}
                href={enlaceWhatsapp(c.numero, texto)}
                target="_blank"
                rel="noopener"
                className="boton-oro"
                aria-disabled={!nombre.trim()}
                onClick={(e) => {
                  if (!nombre.trim()) {
                    e.preventDefault()
                    alert(textos.confirmacion.faltaNombre)
                  }
                }}
              >
                <Icono nombre="whatsapp" /> {c.etiqueta}
              </a>
            ))}
          </div>
          {evento.rsvp.googleForm && (
            <a href={evento.rsvp.googleForm} target="_blank" rel="noopener" className="boton-borde mt-3 w-full text-tinta">
              {textos.confirmacion.formulario}
            </a>
          )}
        </form>
      </Aparecer>
    </Seccion>
  )
}
