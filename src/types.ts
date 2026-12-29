export type SeccionId =
  | 'portada'
  | 'cuenta'
  | 'tarjeta'
  | 'invitacion'
  | 'oracion'
  | 'cronograma'
  | 'lugares'
  | 'mallasa'
  | 'artistas'
  | 'recomendaciones'
  | 'galeria'
  | 'confirmacion'
  | 'calendario'
  | 'agradecimiento'
  | 'auspiciadores'
  | 'cierre'

export interface Actividad {
  /** Formato 24 h: "07:00", "14:30" */
  hora: string
  actividad: string
  /** id de un lugar de `lugares` o texto libre */
  lugar?: string
}

export interface DiaCronograma {
  /** Fecha ISO "2027-02-01". El día de la semana se calcula solo. */
  dia: string
  titulo?: string
  actividades: Actividad[]
}

export interface Lugar {
  id: string
  titulo: string
  nombre: string
  direccion: string
  /** Fecha ISO del día (opcional) */
  dia?: string
  hora?: string
  /** Enlace de Google Maps. Si falta, se arma una búsqueda con la dirección. */
  maps?: string
  /** Foto del lugar, ej. "img/iglesia.jpg" */
  imagen?: string | null
}

export interface Artista {
  nombre: string
  /** Video de muestra (TikTok, YouTube) */
  enlace?: string
  tipo?: string
  dia?: string
  imagen?: string | null
  /** true cuando la imagen es un recorte transparente con el logo oficial incluido */
  recorte?: boolean
}

export interface Auspiciador {
  nombre: string
  categoria?: string
  rubro?: string
  telefono?: string
  direccion?: string
  imagen?: string | null
}

export interface ContactoRsvp {
  etiqueta: string
  /** Con código de país, solo dígitos: 591XXXXXXXX */
  numero: string
}

export interface Evento {
  tipo: 'preste' | 'boda' | 'quince' | 'bautizo' | 'cumpleanos' | 'otro'
  tema: string
  slug: string
  urlBase: string
  anio: number
  titulo: string
  lema: string
  advocacion: string
  fraternidad?: { nombre: string; lema?: string; danza?: string }
  localidad: string
  /** Momento principal (misa). Lo usa la cuenta regresiva y el calendario. */
  fecha: string
  fechaFin?: string
  imagenPortada?: string
  /** Imagen de fondo panorámica para la portada (ej. vista aérea de la localidad) */
  imagenFondoPortada?: string
  /** Recorte transparente de la iglesia al pie de la Virgen en la portada */
  imagenIglesiaPortada?: string
  anfitriones: { titulo: string; nombres: string[]; hijos?: string[]; subtitulo?: string }
  recibientes?: { titulo: string; nombres: string[] }
  textoInvitacion: string[]
  oracion?: { titulo: string; parrafos: string[] }
  cronograma: DiaCronograma[]
  lugares: Lugar[]
  sobreLocalidad?: {
    titulo: string
    texto?: string
    fotos: { src: string; pie: string; credito?: string; fuente?: string }[]
  }
  artistas?: { titulo: string; lista: Artista[] }
  recomendaciones?: { titulo: string; items: string[] }
  galeria?: { titulo: string; fotos: { src: string; pie?: string }[] }
  agradecimiento?: { titulo: string; parrafos: string[] }
  auspiciadores?: { titulo: string; lista: Auspiciador[] }
  rsvp: {
    contactos: ContactoRsvp[]
    googleForm?: string | null
    fechaLimite?: string
  }
  cuposPorDefecto: number
  musica?: string | null
  /** Video cinematográfico de introducción (pantalla completa, sin controles) */
  videoIntro?: { src: string; poster?: string; duracion?: number } | null
  /** Páginas optimizadas de la invitación física para el visor 3D tipo libro */
  tarjetaFisica?: {
    titulo?: string
    portada: string
    interiorIzq: string
    interiorDer: string
    contraportada: string
  } | null
  cierre?: { titulo: string; texto?: string; firma?: string }
  og?: { titulo?: string; descripcion?: string; imagen?: string; colorTema?: string }
  secciones: SeccionId[]
}

export interface Invitado {
  nombre: string | null
  cupos: number
}
