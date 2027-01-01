import { useEffect, useState, type CSSProperties } from 'react'
import { obtenerEntornoNavegador } from '../lib/navegador'

const COLORES = ['#ffd21f', '#e30613', '#00963f', '#ffffff', '#f39200', '#35b6ff', '#ff6fb5']

// Valores fijos "al azar": cada papelito cae distinto sin cambiar entre renderizados
const azar = (i: number, semilla: number) => {
  const x = Math.sin(i * 12.9898 + semilla * 78.233) * 43758.5453
  return x - Math.floor(x)
}

/** Lluvia de mixtura (papel picado), como cuando se recibe a los Prestes. Adaptada al dispositivo. */
export function Mixtura({ cantidad }: { cantidad?: number }) {
  const [activa, setActiva] = useState(true)
  const entorno = obtenerEntornoNavegador()
  const total =
    cantidad ?? (entorno.modoLigero ? 24 : typeof window !== 'undefined' && window.innerWidth < 768 ? 44 : 72)

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setActiva(false)
      return
    }
    const id = setTimeout(() => setActiva(false), 4000)
    return () => clearTimeout(id)
  }, [])
  if (!activa) return null

  return (
    <div className="mixtura" aria-hidden>
      {Array.from({ length: total }, (_, i) => (
        <i
          key={i}
          style={
            {
              left: `${azar(i, 1) * 100}%`,
              width: `${6 + azar(i, 2) * 6}px`,
              height: `${8 + azar(i, 3) * 10}px`,
              background: COLORES[i % COLORES.length],
              borderRadius: i % 3 === 0 ? '50%' : '2px',
              animationDuration: `${2.2 + azar(i, 4) * 1.4}s`,
              animationDelay: `${0.12 + azar(i, 5) * 0.45}s`,
              '--viento': `${(azar(i, 6) - 0.5) * 160}px`,
              '--giro': `${(azar(i, 7) - 0.5) * 1080}deg`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}
