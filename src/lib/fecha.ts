const ZONA = 'America/La_Paz'

/** "2027-02-01" -> Date al mediodía de Bolivia (evita saltos de día por zona horaria) */
export const diaComoFecha = (dia: string) => new Date(`${dia}T12:00:00-04:00`)

const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

function formatoFecha(f: Date, opciones: Intl.DateTimeFormatOptions): string {
  try {
    return f.toLocaleDateString('es-BO', { ...opciones, timeZone: ZONA })
  } catch {
    try {
      return f.toLocaleDateString('es', opciones)
    } catch {
      return f.toDateString()
    }
  }
}

function formatoHora(f: Date, opciones: Intl.DateTimeFormatOptions): string {
  try {
    return f.toLocaleTimeString('es-BO', { ...opciones, timeZone: ZONA })
  } catch {
    try {
      return f.toLocaleTimeString('es', opciones)
    } catch {
      return `${String(f.getHours()).padStart(2, '0')}:${String(f.getMinutes()).padStart(2, '0')}`
    }
  }
}

/** "Lunes 1 de febrero" */
export function diaLargo(dia: string): string {
  const f = diaComoFecha(dia)
  const semana = formatoFecha(f, { weekday: 'long' })
  const num = formatoFecha(f, { day: 'numeric' })
  const mes = formatoFecha(f, { month: 'long' })
  return `${capital(semana)} ${num} de ${mes}`
}

/** "Lun 1" */
export function diaCorto(dia: string): string {
  const f = diaComoFecha(dia)
  const semana = formatoFecha(f, { weekday: 'short' }).replace('.', '')
  const num = formatoFecha(f, { day: 'numeric' })
  return `${capital(semana)} ${num}`
}

/** Fecha completa desde ISO con hora: "martes, 2 de febrero de 2027" */
export function fechaLarga(iso: string): string {
  return capital(
    formatoFecha(new Date(iso), {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }),
  )
}

export function horaDe(iso: string): string {
  return formatoHora(new Date(iso), {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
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
