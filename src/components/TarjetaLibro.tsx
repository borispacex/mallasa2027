import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Evento } from '../types'
import { useRevelar3D } from '../lib/animacion'
import { obtenerEntornoNavegador } from '../lib/navegador'
import { sonidoPasarPagina } from '../lib/sonido'
import { Cinta, Icono, Seccion } from './ui'

type Vista = 0 | 1 | 2

const PASOS: { id: Vista; etiqueta: string; pista: string }[] = [
  { id: 0, etiqueta: 'Portada', pista: 'Toca el centro para ampliar · borde derecho para abrir' },
  { id: 1, etiqueta: 'Interior', pista: 'Toca una página para ampliar · bordes para cambiar' },
  { id: 2, etiqueta: 'Cartelera', pista: 'Toca el centro para ampliar · borde izquierdo para volver' },
]

/** Zona lateral invisible (>= 44 px) para pasar de hoja sin tapar el arte de la invitación. */
function BordePasar({
  lado,
  etiqueta,
  alTocar,
}: {
  lado: 'izquierda' | 'derecha'
  etiqueta: string
  alTocar: () => void
}) {
  const izq = lado === 'izquierda'
  return (
    <button
      type="button"
      onClick={alTocar}
      aria-label={etiqueta}
      className={`absolute inset-y-0 z-20 w-[26%] min-w-11 cursor-pointer transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-oro ${
        izq
          ? 'left-0 bg-gradient-to-r from-oro/25 to-transparent opacity-0 [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-100'
          : 'right-0 bg-gradient-to-l from-oro/25 to-transparent opacity-0 [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-100'
      }`}
    />
  )
}

/**
 * Invitación física interactiva tipo libro/díptico 3D:
 * - Zonas laterales invisibles pasan de hoja con sonido de papel sin tapar la imagen.
 * - El centro de cada página abre el visor ampliado.
 * - Soporta swipe táctil y selector inferior Portada / Interior / Cartelera.
 */
