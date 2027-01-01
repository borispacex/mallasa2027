import { useEffect, useRef } from 'react'
import { obtenerEntornoNavegador } from '../lib/navegador'

interface Punto3D {
  x: number
  y: number
  z: number
}

interface Particula {
  x: number
  y: number
  z: number
  tam: number
  estrella: boolean
  color: string
  fase: number
  vel: number
}

const PALETA_FE = ['#fff8d6', '#ffd43b', '#ffdf6b', '#f5b82e', '#6ee7a8', '#fff4c2']
const PALETA_FIESTA = ['#ffd43b', '#fff8d6', '#ff8aa0', '#6ee7a8', '#ffdf6b', '#ffd43b']

const azar = (i: number, s: number) => {
  const v = Math.sin(i * 17.13 + s * 91.7) * 43758.5453
  return v - Math.floor(v)
}

/** Genera 5 figuras 3D simbólicas (fe y fiesta patronal) que se transforman suavemente al bajar el scroll. */
function generarFormas(n: number): Punto3D[][] {
  const corona: Punto3D[] = []
  const onda: Punto3D[] = []
  const arco: Punto3D[] = []
  const fiesta: Punto3D[] = []
  const candela: Punto3D[] = []

  for (let i = 0; i < n; i++) {
    const t = i / n
    const ang = t * Math.PI * 2
    const r1 = azar(i, 1)
    const r2 = azar(i, 2)
    const r3 = azar(i, 3)

    // 0. Portada: Halo y corona radiante de la Virgen de Candelaria
    if (i < n * 0.55) {
      const a = (i / (n * 0.55)) * Math.PI * 2
      const radio = 175 + (i % 2 === 0 ? 18 : -14) + Math.sin(a * 12) * 14
      corona.push({
        x: Math.cos(a) * radio,
        y: Math.sin(a) * radio * 0.88 - 10,
        z: Math.sin(a * 3) * 45,
      })
    } else {
      const rayo = (i % 12) * ((Math.PI * 2) / 12)
      const dist = 70 + r1 * 185
      corona.push({
        x: Math.cos(rayo) * dist + (r2 - 0.5) * 18,
        y: Math.sin(rayo) * dist * 0.88 - 10 + (r3 - 0.5) * 18,
        z: (r2 - 0.5) * 90,
      })
    }

    // 1. Invitación y Oración: Onda ascendente de luz de velas e incienso
    const ux = (t - 0.5) * 520
    const banda = (i % 3) - 1
    onda.push({
      x: ux,
      y: Math.sin(t * Math.PI * 3 + banda * 0.9) * 85 + banda * 42,
      z: Math.cos(t * Math.PI * 2.5 + banda) * 95,
    })

    // 2. Cronograma y Lugares: Arco festivo y silueta luminosa de capilla/campanario
    if (i < n * 0.65) {
      const a = (i / (n * 0.65)) * Math.PI
      const rx = 185 + (r1 - 0.5) * 16
      const ry = 210 + (r2 - 0.5) * 16
      arco.push({
        x: Math.cos(a) * rx,
        y: -Math.sin(a) * ry + 95,
        z: Math.sin(a * 4) * 55,
      })
    } else {
      const col = i % 2 === 0 ? -1 : 1
      arco.push({
        x: col * (170 + (r1 - 0.5) * 20),
        y: 95 + r2 * 120,
        z: (r3 - 0.5) * 70,
      })
    }

    // 3. Cartelera Musical: Constelación festiva en espiral expansiva
    const esp = t * Math.PI * 6
    const radF = 55 + Math.sqrt(r1) * 245
    fiesta.push({
      x: Math.cos(esp) * radF,
      y: (r2 - 0.5) * 340 + Math.sin(esp * 2) * 35,
      z: Math.sin(esp) * radF,
    })

    // 4. Libro 3D y Cierre: Llama de candela encendida (Candelaria) sobre anillo de oro
    if (i < n * 0.72) {
      const h = r1
      const ancho = Math.sin(h * Math.PI) * (1 - h * 0.35) * 110
      const phi = r2 * Math.PI * 2
      candela.push({
        x: Math.cos(phi) * ancho,
        y: 120 - h * 290,
        z: Math.sin(phi) * ancho,
      })
    } else {
      const a = ang * 3
      candela.push({
        x: Math.cos(a) * 145,
        y: 130 + Math.sin(a * 2) * 10,
        z: Math.sin(a) * 145,
      })
    }
  }

  return [corona, onda, arco, fiesta, candela]
}

/**
 * Lienzo 3D persistente a pantalla completa (solo en navegadores completos con buena GPU).
 * - Se desactiva automáticamente en WebViews / modo ligero y con `prefers-reduced-motion`.
 * - Cachea maxScroll (cero reflows en requestAnimationFrame) y limita a ~30 fps en móvil.
 */
