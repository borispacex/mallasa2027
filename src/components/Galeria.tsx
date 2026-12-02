import { useCallback, useEffect, useRef, useState } from 'react'
import type { Evento } from '../types'
import { Aparecer, Cinta, Icono, Seccion } from './ui'

export function Galeria({ evento }: { evento: Evento }) {
  const g = evento.galeria
  const [abierta, setAbierta] = useState<number | null>(null)
  const total = g?.fotos.length ?? 0
  const mover = useCallback(
    (d: number) => setAbierta((i) => (i === null ? i : (i + d + total) % total)),
    [total],
  )
  const toqueX = useRef<number | null>(null)

  useEffect(() => {
    if (abierta === null) return
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAbierta(null)
      if (e.key === 'ArrowRight') mover(1)
      if (e.key === 'ArrowLeft') mover(-1)
    }
    window.addEventListener('keydown', tecla)
    document.body.classList.add('bloqueado')
    return () => {
      window.removeEventListener('keydown', tecla)
      document.body.classList.remove('bloqueado')
    }
  }, [abierta, mover])

  if (!g || !total) return null
  const foto = abierta !== null ? g.fotos[abierta] : null

  return (
    <Seccion id="galeria" ancho="max-w-6xl">
      <Cinta>{g.titulo}</Cinta>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
        {g.fotos.map((f, i) => (
          <Aparecer key={f.src} retraso={i * 80} className={i === 0 ? 'col-span-2 md:col-span-1 md:row-span-2' : ''}>
            <button
              type="button"
              onClick={() => setAbierta(i)}
              className="group relative block size-full overflow-hidden rounded-2xl ring-4 ring-oro/90 shadow-2xl"
            >
              <img
                src={f.src}
                alt={f.pie ?? `Foto ${i + 1}`}
                loading="lazy"
                className="aspect-[4/3] size-full object-cover transition duration-500 group-hover:scale-105"
              />
              {f.pie && (
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-left text-sm font-semibold text-white">
                  {f.pie}
                </span>
              )}
            </button>
          </Aparecer>
        ))}
      </div>

      {foto && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-label="Foto ampliada"
          onClick={() => setAbierta(null)}
          onTouchStart={(e) => (toqueX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (toqueX.current === null) return
            const dx = e.changedTouches[0].clientX - toqueX.current
            if (Math.abs(dx) > 50) mover(dx < 0 ? 1 : -1)
            toqueX.current = null
          }}
        >
          <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img src={foto.src} alt={foto.pie ?? ''} className="max-h-[80vh] w-auto rounded-xl object-contain" />
            {foto.pie && <figcaption className="mt-3 text-center text-white">{foto.pie}</figcaption>}
          </figure>
          <button aria-label="Cerrar" className="absolute top-4 right-4 rounded-full bg-white/15 p-3 text-white" onClick={() => setAbierta(null)}>
            <Icono nombre="cerrar" />
          </button>
          {total > 1 && (
            <>
              <button
                aria-label="Anterior"
                className="absolute left-3 rounded-full bg-white/15 p-3 text-white"
                onClick={(e) => {
                  e.stopPropagation()
                  mover(-1)
                }}
              >
                <Icono nombre="izquierda" />
              </button>
              <button
                aria-label="Siguiente"
                className="absolute right-3 rounded-full bg-white/15 p-3 text-white"
                onClick={(e) => {
                  e.stopPropagation()
                  mover(1)
                }}
              >
                <Icono nombre="derecha" />
              </button>
            </>
          )}
        </div>
      )}
    </Seccion>
  )
}
