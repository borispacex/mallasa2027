import type { Evento } from '../types'
import { diaCorto } from '../lib/fecha'
import { Aparecer, Icono, Seccion } from './ui'

const iniciales = (n: string) =>
  n
    .replace(/[[\]]/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('')

export function Artistas({ evento }: { evento: Evento }) {
  const a = evento.artistas
  if (!a?.lista.length) return null
  return (
    <Seccion id="artistas" ancho="max-w-6xl">
      <Aparecer>
        <h2 className="titulo-festivo mx-auto mb-10 max-w-3xl text-center text-[clamp(1.8rem,5.5vw,3rem)] uppercase">
          {a.titulo}
        </h2>
      </Aparecer>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
        {a.lista.map((art, i) => (
          <Aparecer key={i} retraso={i * 80}>
            <article className="brillo group overflow-hidden rounded-2xl bg-fondo shadow-2xl ring-2 ring-oro/80">
              <div className="relative aspect-[4/3] overflow-hidden">
                {art.imagen ? (
                  <img
                    src={art.imagen}
                    alt={art.nombre}
                    loading="lazy"
                    className="size-full object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="grid size-full place-items-center bg-gradient-to-br from-rojo via-oro-oscuro to-verde">
                    <span className="titulo-festivo text-5xl">{iniciales(art.nombre) || '♪'}</span>
                  </div>
                )}
              </div>
              <div className="relative z-10 p-3 sm:p-4">
                <h3 className="font-titulo text-lg leading-tight text-oro sm:text-xl">{art.nombre}</h3>
                <p className="mt-1 flex items-center gap-1 text-xs text-white/80 sm:text-sm">
                  <Icono nombre="estrella" className="size-3.5" />
                  {[art.tipo, art.dia && diaCorto(art.dia)].filter(Boolean).join(' · ')}
                </p>
              </div>
            </article>
          </Aparecer>
        ))}
      </div>
    </Seccion>
  )
}
