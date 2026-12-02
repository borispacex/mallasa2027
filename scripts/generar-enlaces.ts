// Uso: npm run enlaces -- invitados.csv [urlBase]
// Lee un CSV "nombre,cupos" y genera enlaces.csv con el enlace personalizado
// de cada invitado y un mensaje de WhatsApp listo para enviar.
import { readFileSync, writeFileSync } from 'node:fs'
import type { Evento } from '../src/types'
import { tokenInvitado } from '../src/lib/invitado'

const [archivo = 'invitados.csv', urlArg] = process.argv.slice(2)
const evento: Evento = JSON.parse(readFileSync('src/data/evento.json', 'utf8'))
const base = (urlArg ?? evento.urlBase).replace(/\/?$/, '/')

const lineas = readFileSync(archivo, 'utf8').replace(/^﻿/, '').split(/\r?\n/).filter((l) => l.trim())
const filas = lineas[0].toLowerCase().startsWith('nombre') ? lineas.slice(1) : lineas

const csv = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`
const salida = [['nombre', 'cupos', 'enlace', 'mensaje', 'whatsapp'].join(',')]

for (const fila of filas) {
  const partes = fila.split(/[,;]/)
  const cupos = Number(partes.at(-1)) || evento.cuposPorDefecto
  const nombre = (Number.isNaN(Number(partes.at(-1))) ? partes : partes.slice(0, -1)).join(',').trim().replace(/^"|"$/g, '')
  if (!nombre) continue
  const enlace = `${base}?i=${tokenInvitado(nombre, cupos)}`
  const mensaje =
    `${nombre}: con mucho cariño, los ${evento.anfitriones.titulo} le invitamos a la fiesta en honor a la ` +
    `${evento.advocacion}. Reservamos ${cupos} ${cupos === 1 ? 'lugar' : 'lugares'} para usted. ` +
    `Vea su invitación aquí: ${enlace}`
  const wa = `https://wa.me/?text=${encodeURIComponent(mensaje)}`
  salida.push([nombre, cupos, enlace, mensaje, wa].map(csv).join(','))
}

const destino = 'enlaces.csv'
writeFileSync(destino, '﻿' + salida.join('\n'))
console.log(`✔ ${salida.length - 1} enlaces generados en ${destino}`)
