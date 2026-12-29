import { useEffect, useState } from 'react'
import type { Evento } from '../types'
import { Aparecer, Ornamento } from './ui'
import textos from '../data/textos.json'

function restante(objetivo: number) {
  const ms = Math.max(0, objetivo - Date.now())
  return {
    ms,
    dias: Math.floor(ms / 86_400_000),
    horas: Math.floor(ms / 3_600_000) % 24,
    minutos: Math.floor(ms / 60_000) % 60,
    segundos: Math.floor(ms / 1000) % 60,
  }
}

export function CuentaRegresiva({ evento }: { evento: Evento }) {
  const objetivo = Date.parse(evento.fecha)
  const [t, setT] = useState(() => restante(objetivo))
  const [factorEntrada, setFactorEntrada] = useState(0)

  // Barrido ease-out inicial al entrar (estilo contador animado)
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setFactorEntrada(1)
      return
    }
    let raf = 0
    const inicio = performance.now()
    const duracion = 850
    const animar = (ahora: number) => {
      const p = Math.min(1, (ahora - inicio) / duracion)
      const easeOut = 1 - Math.pow(1 - p, 3)
      setFactorEntrada(easeOut)
      if (p < 1) raf = requestAnimationFrame(animar)
    }
    raf = requestAnimationFrame(animar)
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    const id = setInterval(() => setT(restante(objetivo)), 1000)
    return () => clearInterval(id)
  }, [objetivo])

  const fin = evento.fechaFin ? Date.parse(evento.fechaFin) : objetivo + 86_400_000
  const unidades = [
    [textos.cuentaRegresiva.dias, Math.round(t.dias * factorEntrada)],
    [textos.cuentaRegresiva.horas, Math.round(t.horas * factorEntrada)],
    [textos.cuentaRegresiva.minutos, Math.round(t.minutos * factorEntrada)],
    [textos.cuentaRegresiva.segundos, Math.round(t.segundos * factorEntrada)],
  ] as const

  return (
    <section id="cuenta" className="relative overflow-x-clip px-5 py-9 sm:px-8 sm:py-14">
      <Aparecer className="mx-auto max-w-3xl text-center">
        {t.ms > 0 ? (
          <div className="panel-vidrio relative overflow-hidden rounded-3xl px-3 py-6 sm:px-8 sm:py-10">
            {/* Halo cálido de vela en la esquina superior derecha */}
            <span
              aria-hidden
              className="pointer-events-none absolute -top-12 -right-12 size-44 rounded-full bg-[radial-gradient(circle,rgb(255_212_59/0.28),transparent_70%)]"
            />
            <p className="font-script text-[clamp(2rem,7.2vw,3.1rem)] text-oro">{textos.cuentaRegresiva.titulo}</p>
            <Ornamento className="mt-1.5 mb-5 sm:mt-2 sm:mb-7" />
            <div className="grid grid-cols-4 divide-x divide-oro/20">
              {unidades.map(([etiqueta, valor]) => (
                <div key={etiqueta} className="min-w-0 px-1 sm:px-4">
                  <div className="titulo-oro text-[clamp(1.75rem,7.5vw,3.75rem)] leading-none tabular-nums">
                    {String(valor).padStart(2, '0')}
                  </div>
                  <div className="mt-1.5 truncate text-[9px] font-semibold tracking-[0.1em] text-white/80 uppercase sm:mt-2 sm:text-xs sm:tracking-[0.22em]">
                    {etiqueta}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="titulo-festivo text-4xl sm:text-5xl">
            {Date.now() < fin ? textos.cuentaRegresiva.enCurso : textos.cuentaRegresiva.terminado}
          </p>
        )}
      </Aparecer>
    </section>
  )
}
