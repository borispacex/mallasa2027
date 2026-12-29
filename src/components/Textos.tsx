import { useRef } from 'react'
import type { Evento } from '../types'
import { gsap, useAnimacionScroll } from '../lib/animacion'
import { Aparecer, Cinta, Ornamento, Seccion } from './ui'

function Pergamino({ children, titulo }: { children: React.ReactNode; titulo?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useAnimacionScroll(ref, () => {
    const el = ref.current
    if (!el) return
    gsap.fromTo(
      el,
      { opacity: 0.25, y: 50, rotateX: 14, scale: 0.95, transformPerspective: 1000, transformOrigin: '50% 100%' },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        scale: 1,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 48%', scrub: 0.6 },
      },
    )
  })

  return (
    <div className="escena-3d">
      <div
        ref={ref}
        className="pergamino mx-auto max-w-2xl px-7 py-10 text-center will-change-transform sm:px-14 sm:py-14"
      >
        <div className="mb-5 flex items-center justify-center gap-3 text-oro-oscuro" aria-hidden>
          <span className="h-px w-10 bg-oro-oscuro/45 sm:w-16" />
          <span className="text-xs">✦</span>
          <span className="h-px w-10 bg-oro-oscuro/45 sm:w-16" />
        </div>
        {titulo && (
          <h2 className="mb-6 font-script text-4xl leading-snug text-rojo sm:text-5xl">{titulo}</h2>
        )}
        {children}
        <div className="mt-7 flex items-center justify-center gap-3 text-oro-oscuro" aria-hidden>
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
        <p className="font-script text-4xl text-rojo sm:text-5xl">{evento.anfitriones.titulo}</p>
        <p className="mt-2 font-serif text-xl font-bold tracking-wide text-tinta sm:text-2xl">
          {evento.anfitriones.nombres.join(' y ')}
        </p>
        {evento.anfitriones.subtitulo && (
          <p className="mt-0.5 font-serif text-lg font-semibold italic text-rojo">{evento.anfitriones.subtitulo}</p>
        )}
        <div className="mt-7 space-y-4 font-serif text-xl leading-relaxed text-tinta/90 sm:text-[1.4rem]">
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
        <div className="space-y-4 font-serif text-lg leading-relaxed text-tinta/90 italic sm:text-[1.3rem]">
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
        <div className="space-y-4 font-serif text-lg leading-relaxed text-tinta/90 sm:text-[1.3rem]">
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
          <div className="panel-vidrio mx-auto max-w-xl rounded-3xl px-6 py-8">
            <p className="font-script text-4xl text-oro sm:text-5xl">{evento.recibientes.titulo}</p>
            <Ornamento className="my-3" />
            <div className="space-y-1 font-serif text-2xl font-bold text-white sm:text-3xl">
              {evento.recibientes.nombres.map((n) => (
                <p key={n}>{n}</p>
              ))}
            </div>
          </div>
        </Aparecer>
      )}
      {c && (
        <Aparecer retraso={150}>
          <p className="titulo-festivo mt-14 text-[clamp(2.8rem,10vw,5rem)]">{c.titulo}</p>
          {c.texto && <p className="mt-4 font-serif text-2xl text-white/90 italic">{c.texto}</p>}
          {c.firma && (
            <p className="mt-6 text-xs font-semibold tracking-[0.28em] text-oro/80 uppercase">{c.firma}</p>
          )}
        </Aparecer>
      )}
    </Seccion>
  )
}
