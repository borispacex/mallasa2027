import { useEffect, useState } from 'react'
import type { Evento } from '../types'
import { Aparecer } from './ui'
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
  useEffect(() => {
    const id = setInterval(() => setT(restante(objetivo)), 1000)
    return () => clearInterval(id)
  }, [objetivo])

  const fin = evento.fechaFin ? Date.parse(evento.fechaFin) : objetivo + 86_400_000
  const unidades = [
    [textos.cuentaRegresiva.dias, t.dias],
    [textos.cuentaRegresiva.horas, t.horas],
    [textos.cuentaRegresiva.minutos, t.minutos],
    [textos.cuentaRegresiva.segundos, t.segundos],
  ] as const

  return (
    <section id="cuenta" className="relative px-5 py-14">
      <Aparecer className="mx-auto max-w-3xl text-center">
        {t.ms > 0 ? (
          <>
            <p className="font-script text-4xl text-oro sm:text-5xl">{textos.cuentaRegresiva.titulo}</p>
            <div className="mt-6 grid grid-cols-4 gap-2 sm:gap-4">
              {unidades.map(([etiqueta, valor]) => (
                <div
                  key={etiqueta}
                  className="rounded-2xl bg-gradient-to-b from-celeste to-fondo2 px-1 py-4 shadow-xl ring-2 ring-oro/70 sm:py-6"
                >
                  <div className="titulo-oro text-4xl tabular-nums sm:text-6xl">
                    {String(valor).padStart(2, '0')}
                  </div>
                  <div className="mt-1 text-xs font-bold tracking-widest text-white uppercase sm:text-sm">
                    {etiqueta}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="titulo-festivo text-4xl sm:text-5xl">
            {Date.now() < fin ? textos.cuentaRegresiva.enCurso : textos.cuentaRegresiva.terminado}
          </p>
        )}
      </Aparecer>
    </section>
  )
}
