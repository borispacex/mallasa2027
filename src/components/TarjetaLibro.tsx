import { useCallback, useEffect, useRef, useState } from 'react'
import type { Evento } from '../types'
import { gsap, useAnimacionScroll } from '../lib/animacion'
import { sonidoPasarPagina } from '../lib/sonido'
import { Cinta, Icono, Seccion } from './ui'

type Vista = 0 | 1 | 2

const PASOS: { id: Vista; etiqueta: string; pista: string }[] = [
  { id: 0, etiqueta: 'Portada', pista: 'Toca la tarjeta o desliza para abrirla' },
  { id: 1, etiqueta: 'Interior', pista: 'Oración, Invitación, Agradecimiento y Programa' },
  { id: 2, etiqueta: 'Cartelera', pista: 'Nuestra Cartelera Musical y auspiciadores' },
]

/**
 * Representación interactiva en 3D (tipo libro/díptico) de la invitación física.
 * Usa 4 páginas WebP livianas con giro real CSS 3D (rotateY) sobre el lomo central,
 * swipe táctil en celular y visor ampliado para lectura cómoda.
 */
export function TarjetaLibro({ evento }: { evento: Evento }) {
  const t = evento.tarjetaFisica
  const [vista, setVista] = useState<Vista>(0)
  const [zoom, setZoom] = useState<{ src: string; titulo: string } | null>(null)
  const toqueX = useRef<number | null>(null)
  const escenaRef = useRef<HTMLDivElement>(null)

  useAnimacionScroll(escenaRef, () => {
    const el = escenaRef.current
    if (!el) return
    gsap.from(el, {
      opacity: 0,
      y: 26,
      scale: 0.96,
      duration: 0.55,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    })
  })

  const cerrarZoom = useCallback(() => setZoom(null), [])

  useEffect(() => {
    if (!zoom) return
    document.body.classList.add('bloqueado')
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && cerrarZoom()
    window.addEventListener('keydown', tecla)
    return () => {
      document.body.classList.remove('bloqueado')
      window.removeEventListener('keydown', tecla)
    }
  }, [zoom, cerrarZoom])

  if (!t) return null

  const irA = (destino: Vista) => {
    setVista((actual) => {
      if (actual !== destino) sonidoPasarPagina()
      return destino
    })
  }
  const anterior = () => irA(vista > 0 ? ((vista - 1) as Vista) : 2)
  const siguiente = () => irA(vista < 2 ? ((vista + 1) as Vista) : 0)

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

  const paginaActualZoom = () => {
    if (vista === 0) return { src: t.portada, titulo: 'Portada' }
    if (vista === 2) return { src: t.contraportada, titulo: 'Cartelera Musical' }
    return { src: t.interiorDer, titulo: 'Programa oficial' }
  }

  // En vista cerrada (0) o contraportada (2), desplazamos el libro para centrar la única hoja visible.
  const desplazamientoCuerpo =
    vista === 0
      ? 'translateX(-25%) rotateX(4deg)'
      : vista === 2
        ? 'translateX(25%) rotateX(4deg)'
        : 'translateX(0%) rotateX(3deg)'

  return (
    <Seccion id="tarjeta" ancho="max-w-5xl">
      <Cinta subtitulo="Edición interactiva 3D">{t.titulo ?? 'Nuestra Invitación'}</Cinta>

      <div ref={escenaRef} className="flex flex-col items-center">
        {/* Escena 3D del díptico (recortada horizontalmente para evitar scroll lateral en móvil) */}
        <div
          className="libro-escena relative w-full max-w-[660px] overflow-x-clip py-2 select-none"
          onTouchStart={alTocarInicio}
          onTouchEnd={alTocarFin}
        >
          {/* Contenedor con proporción de díptico abierto (2 páginas 867x1280 lado a lado ≈ 1.35:1) */}
          <div className="relative mx-auto aspect-[1.35/1] w-full">
            <div
              className="libro-cuerpo size-full"
              style={{ transform: desplazamientoCuerpo }}
            >
              {/* Lado derecho del díptico (mitad derecha = 50% del ancho):
                  frente = Interior Derecho (Programa) · dorso = Contraportada (Cartelera) */}
              <div
                className="libro-hoja"
                style={{
                  transform: vista === 2 ? 'rotateY(-180deg)' : 'rotateY(0deg)',
                  zIndex: vista === 2 ? 20 : 10,
                }}
              >
                {/* Interior Derecho: Programa */}
                <button
                  type="button"
                  onClick={() =>
                    vista === 1
                      ? setZoom({ src: t.interiorDer, titulo: 'Programa oficial' })
                      : siguiente()
                  }
                  aria-label="Ver Programa oficial ampliado"
                  className="libro-cara group cursor-pointer overflow-hidden rounded-r-xl border border-oro/45 bg-fondo shadow-[0_20px_45px_rgba(0,0,0,0.45)]"
                >
                  <img
                    src={t.interiorDer}
                    alt="Interior derecho: Programa oficial"
                    loading="lazy"
                    className="size-full object-cover"
                  />
                  {/* Sombra realista del pliegue izquierdo */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black/35 to-transparent"
                  />
                </button>

                {/* Dorso: Contraportada (Cartelera Musical) */}
                <button
                  type="button"
                  onClick={() => setZoom({ src: t.contraportada, titulo: 'Cartelera Musical' })}
                  aria-label="Ver Cartelera Musical ampliada"
                  className="libro-cara libro-dorso group cursor-pointer overflow-hidden rounded-l-xl border border-oro/45 bg-fondo shadow-[0_20px_45px_rgba(0,0,0,0.45)]"
                >
                  <img
                    src={t.contraportada}
                    alt="Contraportada: Cartelera Musical"
                    loading="lazy"
                    className="size-full object-cover"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 right-0 w-5 bg-gradient-to-l from-black/30 to-transparent"
                  />
                </button>
              </div>

              {/* Hoja frontal (mitad derecha cuando está cerrada, gira -180° al abrirse hacia la izquierda):
                  frente = Portada · dorso = Interior Izquierdo (Oración + Invitación + Agradecimiento) */}
              <div
                className="libro-hoja"
                style={{
                  transform: vista === 0 ? 'rotateY(0deg)' : 'rotateY(-180deg)',
                  zIndex: vista === 0 ? 30 : 15,
                }}
              >
                {/* Portada física */}
                <button
                  type="button"
                  onClick={siguiente}
                  aria-label="Abrir invitación 3D"
                  className="libro-cara group cursor-pointer overflow-hidden rounded-r-xl border border-oro/60 bg-fondo shadow-[0_22px_50px_rgba(0,0,0,0.5)]"
                >
                  <img
                    src={t.portada}
                    alt="Portada de la invitación 2027"
                    loading="lazy"
                    className="size-full object-cover"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-black/30 to-transparent"
                  />
                  <span className="pointer-events-none absolute right-2.5 bottom-2.5 rounded-full border border-oro/60 bg-fondo/85 px-2.5 py-1 text-[10px] font-bold tracking-wider text-oro uppercase shadow backdrop-blur-sm">
                    Abrir ›
                  </span>
                </button>

                {/* Dorso: Interior Izquierdo */}
                <button
                  type="button"
                  onClick={() => setZoom({ src: t.interiorIzq, titulo: 'Oración, Invitación y Agradecimiento' })}
                  aria-label="Ver Invitación y Oración ampliadas"
                  className="libro-cara libro-dorso group cursor-pointer overflow-hidden rounded-l-xl border border-oro/45 bg-fondo shadow-[0_20px_45px_rgba(0,0,0,0.45)]"
                >
                  <img
                    src={t.interiorIzq}
                    alt="Interior izquierdo: Oración, Invitación y Agradecimiento"
                    loading="lazy"
                    className="size-full object-cover"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-black/35 to-transparent"
                  />
                </button>
              </div>
            </div>
          </div>
          {/* Sombra suave de apoyo centrada bajo el libro 3D */}
          <div
            aria-hidden
            className={`pointer-events-none mx-auto mt-3 h-4 w-[92%] rounded-full bg-black/45 blur-md transition-transform duration-700 ${
              vista === 1 ? 'scale-x-100' : 'scale-x-55'
            }`}
          />
        </div>

        {/* Pista contextual */}
        <p className="mt-5 text-center text-xs font-medium tracking-wide text-white/80 sm:text-sm">
          {PASOS[vista].pista}
        </p>

        {/* Controles táctiles (>= 44px) adaptados a 375 px */}
        <div className="mt-4 flex max-w-full flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={anterior}
            aria-label="Página anterior"
            className="panel-vidrio grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-oro transition active:scale-[0.96]"
          >
            <Icono nombre="izquierda" className="size-5" />
          </button>

          <div role="tablist" aria-label="Páginas de la tarjeta" className="panel-vidrio inline-flex max-w-full gap-1 rounded-full p-1">
            {PASOS.map((p) => (
              <button
                key={p.id}
                role="tab"
                type="button"
                aria-selected={vista === p.id}
                onClick={() => irA(p.id)}
                className={`min-h-10 cursor-pointer rounded-full px-3 text-[11px] font-bold tracking-wider uppercase transition active:scale-[0.97] sm:px-4 sm:text-xs ${
                  vista === p.id
                    ? 'bg-gradient-to-b from-[#fff5be] via-oro to-oro-oscuro text-[#2b1a00] shadow'
                    : 'text-white/85'
                }`}
              >
                {p.etiqueta}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={siguiente}
            aria-label="Página siguiente"
            className="panel-vidrio grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-oro transition active:scale-[0.96]"
          >
            <Icono nombre="derecha" className="size-5" />
          </button>
        </div>

        {/* Acceso rápido para ampliar en celular */}
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {vista === 1 ? (
            <>
              <button
                type="button"
                onClick={() => setZoom({ src: t.interiorIzq, titulo: 'Oración e Invitación' })}
                className="min-h-11 cursor-pointer rounded-full px-4 text-xs font-semibold text-oro/90 underline underline-offset-4 active:scale-[0.97]"
              >
                Ampliar invitación
              </button>
              <button
                type="button"
                onClick={() => setZoom({ src: t.interiorDer, titulo: 'Programa oficial' })}
                className="min-h-11 cursor-pointer rounded-full px-4 text-xs font-semibold text-oro/90 underline underline-offset-4 active:scale-[0.97]"
              >
                Ampliar programa
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setZoom(paginaActualZoom())}
              className="min-h-11 cursor-pointer rounded-full px-4 text-xs font-semibold text-oro/90 underline underline-offset-4 active:scale-[0.97]"
            >
              Ampliar página
            </button>
          )}
        </div>
      </div>

      {/* Visor ampliado de página */}
      {zoom && (
        <div
          className="modal-fondo fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={zoom.titulo}
          onClick={cerrarZoom}
        >
          <div
            className="modal-caja relative flex max-h-[92dvh] max-w-2xl flex-col overflow-hidden rounded-2xl border border-oro/40 bg-fondo shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-oro/20 px-4 py-3">
              <h3 className="font-serif text-lg font-bold text-oro">{zoom.titulo}</h3>
              <button
                type="button"
                onClick={cerrarZoom}
                aria-label="Cerrar"
                className="grid size-11 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition active:scale-[0.96]"
              >
                <Icono nombre="cerrar" className="size-5" />
              </button>
            </div>
            <div className="overflow-auto p-2">
              <img src={zoom.src} alt={zoom.titulo} className="mx-auto max-h-[80dvh] w-auto rounded-xl object-contain" />
            </div>
          </div>
        </div>
      )}
    </Seccion>
  )
}
