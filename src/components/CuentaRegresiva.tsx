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
    <section id="cuenta" className="relative overflow-x-clip px-5 py-14 sm:py-20">
      <Aparecer className="mx-auto max-w-3xl text-center">
        {t.ms > 0 ? (
          <div className="panel-vidrio rounded-3xl px-3 py-7 sm:px-8 sm:py-10">
            <p className="font-script text-4xl text-oro sm:text-5xl">{textos.cuentaRegresiva.titulo}</p>
            <Ornamento className="mt-2 mb-7" />
            <div className="grid grid-cols-4 divide-x divide-oro/20">
              {unidades.map(([etiqueta, valor]) => (
                <div key={etiqueta} className="min-w-0 px-1 sm:px-4">
                  <div className="titulo-oro text-3xl leading-none tabular-nums sm:text-6xl">
                    {String(valor).padStart(2, '0')}
                  </div>
                  <div className="mt-2 truncate text-[10px] font-semibold tracking-[0.12em] text-white/80 uppercase sm:text-xs sm:tracking-[0.22em]">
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
