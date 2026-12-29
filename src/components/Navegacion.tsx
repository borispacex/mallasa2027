import { useEffect, useState } from 'react'
import type { Evento, SeccionId } from '../types'
import textos from '../data/textos.json'

const ETIQUETAS: Partial<Record<SeccionId, string>> = textos.menu

/** Menú superior fijo. Solo en desktop (en celular se navega con scroll). */
export function Navegacion({ evento }: { evento: Evento }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const f = () => setVisible(window.scrollY > window.innerHeight * 0.6)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])

  const items = evento.secciones.filter((s) => ETIQUETAS[s])
  return (
    <nav
      aria-label="Secciones"
      className={`fixed inset-x-0 top-0 z-30 hidden border-b border-oro/20 bg-fondo/80 backdrop-blur-md transition-transform duration-300 md:block ${
        visible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-8 py-3.5">
        <a href="#portada" className="titulo-oro text-xl tracking-wide">
          {evento.advocacion} {evento.anio}
        </a>
        <ul className="flex gap-7 text-xs font-semibold tracking-[0.18em] text-white/85 uppercase">
          {items.map((s) => (
            <li key={s}>
              <a href={`#${s}`} className="transition hover:text-oro">
                {ETIQUETAS[s]}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
