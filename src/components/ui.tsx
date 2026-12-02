import { useEffect, useRef, useState, type ReactNode } from 'react'
import { wiphalaUrl } from '../lib/wiphala'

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

/** Título de sección en cinta blanca con letra script roja. */
export function Cinta({ children }: { children: ReactNode }) {
  return (
    <div className="mb-10 text-center">
      <h2 className="cinta text-[clamp(2rem,7vw,3.4rem)]">
        <span>{children}</span>
      </h2>
    </div>
  )
}

/** Contenedor estándar de cada sección. `ancho` controla el máximo en desktop. */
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
    <section id={id} className={`relative px-5 py-16 sm:px-8 md:py-24 ${className}`}>
      <div className={`mx-auto ${ancho}`}>{children}</div>
    </section>
  )
}

const fondoWiphala = { backgroundImage: wiphalaUrl() }
export function FranjaWiphala({ className = '' }: { className?: string }) {
  return <div aria-hidden className={`franja-wiphala ${className}`} style={fondoWiphala} />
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
