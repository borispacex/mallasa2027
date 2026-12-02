import type { Evento } from '../types'
import { minutos } from './fecha'

export interface Aviso {
  nivel: 'error' | 'aviso'
  campo: string
  mensaje: string
}

const HORA = /^([01]\d|2[0-3]):[0-5]\d$/
const DIA = /^\d{4}-\d{2}-\d{2}$/

/** Revisa evento.json antes de publicar. Se usa en `npm run validar` y en la consola en modo dev. */
export function validarEvento(e: Evento): Aviso[] {
  const r: Aviso[] = []
  const err = (campo: string, mensaje: string) => r.push({ nivel: 'error', campo, mensaje })
  const av = (campo: string, mensaje: string) => r.push({ nivel: 'aviso', campo, mensaje })

  if (Number.isNaN(Date.parse(e.fecha))) err('fecha', 'Fecha inválida; usa ISO con zona: 2027-02-02T11:00:00-04:00')
  if (e.fechaFin && Date.parse(e.fechaFin) <= Date.parse(e.fecha)) err('fechaFin', 'Debe ser posterior a "fecha"')
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?[-+]\d{2}:\d{2}$/.test(e.fecha))
    av('fecha', 'Incluye la zona horaria (-04:00) para que la cuenta regresiva sea exacta')

  const idsLugares = new Set(e.lugares.map((l) => l.id))
  const dias = e.cronograma.map((d) => d.dia)
  if ([...dias].sort().join() !== dias.join()) err('cronograma', 'Los días no están en orden')

  e.cronograma.forEach((d, i) => {
    if (!DIA.test(d.dia)) err(`cronograma[${i}].dia`, `"${d.dia}" debe tener formato AAAA-MM-DD`)
    let previa = -1
    d.actividades.forEach((a, j) => {
      const c = `cronograma[${i}].actividades[${j}]`
      if (!HORA.test(a.hora)) return err(c, `Hora "${a.hora}" inválida; usa 24 h (07:00, 14:30)`)
      if (minutos(a.hora) < previa) err(c, `"${a.hora}" está fuera de orden en ${d.dia}`)
      previa = minutos(a.hora)
      if (a.lugar && !idsLugares.has(a.lugar) && /^[a-z0-9-]+$/.test(a.lugar))
        av(c, `El lugar "${a.lugar}" no existe en "lugares"`)
    })
  })

  const diaMisa = e.fecha.slice(0, 10)
  if (dias.length && !dias.includes(diaMisa)) av('fecha', `El día principal ${diaMisa} no está en el cronograma`)

  e.lugares.forEach((l, i) => {
    if (!l.direccion) err(`lugares[${i}]`, `"${l.nombre}" no tiene dirección`)
    if (l.hora && !HORA.test(l.hora)) err(`lugares[${i}].hora`, `Hora "${l.hora}" inválida`)
    if (l.dia && !dias.includes(l.dia)) av(`lugares[${i}].dia`, `${l.dia} no está en el cronograma`)
  })

  e.rsvp.contactos.forEach((c, i) => {
    const n = c.numero.replace(/\D/g, '')
    if (!/^591[67]\d{7}$/.test(n)) av(`rsvp.contactos[${i}]`, `"${c.numero}" no parece celular boliviano (591 + 8 dígitos)`)
    if (/^5917000000\d$/.test(n)) av(`rsvp.contactos[${i}]`, 'Sigue con el número de ejemplo')
  })
  if (e.rsvp.fechaLimite && e.rsvp.fechaLimite > diaMisa) av('rsvp.fechaLimite', 'Es posterior al día principal')

  // Textos de ejemplo pendientes: cualquier "[...]"
  const pendientes = new Set<string>()
  const buscar = (v: unknown, ruta: string) => {
    if (typeof v === 'string' && /\[[^\]]+\]/.test(v)) pendientes.add(`${ruta}: ${v}`)
    else if (Array.isArray(v)) v.forEach((x, i) => buscar(x, `${ruta}[${i}]`))
    else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => buscar(x, ruta ? `${ruta}.${k}` : k))
  }
  buscar(e, '')
  pendientes.forEach((p) => av('pendiente', p))

  if (e.urlBase.includes('tu-dominio')) av('urlBase', 'Cambia urlBase por la dirección real (la necesita la vista previa de WhatsApp)')
  return r
}
