/** Reemplaza {clave} en una plantilla de textos.json. Una clave desconocida queda tal cual. */
export const rellenar = (plantilla: string, valores: Record<string, string | number>) =>
  plantilla.replace(/\{(\w+)\}/g, (original, clave) => String(valores[clave] ?? original))