export function LuzCandelariaCanvas({ activo = true }: { activo?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const desactivado = !activo || obtenerEntornoNavegador().modoLigero

  useEffect(() => {
    if (desactivado) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const movil = window.innerWidth < 768
    const cantidad = movil ? 72 : 160
    const intervaloMinMs = movil ? 32 : 16 // ~30 fps en móvil, ~60 fps en escritorio
    const formas = generarFormas(cantidad)

    const particulas: Particula[] = formas[0].map((p, i) => ({
      x: p.x,
      y: p.y,
      z: p.z,
      tam: 1.6 + azar(i, 4) * 2.4,
      estrella: i % 3 === 0,
      color: PALETA_FE[i % PALETA_FE.length],
      fase: azar(i, 5) * Math.PI * 2,
      vel: 0.8 + azar(i, 6) * 1.4,
    }))

    let ancho = 0
    let alto = 0
    let escala = 1
    let maxScroll = 1
    let scrollActual = window.scrollY || 0

    const actualizarScrollMax = () => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    }

    const ajustar = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, movil ? 1.25 : 1.5)
      ancho = window.innerWidth
      alto = window.innerHeight
      escala = Math.min(ancho, alto) / 520
      canvas.width = Math.floor(ancho * dpr)
      canvas.height = Math.floor(alto * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      actualizarScrollMax()
    }
    ajustar()
    window.addEventListener('resize', ajustar, { passive: true })

    const alScroll = () => {
      scrollActual = window.scrollY || 0
    }
    window.addEventListener('scroll', alScroll, { passive: true })

    let ro: ResizeObserver | null = null
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(actualizarScrollMax)
      ro.observe(document.body)
    }

    let punteroX = 0
    let punteroY = 0
    const alMover = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      punteroX = (e.clientX / ancho - 0.5) * 0.35
      punteroY = (e.clientY / alto - 0.5) * 0.25
    }
    if (!movil) window.addEventListener('pointermove', alMover, { passive: true })

    let raf = 0
    let tiempo = 0
    let ultimoCuadro = 0

    const dibujarEstrella = (x: number, y: number, r: number) => {
      const largo = r * 2.6
      ctx.beginPath()
      ctx.moveTo(x - largo, y)
      ctx.lineTo(x + largo, y)
      ctx.moveTo(x, y - largo)
      ctx.lineTo(x, y + largo)
      ctx.stroke()
    }

    const cuadro = (ahora: number) => {
      raf = requestAnimationFrame(cuadro)
      if (document.hidden || ahora - ultimoCuadro < intervaloMinMs) return
      ultimoCuadro = ahora

      tiempo += movil ? 0.015 : 0.008
      const progresoActual = Math.min(1, Math.max(0, scrollActual / maxScroll))
      const indiceExacto = progresoActual * (formas.length - 1)
      const iA = Math.floor(indiceExacto)
      const iB = Math.min(formas.length - 1, iA + 1)
      const mezcla = indiceExacto - iA
      const esFiesta = indiceExacto > 2.4 && indiceExacto < 3.6

      ctx.clearRect(0, 0, ancho, alto)

      const rotY = tiempo * 0.42 + punteroX
      const rotX = Math.sin(tiempo * 0.3) * 0.14 - punteroY
      const cosY = Math.cos(rotY)
      const sinY = Math.sin(rotY)
      const cosX = Math.cos(rotX)
      const sinX = Math.sin(rotX)
      const focal = 520
      const cx = ancho * 0.5
      const cy = alto * 0.48
      const pasoLerp = movil ? 0.09 : 0.055

      for (let i = 0; i < cantidad; i++) {
        const p = particulas[i]
        const a = formas[iA][i]
        const b = formas[iB][i]

        const tx = (a.x + (b.x - a.x) * mezcla) * escala
        const ty = (a.y + (b.y - a.y) * mezcla) * escala + Math.sin(tiempo * p.vel + p.fase) * 5
        const tz = (a.z + (b.z - a.z) * mezcla) * escala

        p.x += (tx - p.x) * pasoLerp
        p.y += (ty - p.y) * pasoLerp
        p.z += (tz - p.z) * pasoLerp

        const rx = p.x * cosY - p.z * sinY
        const rz1 = p.x * sinY + p.z * cosY
        const ry = p.y * cosX - rz1 * sinX
        const rz = p.y * sinX + rz1 * cosX

        const zCam = focal + rz + 240
        if (zCam <= 40) continue
        const factor = focal / zCam
        const sx = cx + rx * factor
        const sy = cy + ry * factor

        const brillo = 0.42 + 0.58 * (0.5 + 0.5 * Math.sin(tiempo * 2.4 * p.vel + p.fase))
        const alpha = Math.min(0.92, Math.max(0.18, brillo * factor * 0.95))
        const radio = p.tam * factor
        const color = esFiesta ? PALETA_FIESTA[i % PALETA_FIESTA.length] : p.color

        ctx.globalAlpha = alpha
        if (p.estrella) {
          ctx.strokeStyle = color
          ctx.lineWidth = Math.max(0.8, radio * 0.55)
          dibujarEstrella(sx, sy, radio)
        }
        ctx.fillStyle = color
        ctx.beginPath()
        ctx.arc(sx, sy, radio, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    raf = requestAnimationFrame(cuadro)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', ajustar)
      window.removeEventListener('scroll', alScroll)
      if (!movil) window.removeEventListener('pointermove', alMover)
      ro?.disconnect()
    }
  }, [desactivado])

  if (desactivado) return null
  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-[1] size-full" />
}
