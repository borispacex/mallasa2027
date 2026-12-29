/**
 * Temas: cada uno define variables CSS que usan todos los componentes.
 * Para un tema nuevo, copia uno existente, cambia los valores y ponlo en evento.json ("tema").
 */
export interface Tema {
  nombre: string
  colores: {
    fondo: string // fondo principal (degradado de arriba)
    fondo2: string // fondo principal (degradado de abajo)
    celeste: string // paneles claros (cronograma)
    oro: string // títulos, botones
    oroOscuro: string
    rojo: string // contorno de títulos, cinta
    verde: string
    pergamino: string
    pergaminoOscuro: string
    tinta: string // texto sobre pergamino
    texto: string // texto sobre el fondo
  }
  fuentes: { titulo: string; script: string; cuerpo: string; serif: string }
  wiphala: boolean
  brillo: boolean
}

export const temas: Record<string, Tema> = {
  // Inspirado en la invitación física 2027 de Mallasa:
  // verde esmeralda vivo con profundidad + oro metálico + guindo ceremonial + pergamino cálido.
  'preste-mallasa': {
    nombre: 'Preste Mallasa 2027 (esmeralda y oro)',
    colores: {
      fondo: '#064420',
      fondo2: '#0d7537',
      celeste: '#1aa34a',
      oro: '#ffd43b',
      oroOscuro: '#c78b0e',
      rojo: '#b51428',
      verde: '#138a3f',
      pergamino: '#fbf1d2',
      pergaminoOscuro: '#dfc47d',
      tinta: '#1a241b',
      texto: '#ffffff',
    },
    fuentes: {
      titulo: "'Lilita One', system-ui, sans-serif",
      script: "'Great Vibes', cursive",
      cuerpo: "'Montserrat', system-ui, sans-serif",
      serif: "'Cormorant Garamond', Georgia, serif",
    },
    wiphala: false,
    brillo: true,
  },
  // Inspirado en las invitaciones impresas de preste paceñas:
  // azul rey + celeste, dorado, rojo, verde, pergamino, wiphala y brillo holográfico.
  'preste-candelaria': {
    nombre: 'Preste Candelaria',
    colores: {
      fondo: '#0e2c70',
      fondo2: '#1f4fb8',
      celeste: '#0b8dd0',
      oro: '#ffd21f',
      oroOscuro: '#d99a00',
      rojo: '#c8102e',
      verde: '#1f9a3e',
      pergamino: '#f6e3a4',
      pergaminoOscuro: '#d9b45a',
      tinta: '#1d2f7a',
      texto: '#ffffff',
    },
    fuentes: {
      titulo: "'Lilita One', system-ui, sans-serif",
      script: "'Great Vibes', cursive",
      cuerpo: "'Montserrat', system-ui, sans-serif",
      serif: "'Cormorant Garamond', Georgia, serif",
    },
    wiphala: false,
    brillo: true,
  },
  'preste-dorado': {
    nombre: 'Preste dorado (noche)',
    colores: {
      fondo: '#1a0f3d',
      fondo2: '#3b1d7a',
      celeste: '#5b3fc4',
      oro: '#f7c948',
      oroOscuro: '#b8860b',
      rojo: '#a4161a',
      verde: '#2d6a4f',
      pergamino: '#f3e2b3',
      pergaminoOscuro: '#c9a34e',
      tinta: '#2a1a5e',
      texto: '#fff8e7',
    },
    fuentes: {
      titulo: "'Lilita One', system-ui, sans-serif",
      script: "'Great Vibes', cursive",
      cuerpo: "'Montserrat', system-ui, sans-serif",
      serif: "'Cormorant Garamond', Georgia, serif",
    },
    wiphala: false,
    brillo: true,
  },
  'floral-terracota': {
    nombre: 'Floral terracota (boda)',
    colores: {
      fondo: '#7a3b22',
      fondo2: '#a65a3a',
      celeste: '#8a9a7b',
      oro: '#f4e4c9',
      oroOscuro: '#c58b5c',
      rojo: '#5a2a17',
      verde: '#6b7d5c',
      pergamino: '#fbf3e6',
      pergaminoOscuro: '#e3cdb0',
      tinta: '#5a2a17',
      texto: '#fffaf2',
    },
    fuentes: {
      titulo: "'Cormorant Garamond', Georgia, serif",
      script: "'Great Vibes', cursive",
      cuerpo: "'Montserrat', system-ui, sans-serif",
      serif: "'Cormorant Garamond', Georgia, serif",
    },
    wiphala: false,
    brillo: false,
  },
}

export function aplicarTema(id: string) {
  const t = temas[id] ?? temas['preste-candelaria']
  const r = document.documentElement.style
  for (const [k, v] of Object.entries(t.colores)) r.setProperty(`--c-${k}`, v)
  for (const [k, v] of Object.entries(t.fuentes)) r.setProperty(`--f-${k}`, v)
  document.documentElement.dataset.wiphala = String(t.wiphala)
  document.documentElement.dataset.brillo = String(t.brillo)
  return t
}
