const ZONA = 'America/La_Paz'

/** "2027-02-01" -> Date al mediodía de Bolivia (evita saltos de día por zona horaria) */
export const diaComoFecha = (dia: string) => new Date(`${dia}T12:00:00-04:00`)

const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** "Lunes 1 de febrero" */
export function diaLargo(dia: string): string {
  const f = diaComoFecha(dia)
  const semana = f.toLocaleDateString('es-BO', { weekday: 'long', timeZone: ZONA })
  const num = f.toLocaleDateString('es-BO', { day: 'numeric', timeZone: ZONA })
  const mes = f.toLocaleDateString('es-BO', { month: 'long', timeZone: ZONA })
  return `${capital(semana)} ${num} de ${mes}`
}

/** "Lun 1" */
export function diaCorto(dia: string): string {
  const f = diaComoFecha(dia)
  const semana = f.toLocaleDateString('es-BO', { weekday: 'short', timeZone: ZONA }).replace('.', '')
  const num = f.toLocaleDateString('es-BO', { day: 'numeric', timeZone: ZONA })
  return `${capital(semana)} ${num}`
}

/** Fecha completa desde ISO con hora: "martes, 2 de febrero de 2027" */
export function fechaLarga(iso: string): string {
  return capital(new Date(iso).toLocaleDateString('es-BO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: ZONA,
  }))
}

export function horaDe(iso: string): string {
  return new Date(iso).toLocaleTimeString('es-BO', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: ZONA,
  })
}

/** "07:00" -> "7:00 a. m." ; "14:00" -> "2:00 p. m." */
export function hora12(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number)
  const sufijo = h < 12 ? 'a. m.' : 'p. m.'
  const h12 = h % 12 === 0 ? 12 : h % 12
  return `${h12}:${String(m).padStart(2, '0')} ${sufijo}`
}

export const minutos = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}
