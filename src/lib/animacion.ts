import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { obtenerEntornoNavegador } from './navegador'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }

/**
 * Ejecuta animaciones GSAP + ScrollTrigger (ej. parallax) respetando `prefers-reduced-motion`
 * y desactivando scrub pesado automáticamente en WebViews / modo ligero.
 */
export function useAnimacionScroll(ref: RefObject<HTMLElement | null>, configurar: () => void) {
  useEffect(() => {
    if (obtenerEntornoNavegador().modoLigero) return
    const el = ref.current
    if (!el) return
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        configurar()
      })
    }, el)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref])
}

/**
 * Revela elementos con GSAP usando IntersectionObserver (nunca deja elementos
 * atrapados en opacity: 0 al cambiar entre móvil/desktop, saltar de sección o tras el video intro).
 * En modo ligero (WebViews) usa una entrada 2D limpia sin perspectiva 3D costosa.
 */
export function useRevelar3D(
  ref: RefObject<HTMLElement | null>,
  selector?: string,
  opciones?: { y?: number; rotateX?: number; stagger?: number; duration?: number },
) {
  useEffect(() => {
    const contenedor = ref.current
    if (!contenedor) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window) || (window.innerHeight || 0) < 120) return

    const ligero = obtenerEntornoNavegador().modoLigero
    let animado = false
    const disparar = () => {
      if (animado) return
      animado = true
      const objetivos = selector ? contenedor.querySelectorAll(selector) : contenedor
      gsap.fromTo(
        objetivos,
        ligero
          ? { opacity: 0, y: 12 }
          : {
              opacity: 0,
              y: opciones?.y ?? 22,
              rotateX: opciones?.rotateX ?? 8,
              scale: 0.97,
              transformPerspective: 900,
            },
        {
          opacity: 1,
          y: 0,
          ...(ligero ? {} : { rotateX: 0, scale: 1 }),
          duration: ligero ? 0.28 : (opciones?.duration ?? 0.52),
          stagger: ligero ? 0.03 : (opciones?.stagger ?? 0.06),
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
      )
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          disparar()
          io.disconnect()
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -16px 0px' },
    )
    io.observe(contenedor)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, selector])
}