export function TarjetaLibro({ evento }: { evento: Evento }) {
  const t = evento.tarjetaFisica
  const [vista, setVista] = useState<Vista>(0)
  const [zoomIndice, setZoomIndice] = useState<number | null>(null)
  const toqueX = useRef<number | null>(null)
  const zoomToqueX = useRef<number | null>(null)
  const escenaRef = useRef<HTMLDivElement>(null)
  const ligero = obtenerEntornoNavegador().modoLigero
  useRevelar3D(escenaRef, undefined, { y: 20, rotateX: 4, duration: 0.52 })

  const paginasZoom = useMemo(
    () =>
      t
        ? [
            { src: t.portada, titulo: 'Portada', vista: 0 as Vista },
            { src: t.interiorIzq, titulo: 'Oración, Invitación y Agradecimiento', vista: 1 as Vista },
            { src: t.interiorDer, titulo: 'Programa oficial', vista: 1 as Vista },
            { src: t.contraportada, titulo: 'Cartelera Musical', vista: 2 as Vista },
          ]
        : [],
    [t],
  )

  const cerrarZoom = useCallback(() => setZoomIndice(null), [])

  const irAZoom = useCallback(
    (destino: number) => {
      if (!paginasZoom.length) return
      const indice = (destino + paginasZoom.length) % paginasZoom.length
      setZoomIndice((actual) => {
        if (actual !== indice) sonidoPasarPagina()
        return indice
      })
      setVista(paginasZoom[indice].vista)
    },
    [paginasZoom],
  )

  const zoomAnterior = useCallback(() => {
    if (zoomIndice !== null) irAZoom(zoomIndice - 1)
  }, [zoomIndice, irAZoom])

  const zoomSiguiente = useCallback(() => {
    if (zoomIndice !== null) irAZoom(zoomIndice + 1)
  }, [zoomIndice, irAZoom])

  useEffect(() => {
    if (zoomIndice === null) return
    document.body.classList.add('bloqueado')
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') cerrarZoom()
      else if (e.key === 'ArrowLeft') zoomAnterior()
      else if (e.key === 'ArrowRight') zoomSiguiente()
    }
    window.addEventListener('keydown', tecla)
    return () => {
      document.body.classList.remove('bloqueado')
      window.removeEventListener('keydown', tecla)
    }
  }, [zoomIndice, cerrarZoom, zoomAnterior, zoomSiguiente])

  if (!t) return null

  const zoomActual = zoomIndice !== null ? paginasZoom[zoomIndice] : null

  const irA = (destino: Vista) => {
    setVista((actual) => {
      if (actual !== destino) sonidoPasarPagina()
      return destino
    })
  }
  const anterior = () => {
    if (vista > 0) irA((vista - 1) as Vista)
  }
  const siguiente = () => {
    if (vista < 2) irA((vista + 1) as Vista)
  }

  const alTocarInicio = (e: React.TouchEvent) => {
    toqueX.current = e.touches[0].clientX
  }
  const alTocarFin = (e: React.TouchEvent) => {
    if (toqueX.current === null) return
    const dx = e.changedTouches[0].clientX - toqueX.current
    toqueX.current = null
    if (dx < -40) siguiente()
    else if (dx > 40) anterior()
  }

  // Desplazamiento horizontal puro (sin rotateX) para evitar cortes 3D al girar la hoja
  const desplazamientoCuerpo =
    vista === 0 ? 'translateX(-25%)' : vista === 2 ? 'translateX(25%)' : 'translateX(0%)'

  return (
    <Seccion id="tarjeta" ancho="max-w-5xl">
      <Cinta>{t.titulo ?? 'Nuestra Invitación'}</Cinta>

      <div ref={escenaRef} className="flex flex-col items-center">
        {/* Escena 3D sin overflow-clip interno para que la hoja gire libremente sin cortarse */}
        <div
          className="libro-escena relative w-full max-w-[660px] py-4 select-none sm:py-6"
          onTouchStart={alTocarInicio}
          onTouchEnd={alTocarFin}
        >
          {/* Contenedor con proporción de díptico abierto (2 páginas 867x1280 lado a lado ≈ 1.35:1) */}
          <div className="relative mx-auto aspect-[1.35/1] w-full">
            <div className="libro-cuerpo size-full" style={{ transform: desplazamientoCuerpo }}>
              {/* Hoja trasera: frente = Interior Derecho (Programa) · dorso = Contraportada (Cartelera) */}
              <div
                className="libro-hoja"
                style={{
                  transform:
                    vista === 2
                      ? 'translateZ(2px) rotateY(-180deg)'
                      : vista === 1
                        ? 'translateZ(1px) rotateY(0deg)'
                        : 'translateZ(0px) rotateY(0deg)',
                  zIndex: vista === 2 ? 20 : 10,
                }}
              >
                {/* Interior Derecho: centro amplía · borde derecho invisible pasa a Cartelera */}
                <div
                  className={`libro-cara overflow-hidden rounded-r-xl border border-oro/45 bg-fondo shadow-[0_18px_40px_rgba(0,0,0,0.42)] ${
                    vista === 1 ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                >
                  <img
                    src={t.interiorDer}
                    alt="Interior derecho: Programa oficial"
                    loading="lazy"
                    decoding="async"
                    className="pointer-events-none size-full object-cover"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black/35 to-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => setZoomIndice(2)}
                    aria-label="Ampliar Programa oficial"
                    className="absolute inset-0 z-10 cursor-zoom-in"
                  />
                  {vista === 1 && (
                    <BordePasar lado="derecha" etiqueta="Ir a Cartelera Musical" alTocar={() => irA(2)} />
                  )}
                </div>

                {/* Dorso: Contraportada (Cartelera) · centro amplía · borde izquierdo invisible vuelve a Interior */}
                <div
                  className={`libro-cara libro-dorso overflow-hidden rounded-l-xl border border-oro/45 bg-fondo shadow-[0_18px_40px_rgba(0,0,0,0.42)] ${
                    vista === 2 ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                >
                  <img
                    src={t.contraportada}
                    alt="Contraportada: Cartelera Musical"
                    loading="lazy"
                    decoding="async"
                    className="pointer-events-none size-full object-cover"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 right-0 w-5 bg-gradient-to-l from-black/30 to-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => setZoomIndice(3)}
                    aria-label="Ampliar Cartelera Musical"
                    className="absolute inset-0 z-10 cursor-zoom-in"
                  />
                  {vista === 2 && (
                    <BordePasar lado="izquierda" etiqueta="Volver al interior" alTocar={() => irA(1)} />
                  )}
                </div>
              </div>

              {/* Hoja frontal: frente = Portada · dorso = Interior Izquierdo */}
              <div
                className="libro-hoja"
                style={{
                  transform:
                    vista === 0
                      ? 'translateZ(2px) rotateY(0deg)'
                      : vista === 1
                        ? 'translateZ(1px) rotateY(-180deg)'
                        : 'translateZ(0px) rotateY(-180deg)',
                  zIndex: vista === 0 ? 30 : 15,
                }}
              >
                {/* Portada física: centro amplía · borde derecho invisible abre al interior */}
                <div
                  className={`libro-cara overflow-hidden rounded-r-xl border border-oro/60 bg-fondo shadow-[0_20px_46px_rgba(0,0,0,0.48)] ${
                    vista === 0 ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                >
                  <img
                    src={t.portada}
                    alt="Portada de la invitación 2027"
                    loading="lazy"
                    decoding="async"
                    className="pointer-events-none size-full object-cover"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-black/30 to-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => setZoomIndice(0)}
                    aria-label="Ampliar Portada"
                    className="absolute inset-0 z-10 cursor-zoom-in"
                  />
                  {vista === 0 && (
                    <BordePasar lado="derecha" etiqueta="Abrir invitación" alTocar={() => irA(1)} />
                  )}
                </div>

                {/* Dorso: Interior Izquierdo · centro amplía · borde izquierdo invisible vuelve a Portada */}
                <div
                  className={`libro-cara libro-dorso overflow-hidden rounded-l-xl border border-oro/45 bg-fondo shadow-[0_18px_40px_rgba(0,0,0,0.42)] ${
                    vista === 1 ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                >
                  <img
                    src={t.interiorIzq}
                    alt="Interior izquierdo: Oración, Invitación y Agradecimiento"
                    loading="lazy"
                    decoding="async"
                    className="pointer-events-none size-full object-cover"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-black/35 to-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => setZoomIndice(1)}
                    aria-label="Ampliar Oración e Invitación"
                    className="absolute inset-0 z-10 cursor-zoom-in"
                  />
                  {vista === 1 && (
                    <BordePasar lado="izquierda" etiqueta="Cerrar a portada" alTocar={() => irA(0)} />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Sombra suave de apoyo centrada bajo el libro 3D */}
          <div
            aria-hidden
            className={`pointer-events-none mx-auto mt-4 h-4 w-[92%] rounded-full bg-black/45 blur-md transition-transform duration-700 ${
              vista === 1 ? 'scale-x-100' : 'scale-x-55'
            }`}
          />
        </div>

        {/* Pista breve contextual */}
        <p className="mt-2 max-w-xs text-center text-[11px] leading-snug font-medium tracking-wide text-white/80 sm:max-w-none sm:text-sm">
          {PASOS[vista].pista}
        </p>

        {/* Selector segmentado limpio (Portada | Interior | Cartelera) */}
        <div
          role="tablist"
          aria-label="Páginas de la tarjeta"
          className="panel-vidrio mt-3.5 grid w-full max-w-sm grid-cols-3 gap-1 rounded-full p-1 sm:mt-4"
        >
          {PASOS.map((p) => (
            <button
              key={p.id}
              role="tab"
              type="button"
              aria-selected={vista === p.id}
              onClick={() => irA(p.id)}
              className={`min-h-11 cursor-pointer rounded-full px-1.5 text-[10px] font-bold tracking-wider uppercase transition active:scale-[0.97] sm:px-2 sm:text-xs ${
                vista === p.id
                  ? 'bg-gradient-to-b from-[#fff5be] via-oro to-oro-oscuro text-[#2b1a00] shadow'
                  : 'text-white/85'
              }`}
            >
              {p.etiqueta}
            </button>
          ))}
        </div>
      </div>

      {/* Visor ampliado con fondo translúcido y navegación lateral entre las 4 caras */}
      {zoomActual &&
        zoomIndice !== null &&
        createPortal(
          <div
            className={`modal-fondo fixed inset-0 z-[70] flex flex-col items-center justify-center p-3 sm:p-6 ${
              ligero ? 'bg-black/78' : 'bg-black/60 backdrop-blur-md'
            }`}
            role="dialog"
            aria-modal="true"
            aria-label={zoomActual.titulo}
            onClick={cerrarZoom}
            onTouchStart={(e) => {
              zoomToqueX.current = e.touches[0].clientX
            }}
            onTouchEnd={(e) => {
              if (zoomToqueX.current === null) return
              const dx = e.changedTouches[0].clientX - zoomToqueX.current
              zoomToqueX.current = null
              if (dx < -45) zoomSiguiente()
              else if (dx > 45) zoomAnterior()
            }}
          >
            {/* Cabecera flotante translúcida: título, contador y cierre */}
            <div
              className="modal-caja mb-3 flex w-full max-w-2xl items-center justify-between gap-3 rounded-full border border-oro/35 bg-black/45 py-1.5 pr-1.5 pl-4 text-white shadow-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="shrink-0 rounded-full bg-oro/20 px-2.5 py-0.5 text-[11px] font-bold text-oro tabular-nums">
                  {zoomIndice + 1} / {paginasZoom.length}
                </span>
                <h3 className="min-w-0 truncate font-serif text-base font-bold text-oro sm:text-lg">
                  {zoomActual.titulo}
                </h3>
              </div>
              <button
                type="button"
                onClick={cerrarZoom}
                aria-label="Cerrar"
                className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition active:scale-[0.95] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/20"
              >
                <Icono nombre="cerrar" className="size-5" />
              </button>
            </div>

            {/* Imagen flotando limpia sobre el fondo transparente con flechas a los costados */}
            <div className="relative flex w-full max-w-4xl flex-1 items-center justify-center">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  zoomAnterior()
                }}
                aria-label="Página anterior"
                className="absolute left-0 z-20 grid size-11 cursor-pointer place-items-center rounded-full border border-oro/50 bg-black/50 text-oro shadow-lg transition active:scale-[0.94] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-oro [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#2b1a00] sm:left-2 sm:size-12"
              >
                <Icono nombre="izquierda" className="size-6" />
              </button>

              <img
                key={zoomIndice}
                src={zoomActual.src}
                alt={zoomActual.titulo}
                onClick={(e) => e.stopPropagation()}
                className="tab-panel-entrar max-h-[76dvh] w-auto max-w-[calc(100%-3.5rem)] rounded-2xl border border-oro/35 object-contain shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:max-h-[78dvh] sm:max-w-[calc(100%-7.5rem)]"
              />

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  zoomSiguiente()
                }}
                aria-label="Página siguiente"
                className="absolute right-0 z-20 grid size-11 cursor-pointer place-items-center rounded-full border border-oro/50 bg-black/50 text-oro shadow-lg transition active:scale-[0.94] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-oro [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#2b1a00] sm:right-2 sm:size-12"
              >
                <Icono nombre="derecha" className="size-6" />
              </button>
            </div>

            {/* Indicadores inferiores de las 4 páginas */}
            <div
              className="mt-3 flex items-center justify-center gap-2 rounded-full border border-oro/25 bg-black/40 px-3 py-1.5"
              onClick={(e) => e.stopPropagation()}
            >
              {paginasZoom.map((p, i) => (
                <button
                  key={p.titulo}
                  type="button"
                  onClick={() => irAZoom(i)}
                  aria-label={`Ver ${p.titulo}`}
                  aria-current={i === zoomIndice ? 'true' : undefined}
                  className="grid size-7 cursor-pointer place-items-center"
                >
                  <span
                    className={`block rounded-full transition-all duration-200 ${
                      i === zoomIndice ? 'h-2 w-6 bg-oro shadow-[0_0_8px_var(--c-oro)]' : 'size-2 bg-white/45'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>,
          document.body,
        )}
    </Seccion>
  )
}
