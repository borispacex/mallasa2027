import { useRef } from 'react'
import type { Evento } from '../types'
import { useRevelar3D } from '../lib/animacion'
import { Aparecer, Cinta, Ornamento, Seccion } from './ui'

function Pergamino({ children, titulo }: { children: React.ReactNode; titulo?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useRevelar3D(ref, undefined, { y: 24, rotateX: 8, duration: 0.55 })

  return (
    <div className="escena-3d">
      <div
        ref={ref}
        className="pergamino mx-auto max-w-2xl px-5 py-7 text-center sm:px-14 sm:py-13"
      >
        <div className="mb-4 flex items-center justify-center gap-3 text-oro-oscuro sm:mb-5" aria-hidden>
          <span className="h-px w-10 bg-oro-oscuro/45 sm:w-16" />
          <span className="text-xs">✦</span>
          <span className="h-px w-10 bg-oro-oscuro/45 sm:w-16" />
        </div>
        {titulo && (
          <h2 className="mb-4 font-script text-[clamp(1.85rem,7vw,3.1rem)] leading-snug text-rojo sm:mb-6">
            {titulo}
          </h2>
        )}
        {children}
        <div className="mt-5 flex items-center justify-center gap-3 text-oro-oscuro sm:mt-7" aria-hidden>
          <span className="h-px w-10 bg-oro-oscuro/45 sm:w-16" />
          <span className="text-xs">✦</span>
          <span className="h-px w-10 bg-oro-oscuro/45 sm:w-16" />
        </div>
      </div>
    </div>
  )
}

export function Invitacion({ evento }: { evento: Evento }) {
  return (
    <Seccion id="invitacion" ancho="max-w-3xl">
      <Pergamino>
        <p className="font-script text-[clamp(1.95rem,7.2vw,3.2rem)] leading-tight text-rojo">
          {evento.anfitriones.titulo}
        </p>
        <ul className="mt-2 flex flex-col items-center gap-0.5 font-serif text-[20px] leading-snug font-bold tracking-[0.02em] text-[#111912] drop-shadow-[0_1px_0_rgba(255,248,220,0.95)] sm:mt-2.5 sm:gap-1 sm:text-[1.75rem]">
          {evento.anfitriones.nombres.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        {evento.anfitriones.subtitulo && (
          <p className="mt-1 font-serif text-[17px] font-bold italic text-rojo sm:text-[1.3rem]">
            {evento.anfitriones.subtitulo}
          </p>
        )}
        <div className="mt-5 space-y-3.5 font-serif text-[16.5px] leading-[1.62] text-tinta/90 sm:mt-7 sm:space-y-4 sm:text-[1.35rem]">
          {evento.textoInvitacion.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </Pergamino>
    </Seccion>
  )
}

export function Oracion({ evento }: { evento: Evento }) {
  if (!evento.oracion) return null
  return (
    <Seccion id="oracion" ancho="max-w-3xl">
      <Pergamino titulo={evento.oracion.titulo}>
        <div className="space-y-3.5 font-serif text-[16px] leading-[1.65] text-tinta/90 italic sm:space-y-4 sm:text-[1.28rem]">
          {evento.oracion.parrafos.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </Pergamino>
    </Seccion>
  )
}

export function Agradecimiento({ evento }: { evento: Evento }) {
  if (!evento.agradecimiento) return null
  return (
    <Seccion id="agradecimiento" ancho="max-w-3xl">
      <Pergamino titulo={evento.agradecimiento.titulo}>
        <div className="space-y-3.5 font-serif text-[16px] leading-[1.65] text-tinta/90 sm:space-y-4 sm:text-[1.28rem]">
          {evento.agradecimiento.parrafos.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </Pergamino>
    </Seccion>
  )
}

export function Recomendaciones({ evento }: { evento: Evento }) {
  const r = evento.recomendaciones
  if (!r) return null
  return (
    <Seccion id="recomendaciones" ancho="max-w-3xl">
      <Cinta>{r.titulo}</Cinta>
      <ul className="grid gap-4 sm:grid-cols-2">
        {r.items.map((item, i) => (
          <Aparecer key={i} retraso={i * 80}>
            <li className="panel-vidrio h-full rounded-2xl p-5 text-white/95">
              <span className="mr-2 text-oro">✦</span>
              {item}
            </li>
          </Aparecer>
        ))}
      </ul>
    </Seccion>
  )
}

export function Cierre({ evento }: { evento: Evento }) {
  const c = evento.cierre
  return (
    <Seccion id="cierre" ancho="max-w-3xl" className="text-center">
      {evento.recibientes && (
        <Aparecer>
          <div className="panel-vidrio mx-auto max-w-xl rounded-3xl px-5 py-6 sm:px-6 sm:py-8">
            <p className="font-script text-[clamp(1.9rem,7vw,3rem)] text-oro">{evento.recibientes.titulo}</p>
            <Ornamento className="my-2.5 sm:my-3" />
            <div className="space-y-1 font-serif text-xl font-bold text-white sm:text-3xl">
              {evento.recibientes.nombres.map((n) => (
                <p key={n}>{n}</p>
              ))}
            </div>
          </div>
        </Aparecer>
      )}
      {c && (
        <Aparecer retraso={150}>
          <p className="titulo-festivo mt-10 text-[clamp(2.2rem,9vw,4.6rem)] sm:mt-14">{c.titulo}</p>
          {c.texto && <p className="mt-3 font-serif text-lg text-white/90 italic sm:mt-4 sm:text-2xl">{c.texto}</p>}
          {c.firma && (
            <p className="mt-5 text-[11px] font-semibold tracking-[0.24em] text-oro/80 uppercase sm:mt-6 sm:text-xs sm:tracking-[0.28em]">{c.firma}</p>
          )}
        </Aparecer>
      )}
    </Seccion>
  )
}
