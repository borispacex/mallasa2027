export interface ItemSeccion {
  id: string
  etiqueta: string
}

/**
 * Menú flotante lateral derecho de puntitos dorados (funciona en celular y computadora).
 * Ilumina la sección actual conforme bajas el scroll natural y permite saltar a cualquier parte.
 */
export function IndicadorLateral({
  items,
  activo,
  alIr,
}: {
  items: ItemSeccion[]
  activo: number
  alIr: (id: string) => void
}) {
  return (
    <aside
      aria-label="Menú rápido de secciones"
      className="fixed top-1/2 right-1.5 z-30 flex -translate-y-1/2 flex-col items-end gap-1 sm:right-5 sm:gap-2.5"
    >
      {items.map((item, i) => {
        const esActual = i === activo
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => alIr(item.id)}
            aria-label={`Ir a ${item.etiqueta}`}
            aria-current={esActual ? 'location' : undefined}
            className="group flex cursor-pointer items-center gap-2 py-1.5 pr-0.5 pl-3 focus-visible:outline-none sm:py-1 sm:pr-1"
          >
            {/* Etiqueta flotante: siempre visible en desktop para el activo y al pasar cursor */}
            <span
              className={`hidden rounded-full bg-fondo/85 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase backdrop-blur transition-opacity duration-200 md:inline-block ${
                esActual
                  ? 'text-oro opacity-100 ring-1 ring-oro/45'
                  : 'text-white/85 opacity-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100'
              }`}
            >
              {item.etiqueta}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                esActual
                  ? 'h-4 w-1.5 bg-oro shadow-[0_0_8px_var(--c-oro)] ring-1 ring-fondo/80 sm:h-6 sm:w-2'
                  : 'size-1.5 bg-white/55 shadow-[0_1px_4px_rgba(0,0,0,0.7)] sm:size-2 [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-oro/90'
              }`}
            />
          </button>
        )
      })}
    </aside>
  )
}
