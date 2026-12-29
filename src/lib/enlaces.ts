/** Enlace de WhatsApp con mensaje prellenado. numero: 591XXXXXXXX (vacío = elegir contacto) */
export const enlaceWhatsapp = (numero: string, texto: string) =>
  `https://wa.me/${numero.replace(/\D/g, '')}?text=${encodeURIComponent(texto)}`

export const enlaceMaps = (direccion: string, maps?: string) =>
  maps && maps.startsWith('http')
    ? maps
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(direccion)}`

export const enlaceMapaEmbebido = (direccion: string, maps?: string) => {
  const coords = maps?.match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/)
  const consulta = coords ? `${coords[1]},${coords[2]}` : direccion
  return `https://www.google.com/maps?q=${encodeURIComponent(consulta)}&z=17&output=embed`
}

// ---------- Calendario ----------
const utc = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

export interface DatosCalendario {
  titulo: string
  inicio: string
  fin: string
  lugar: string
  detalle: string
}

export function enlaceGoogleCalendar(d: DatosCalendario) {
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: d.titulo,
    dates: `${utc(d.inicio)}/${utc(d.fin)}`,
    location: d.lugar,
    details: d.detalle,
    ctz: 'America/La_Paz',
  })
  return `https://calendar.google.com/calendar/render?${p}`
}

const escIcs = (s: string) => s.replace(/\\/g, '\\\\').replace(/[,;]/g, (c) => `\\${c}`).replace(/\n/g, '\\n')

export function descargarIcs(d: DatosCalendario, archivo: string) {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//invitacion-digital//ES',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${utc(d.inicio)}-${archivo}@invitacion`,
    `DTSTAMP:${utc(new Date().toISOString())}`,
    `DTSTART:${utc(d.inicio)}`,
    `DTEND:${utc(d.fin)}`,
    `SUMMARY:${escIcs(d.titulo)}`,
    `LOCATION:${escIcs(d.lugar)}`,
    `DESCRIPTION:${escIcs(d.detalle)}`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escIcs(d.titulo)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: `${archivo}.ics` })
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

/** Reproductor incrustado de un video de TikTok o YouTube. null si el enlace no se reconoce. */
export function enlaceReproductor(url: string): { src: string; vertical: boolean; plataforma: 'tiktok' | 'youtube' } | null {
  const tiktok = url.match(/tiktok\.com\/.*\/video\/(\d+)/)
  if (tiktok) return { src: `https://www.tiktok.com/embed/v2/${tiktok[1]}`, vertical: true, plataforma: 'tiktok' }
  const youtube = url.match(/(?:youtu\.be\/|youtube\.com\/watch\?v=)([\w-]{11})/)
  if (youtube)
    return { src: `https://www.youtube-nocookie.com/embed/${youtube[1]}?autoplay=1`, vertical: false, plataforma: 'youtube' }
  return null
}
