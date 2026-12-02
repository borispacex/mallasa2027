import type { Invitado } from '../types'

// base64url con soporte de tildes y ñ (funciona en navegador y en Node)
export function codificar(texto: string): string {
  const bytes = new TextEncoder().encode(texto)
  let bin = ''
  bytes.forEach((b) => (bin += String.fromCharCode(b)))
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export function decodificar(s: string): string {
  let b = s.replace(/-/g, '+').replace(/_/g, '/')
  while (b.length % 4) b += '='
  const bin = atob(b)
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)))
}

/** Token para el enlace personalizado: ?i=<token> */
export function tokenInvitado(nombre: string, cupos: number): string {
  return codificar(JSON.stringify({ n: nombre, c: cupos }))
}

const limitar = (n: number, porDefecto: number) =>
  Number.isFinite(n) && n > 0 ? Math.min(Math.floor(n), 50) : porDefecto

/**
 * Lee el invitado del enlace. Acepta:
 *  ?i=<token>            (recomendado, se ve limpio)
 *  ?n=Familia%20Pérez&c=4 (manual, útil para pruebas)
 */
export function leerInvitado(search: string, cuposPorDefecto: number): Invitado {
  const p = new URLSearchParams(search)
  const i = p.get('i')
  if (i) {
    try {
      const o = JSON.parse(decodificar(i))
      return {
        nombre: typeof o.n === 'string' && o.n.trim() ? o.n.trim().slice(0, 80) : null,
        cupos: limitar(Number(o.c), cuposPorDefecto),
      }
    } catch {
      /* token inválido: se usa el saludo general */
    }
  }
  const n = p.get('n')?.trim()
  return {
    nombre: n ? n.slice(0, 80) : null,
    cupos: limitar(Number(p.get('c')), cuposPorDefecto),
  }
}
