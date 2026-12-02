import type { Evento } from '../types'
import { Aparecer, Cinta, Seccion } from './ui'

/** Fotos del lugar de la fiesta. El crédito (autor y licencia) debe quedar visible. */
export function Localidad({ evento }: { evento: Evento }) {
  const m = evento.sobreLocalidad
  if (!m?.fotos.length) return null

  return (
    <Seccion id="mallasa" ancho="max-w-6xl">
      <Cinta>{m.titulo}</Cinta>
      {m.texto && <p className="mx-auto mb-8 max-w-2xl text-center text-lg">{m.texto}</p>}
      <div className="grid gap-5 md:grid-cols-3">
        {m.fotos.map((f, i) => (
          <Aparecer key={f.src} retraso={i * 100}>
            <figure className="overflow-hidden rounded-2xl shadow-2xl ring-4 ring-oro/90">
              <img src={f.src} alt={f.pie} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <figcaption className="bg-black/50 p-3 text-sm text-white">
                <span className="font-semibold">{f.pie}</span>
                <a href={f.fuente} target="_blank" rel="noopener" className="block text-xs text-white/70 underline">
                  Foto: {f.credito}
                </a>
              </figcaption>
            </figure>
          </Aparecer>
        ))}
      </div>
    </Seccion>
  )
}
