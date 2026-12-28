import { useEffect, useState, type CSSProperties } from 'react'

const COLORES = ['#ffd21f', '#e30613', '#00963f', '#ffffff', '#f39200', '#35b6ff', '#ff6fb5']

// Valores fijos "al azar": cada papelito cae distinto sin cambiar entre renderizados
const azar = (i: number, semilla: number) => {
  const x = Math.sin(i * 12.9898 + semilla * 78.233) * 43758.5453
  return x - Math.floor(x)
}

/** Lluvia de mixtura (papel picado), como cuando se recibe a los Prestes. Cae una sola vez. */
export function Mixtura({ cantidad = 90 }: { cantidad?: number }) {
  const [activa, setActiva] = useState(true)
  useEffect(() => {
    const id = setTimeout(() => setActiva(false), 4200)
    return () => clearTimeout(id)
  }, [])
  if (!activa) return null

  return (
    <div className="mixtura" aria-hidden>
      {Array.from({ length: cantidad }, (_, i) => (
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
              animationDelay: `${azar(i, 5) * 0.5}s`,
              '--viento': `${(azar(i, 6) - 0.5) * 180}px`,
              '--giro': `${(azar(i, 7) - 0.5) * 1440}deg`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}
