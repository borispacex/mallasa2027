import type { CSSProperties } from 'react'

// Valores deterministas para que cada chispa dorada flote de forma orgánica sin parpadear entre renders
const azar = (i: number, s: number) => {
  const x = Math.sin(i * 19.31 + s * 73.17) * 43758.5453
  return x - Math.floor(x)
}

/**
 * Ambiente luminoso de fiesta patronal (Candelaria = luz):
 * partículas doradas cálidas que ascienden suavemente en GPU (solo transform + opacity).
 */
export function LuzFestiva({ cantidad = 24 }: { cantidad?: number }) {
  return (
    <div aria-hidden className="luz-festiva pointer-events-none fixed inset-0 z-[2] overflow-hidden">
      {Array.from({ length: cantidad }, (_, i) => {
        const tam = 3 + azar(i, 1) * 5
        const brillante = i % 3 === 0
        return (
          <i
            key={i}
            style={
              {
                left: `${4 + azar(i, 2) * 92}%`,
                width: `${tam}px`,
                height: `${tam}px`,
                animationDuration: `${7 + azar(i, 3) * 8}s`,
                animationDelay: `${-azar(i, 4) * 14}s`,
                '--deriva': `${(azar(i, 5) - 0.5) * 60}px`,
                opacity: brillante ? 0.85 : 0.5,
              } as CSSProperties
            }
          />
        )
      })}
    </div>
  )
}
