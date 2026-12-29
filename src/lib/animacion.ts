import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }

/**
 * Ejecuta animaciones GSAP + ScrollTrigger dentro de un contexto seguro para React 19
 * y respeta automáticamente `prefers-reduced-motion`.
 */
export function useAnimacionScroll(ref: RefObject<HTMLElement | null>, configurar: () => void) {
  useEffect(() => {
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
