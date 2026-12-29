import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import { wiphalaUrl } from '../lib/wiphala'
import { gsap } from '../lib/animacion'

/** Barra dorada superior que avanza suavemente al bajar el scroll (GSAP ScrollTrigger). */
export function ProgresoScroll() {
  const barraRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = barraRef.current
    if (!el) return
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.2 },
          },
        )
      })
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: true },
          },
        )
      })
    })
    return () => ctx.revert()
  }, [])
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-40 h-1 bg-black/20">
      <div
        ref={barraRef}
        className="h-full origin-left bg-gradient-to-r from-oro-oscuro via-oro to-[#fff6b0] shadow-[0_0_12px_var(--c-oro)]"
      />
    </div>
  )
}

/** Contenedor con inclinación 3D interactiva y reflejo luminoso al mover el puntero. */
export function Tarjeta3D({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  const alMover = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${(x * 12).toFixed(2)}deg`)
    el.style.setProperty('--mx', `${((x + 0.5) * 100).toFixed(1)}%`)
    el.style.setProperty('--my', `${((y + 0.5) * 100).toFixed(1)}%`)
  }

  const alSalir = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <div
      ref={ref}
      onPointerMove={alMover}
      onPointerLeave={alSalir}
      style={{ '--rx': '0deg', '--ry': '0deg', '--mx': '50%', '--my': '50%' } as CSSProperties}
      className={`tarjeta-3d ${className}`}
    >
      {children}
    </div>
  )
}

/** Muestra su contenido con una animación suave cuando entra en pantalla. */
export function Aparecer({
  children,
  className = '',
  retraso = 0,
}: {
  children: ReactNode
  className?: string
  retraso?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) return setVisible(true)
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${retraso}ms` }}
      className={`aparecer ${visible ? 'visible' : ''} ${className}`}
    >
      {children}
    </div>
  )
}

/** Separador ornamental dorado minimalista. */
export function Ornamento({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`mx-auto flex items-center justify-center gap-3 ${className}`}>
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-oro/70 sm:w-20" />
      <span className="text-xs text-oro">✦</span>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-oro/70 sm:w-20" />
    </div>
  )
}

/** Título de sección ceremonial con tipografía caligráfica dorada y ornamento. */
export function Cinta({ children, subtitulo }: { children: ReactNode; subtitulo?: string }) {
  return (
    <div className="mb-7 px-1 text-center sm:mb-11">
      {subtitulo && (
        <p className="mb-1.5 text-[10px] font-semibold tracking-[0.22em] text-oro/85 uppercase sm:mb-2 sm:text-[11px] sm:tracking-[0.28em]">
          {subtitulo}
        </p>
      )}
      <h2 className="font-script text-[clamp(2rem,7.2vw,3.9rem)] leading-[1.12] text-oro drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]">
        {children}
      </h2>
      <Ornamento className="mt-2" />
    </div>
  )
}

/** Contenedor estándar simétrico de cada sección. */
export function Seccion({
  id,
  children,
  className = '',
  ancho = 'max-w-5xl',
}: {
  id: string
  children: ReactNode
  className?: string
  ancho?: string
}) {
  return (
    <section id={id} className={`relative overflow-x-clip px-5 py-11 sm:px-8 md:py-18 ${className}`}>
      <div className={`mx-auto ${ancho}`}>{children}</div>
    </section>
  )
}

const fondoWiphala = { backgroundImage: wiphalaUrl() }
export function FranjaWiphala({ className = '' }: { className?: string }) {
  return <div aria-hidden className={`franja-wiphala ${className}`} style={fondoWiphala} />
}

/** Banda ornamental dorada con brillo animado (reemplaza los cuadritos wiphala en temas ceremoniales). */
export function FranjaDorada({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`franja-dorada relative flex w-full items-center justify-center overflow-hidden ${className}`}>
      <span className="h-[2px] flex-1 bg-gradient-to-r from-transparent via-oro/80 to-oro" />
      <span className="mx-3 flex items-center gap-2 text-[10px] text-oro drop-shadow-[0_0_8px_var(--c-oro)]">
        <span>✦</span>
        <span className="text-xs">❖</span>
        <span>✦</span>
      </span>
      <span className="h-[2px] flex-1 bg-gradient-to-l from-transparent via-oro/80 to-oro" />
    </div>
  )
}

/** Iconos simples en SVG (sin librerías). */
export function Icono({ nombre, className = 'size-5' }: { nombre: keyof typeof iconos; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {iconos[nombre]}
    </svg>
  )
}

const iconos = {
  ubicacion: (
    <>
      <path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  reloj: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  calendario: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  whatsapp: (
    <path d="M20.5 3.5A11 11 0 0 0 3.6 17.3L2.5 21.5l4.3-1.1A11 11 0 1 0 20.5 3.5Zm-3.3 13.1c-.3.8-1.6 1.5-2.2 1.5-.6.1-1.3.1-4.1-1.1-3.4-1.5-5.6-5-5.8-5.2-.2-.2-1.4-1.8-1.4-3.5s.9-2.5 1.2-2.8c.3-.3.7-.4.9-.4h.7c.2 0 .5 0 .8.6l1.1 2.6c.1.2.1.4 0 .6l-.4.6-.5.6c-.2.2-.3.4-.1.7.2.4.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.8.4.2.6.1.8-.1l1.1-1.3c.2-.3.5-.3.8-.2l2.5 1.2c.3.2.6.3.6.4.1.2.1 .9-.2 1.7Z" />
  ),
  musica: (
    <>
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </>
  ),
  pausa: <path d="M8 5v14M16 5v14" />,
  telefono: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />
  ),
  cerrar: <path d="M6 6l12 12M18 6 6 18" />,
  izquierda: <path d="m15 18-6-6 6-6" />,
  derecha: <path d="m9 18 6-6-6-6" />,
  estrella: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />,
  descargar: <path d="M12 3v12m0 0-4-4m4 4 4-4M4 19h16" />,
  sobre: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
}
