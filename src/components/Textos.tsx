import { useRef } from 'react'
import type { Evento } from '../types'
import { gsap, useAnimacionScroll } from '../lib/animacion'
import { Aparecer, Cinta, Seccion } from './ui'

function Pergamino({ children, titulo }: { children: React.ReactNode; titulo?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useAnimacionScroll(ref, () => {
    const el = ref.current
    if (!el) return
    gsap.fromTo(
      el,
      { opacity: 0.2, y: 54, rotateX: 16, scale: 0.94, transformPerspective: 1000, transformOrigin: '50% 100%' },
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
      <div ref={ref} className="pergamino mx-auto max-w-2xl px-6 py-10 text-center will-change-transform sm:px-12 sm:py-12">
        {titulo && <h2 className="mb-5 font-titulo text-3xl text-rojo sm:text-4xl">{titulo}</h2>}
        {children}
      </div>
    </div>
  )
}

export function Invitacion({ evento }: { evento: Evento }) {
  return (
    <Seccion id="invitacion" ancho="max-w-3xl">
      <Pergamino>
        <p className="font-script text-3xl text-rojo sm:text-4xl">{evento.anfitriones.titulo}</p>
        <p className="mt-1 text-lg font-extrabold">{evento.anfitriones.nombres.join(' y ')}</p>
        {evento.anfitriones.subtitulo && (
          <p className="font-serif text-lg font-semibold italic text-rojo">{evento.anfitriones.subtitulo}</p>
        )}
        <div className="mt-6 space-y-4 font-serif text-xl leading-relaxed sm:text-2xl">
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
        <div className="space-y-4 font-serif text-lg leading-relaxed italic sm:text-xl">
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
        <div className="space-y-3 text-base leading-relaxed font-medium sm:text-lg">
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
            <li className="h-full rounded-2xl bg-white/10 p-5 text-white ring-1 ring-white/20 backdrop-blur">
              <span className="titulo-oro mr-2 text-2xl">✦</span>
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
          <p className="font-script text-4xl text-oro sm:text-5xl">{evento.recibientes.titulo}</p>
          <p className="mt-2 text-xl font-extrabold text-white">{evento.recibientes.nombres.join(' y ')}</p>
        </Aparecer>
      )}
      {c && (
        <Aparecer retraso={150}>
          <p className="titulo-festivo mt-12 text-[clamp(2.8rem,10vw,5rem)]">{c.titulo}</p>
          {c.texto && <p className="mt-4 font-serif text-2xl text-white/90 italic">{c.texto}</p>}
          {c.firma && <p className="mt-6 text-sm tracking-widest text-white/70 uppercase">{c.firma}</p>}
        </Aparecer>
      )}
    </Seccion>
  )
}
