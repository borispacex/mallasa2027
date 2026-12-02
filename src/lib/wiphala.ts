// Patrón de la wiphala (7x7, diagonal blanca de abajo-izquierda a arriba-derecha) como imagen SVG.
const COLORES = ['#e30613', '#f39200', '#ffed00', '#ffffff', '#00963f', '#0069b4', '#662483']

export function wiphalaUrl(celda = 6): string {
  let rects = ''
  for (let y = 0; y < 7; y++)
    for (let x = 0; x < 7; x++)
      rects += `<rect x='${x * celda}' y='${y * celda}' width='${celda}' height='${celda}' fill='${COLORES[(x + y + 4) % 7]}'/>`
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${7 * celda}' height='${7 * celda}'>${rects}</svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}
