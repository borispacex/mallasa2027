// Uso: npm run validar
// Revisa src/data/evento.json y que existan las imágenes y la música en public/.
import { existsSync, readFileSync } from 'node:fs'
import type { Evento } from '../src/types'
import { validarEvento } from '../src/lib/validar'

const evento: Evento = JSON.parse(readFileSync('src/data/evento.json', 'utf8'))
const avisos = validarEvento(evento)

const archivos = [
  evento.imagenPortada,
  evento.imagenFondoPortada,
  evento.imagenIglesiaPortada,
  evento.videoIntro?.src,
  evento.videoIntro?.poster,
  evento.tarjetaFisica?.portada,
  evento.tarjetaFisica?.interiorIzq,
  evento.tarjetaFisica?.interiorDer,
  evento.tarjetaFisica?.contraportada,
  ...evento.lugares.map((l) => l.imagen),
  ...(evento.sobreLocalidad?.fotos.map((f) => f.src) ?? []),
  evento.og?.imagen ?? 'og.jpg',
  ...(evento.galeria?.fotos.map((f) => f.src) ?? []),
  ...(evento.artistas?.lista.map((a) => a.imagen) ?? []),
  ...(evento.auspiciadores?.lista.map((a) => a.imagen) ?? []),
].filter((x): x is string => !!x)
for (const f of archivos)
  if (!/^https?:/.test(f) && !existsSync(`public/${f}`)) avisos.push({ nivel: 'error', campo: 'archivo', mensaje: `No existe public/${f}` })
if (evento.musica && !existsSync(`public/${evento.musica}`))
  avisos.push({ nivel: 'aviso', campo: 'musica', mensaje: `No existe public/${evento.musica} (la invitación funciona sin música)` })

const errores = avisos.filter((a) => a.nivel === 'error')
for (const a of avisos) console.log(`${a.nivel === 'error' ? '✖' : '⚠'} [${a.campo}] ${a.mensaje}`)
console.log(`\n${errores.length} errores, ${avisos.length - errores.length} avisos`)
if (errores.length) process.exit(1)
