import { useEffect, useState } from 'react'
import type { Evento } from '../types'
import type { ItemSeccion } from './IndicadorLateral'

/** Cabecera minimalista flotante: muestra la marca y la sección actual al bajar el scroll. */
export function Navegacion({
  evento,
  items,
  activo,
  alIr,
}: {
  evento: Evento
  items: ItemSeccion[]
  activo: number
  alIr: (id: string) => void
}) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const f = () => setVisible(window.scrollY > window.innerHeight * 0.35)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])

  const actual = items[activo]
  return (
    <nav
      aria-label="Encabezado"
      className={`pointer-events-none fixed inset-x-0 top-3 z-30 hidden items-center justify-between px-7 transition-all duration-300 md:flex ${
        visible ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
      }`}
    >
      <button
        type="button"
        onClick={() => alIr('portada')}
        className="panel-vidrio pointer-events-auto cursor-pointer rounded-full px-4 py-1.5 transition active:scale-[0.97]"
      >
        <span className="titulo-oro text-base tracking-wide">
          {evento.advocacion} {evento.anio}
        </span>
      </button>

      {actual && (
        <div className="panel-vidrio flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-white/90 uppercase">
          <span className="font-bold text-oro tabular-nums">
            {String(activo + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
          <span className="text-oro/50">·</span>
          <span>{actual.etiqueta}</span>
        </div>
      )}
    </nav>
  )
}
