import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import type { Artista, Evento } from '../types'
import { enlaceReproductor } from '../lib/enlaces'
import { useRevelar3D } from '../lib/animacion'
import { obtenerEntornoNavegador } from '../lib/navegador'
import textos from '../data/textos.json'
import { Aparecer, Cinta, Icono, Seccion, Tarjeta3D } from './ui'

interface EstiloEscenario {
  imagen: string
  filtro: string
  tinte: string
  hazA: string
  hazB: string
  bokeh: string
  duracion: string
  retraso: string
}

/** 9 fondos de recepción social de preste paceño + Kullawada real exclusiva para la Banda. */
const ESCENARIOS: EstiloEscenario[] = [
  // 0. Internacional Eclisma
  {
    imagen: 'img/escenarios/preste-1.webp',
    filtro: 'saturate(1.14) contrast(1.06) brightness(0.86)',
    tinte: 'radial-gradient(ellipse 85% 80% at 50% 45%, rgba(255,180,45,0.22), rgba(6,68,32,0.55) 75%, rgba(6,68,32,0.92) 100%)',
    hazA: 'rgba(255, 214, 78, 0.58)',
    hazB: 'rgba(255, 118, 42, 0.44)',
    bokeh: '#ffd24d',
    duracion: '5.2s',
    retraso: '0s',
  },
  // 1. Águilas de América
  {
    imagen: 'img/escenarios/preste-2.webp',
    filtro: 'saturate(1.16) contrast(1.06) brightness(0.88)',
    tinte: 'radial-gradient(ellipse 85% 80% at 50% 45%, rgba(255,205,58,0.22), rgba(6,92,68,0.52) 75%, rgba(6,68,32,0.92) 100%)',
    hazA: 'rgba(255, 232, 120, 0.6)',
    hazB: 'rgba(46, 230, 185, 0.48)',
    bokeh: '#ffe27a',
    duracion: '4.6s',
    retraso: '-1.3s',
  },
  // 2. Agrupación Ábida
  {
    imagen: 'img/escenarios/preste-3.webp',
    filtro: 'saturate(1.22) contrast(1.08) brightness(0.88)',
    tinte: 'radial-gradient(ellipse 85% 80% at 50% 45%, rgba(196,28,128,0.26), rgba(32,16,58,0.55) 75%, rgba(6,68,32,0.92) 100%)',
    hazA: 'rgba(255, 120, 215, 0.56)',
    hazB: 'rgba(255, 216, 84, 0.48)',
    bokeh: '#ff85d6',
    duracion: '5.8s',
    retraso: '-2.4s',
  },
  // 3. Antony y los Internacionales Adoyi
  {
    imagen: 'img/escenarios/preste-4.webp',
    filtro: 'saturate(1.16) contrast(1.06) brightness(0.86)',
    tinte: 'radial-gradient(ellipse 85% 80% at 50% 45%, rgba(20,110,235,0.24), rgba(8,40,86,0.55) 75%, rgba(6,68,32,0.92) 100%)',
    hazA: 'rgba(92, 205, 255, 0.56)',
    hazB: 'rgba(255, 214, 70, 0.5)',
    bokeh: '#73d6ff',
    duracion: '4.9s',
    retraso: '-0.8s',
  },
  // 4. Agrupación Krimalda
  {
    imagen: 'img/escenarios/preste-5.webp',
    filtro: 'saturate(1.18) contrast(1.06) brightness(0.86)',
    tinte: 'radial-gradient(ellipse 85% 80% at 50% 45%, rgba(16,185,205,0.24), rgba(10,48,78,0.55) 75%, rgba(6,68,32,0.92) 100%)',
    hazA: 'rgba(84, 245, 232, 0.54)',
    hazB: 'rgba(255, 198, 64, 0.48)',
    bokeh: '#66f7eb',
    duracion: '5.5s',
    retraso: '-3.1s',
  },
  // 5. Internacional Macky Morales
  {
    imagen: 'img/escenarios/preste-6.webp',
    filtro: 'saturate(1.14) contrast(1.06) brightness(0.88)',
    tinte: 'radial-gradient(ellipse 85% 80% at 50% 45%, rgba(255,205,64,0.22), rgba(14,72,76,0.54) 75%, rgba(6,68,32,0.92) 100%)',
    hazA: 'rgba(255, 244, 175, 0.62)',
    hazB: 'rgba(112, 218, 255, 0.46)',
    bokeh: '#fff0a6',
    duracion: '4.4s',
    retraso: '-1.9s',
  },
  // 6. Agrupación Perfume del Amor
  {
    imagen: 'img/escenarios/preste-7.webp',
    filtro: 'saturate(1.16) contrast(1.06) brightness(0.86)',
    tinte: 'radial-gradient(ellipse 85% 80% at 50% 45%, rgba(215,24,78,0.24), rgba(58,14,42,0.55) 75%, rgba(6,68,32,0.92) 100%)',
    hazA: 'rgba(255, 130, 165, 0.56)',
    hazB: 'rgba(255, 208, 92, 0.48)',
    bokeh: '#ff94b2',
    duracion: '6.0s',
    retraso: '-2.7s',
  },
  // 7. Son de Amar
  {
    imagen: 'img/escenarios/preste-8.webp',
    filtro: 'saturate(1.16) contrast(1.06) brightness(0.88)',
    tinte: 'radial-gradient(ellipse 85% 80% at 50% 45%, rgba(235,58,28,0.24), rgba(74,32,16,0.54) 75%, rgba(6,68,32,0.92) 100%)',
    hazA: 'rgba(255, 220, 90, 0.58)',
    hazB: 'rgba(255, 110, 75, 0.5)',
    bokeh: '#ffd65c',
    duracion: '5.0s',
    retraso: '-0.5s',
  },
  // 8. Chuyma Bolivia
  {
    imagen: 'img/escenarios/preste-9.webp',
    filtro: 'saturate(1.18) contrast(1.06) brightness(0.86)',
    tinte: 'radial-gradient(ellipse 85% 80% at 50% 45%, rgba(20,145,68,0.26), rgba(46,54,18,0.52) 75%, rgba(6,68,32,0.92) 100%)',
    hazA: 'rgba(255, 224, 82, 0.58)',
    hazB: 'rgba(74, 240, 140, 0.48)',
    bokeh: '#ffe052',
    duracion: '5.6s',
    retraso: '-3.6s',
  },
  // 9. Banda Orquesta Internacional Verdaderos Mayas Renacer — Kullawada real
  {
    imagen: 'img/escenarios/fiesta-10.webp',
    filtro: 'saturate(1.2) contrast(1.08) brightness(0.85)',
    tinte: 'radial-gradient(ellipse 85% 80% at 50% 45%, rgba(255,196,42,0.26), rgba(78,52,14,0.54) 75%, rgba(6,68,32,0.92) 100%)',
    hazA: 'rgba(255, 220, 82, 0.6)',
    hazB: 'rgba(255, 145, 45, 0.5)',
    bokeh: '#ffd74b',
    duracion: '4.8s',
    retraso: '-1.5s',
  },
]

const BOKEH_PUNTOS = [
  { left: '18%', top: '42%', size: 22, delay: '0s' },
  { left: '80%', top: '38%', size: 24, delay: '-1.4s' },
  { left: '30%', top: '58%', size: 16, delay: '-2.6s' },
  { left: '70%', top: '56%', size: 18, delay: '-0.8s' },
  { left: '50%', top: '30%', size: 28, delay: '-1.9s' },
]

/**
 * Compensación óptica por proporción de cada recorte (vertical vs horizontal)
 * con base inferior compartida (`origin-bottom`) para que todos apoyen exactamente igual sobre el botón.
 */
const AJUSTE_OPTICO: Record<string, string> = {
  'img/grupos/eclisma.webp': 'px-2 pt-2 pb-2 scale-[0.98]',
  'img/grupos/aguilas.webp': 'px-1 pt-1 pb-2 scale-[1.04]',
  'img/grupos/abida.webp': 'px-3 pt-4 pb-2 sm:px-3.5 sm:pt-5',
  'img/grupos/adoyi.webp': 'px-3 pt-4 pb-2 sm:px-3.5 sm:pt-5',
  'img/grupos/macky-morales.webp': 'px-4 pt-6 pb-2 sm:px-5 sm:pt-7',
  'img/grupos/perfume-del-amor.webp': 'px-1 pt-2 pb-2 scale-[1.06]',
  'img/grupos/mayas.webp': 'px-1 pt-2 pb-2 scale-[1.06]',
  'img/grupos/son-de-amar.webp': 'px-0.5 pt-2 pb-2 scale-[1.10]',
  'img/grupos/krimalda.webp': 'px-0 pt-2 pb-2 scale-[1.12]',
  'img/grupos/chuyma-bolivia.webp': 'px-0 pt-2 pb-2 scale-[1.12]',
}

/** Escenario luminoso difuminado que se funde sin bordes hacia la transparencia del fondo. */
function EscenarioFiesta({
  estilo,
  indice,
  ligero,
  principal = false,
}: {
  estilo: EstiloEscenario
  indice: number
  ligero: boolean
  principal?: boolean
}) {
  return (
    <div
      aria-hidden
      className={`escenario-fiesta pointer-events-none absolute inset-0 overflow-hidden ${
        principal ? 'escenario-difuminado-estelar' : 'escenario-difuminado'
      }`}
      style={
        {
          '--haz-a': estilo.hazA,
          '--haz-b': estilo.hazB,
          '--bokeh': estilo.bokeh,
          '--dur': estilo.duracion,
          '--del': estilo.retraso,
        } as CSSProperties
      }
    >
      <img
        src={estilo.imagen}
        alt=""
        loading="lazy"
        decoding="async"
        className={`size-full object-cover ${
          ligero ? '' : `escenario-camara ${indice % 2 === 1 ? 'escenario-camara-inv' : ''}`
        }`}
        style={ligero ? undefined : { filter: estilo.filtro, animationDelay: `${-(indice * 1.3)}s` }}
      />

      <div className="absolute inset-0" style={{ background: estilo.tinte }} />

      {/* Aura cálida dorada más intensa detrás de los dos grupos principales */}
      {principal && (
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 58% at 50% 44%, rgba(255,235,140,0.34), transparent 72%)',
          }}
        />
      )}

      {/* En WebViews (modo ligero) omitimos las capas animadas con blur y mix-blend-mode */}
      {!ligero && (
        <>
          <span className="haz-escenario haz-izq" />
          <span className="haz-escenario haz-der" />
          <span className="foco-top left-[18%]" />
          <span className="foco-top right-[18%]" />

          {(principal ? BOKEH_PUNTOS : BOKEH_PUNTOS.slice(0, 3)).map((b, j) => (
            <span
              key={j}
              className="bokeh-fiesta"
              style={{
                left: b.left,
                top: b.top,
                width: `${b.size}px`,
                height: `${b.size}px`,
                animationDelay: `${-(indice * 0.7 + j * 0.9)}s`,
              }}
            />
          ))}

          {(principal ? [0, 1, 2, 3, 4] : [0, 1, 2]).map((k) => (
            <i
              key={k}
              className="chispa-escenario"
              style={{
                left: `${20 + ((indice * 19 + k * 21) % 60)}%`,
                animationDuration: `${3.0 + ((indice + k) % 4) * 0.7}s`,
                animationDelay: `${-((indice * 1.1 + k * 0.85) % 4)}s`,
              }}
            />
          ))}
        </>
      )}
    </div>
  )
}

const iniciales = (n: string) =>
  n
    .replace(/[[\]]/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('')

/** Ventana con el video del grupo. El reproductor se carga solo al abrirla (cuida los datos móviles). */
function ModalVideo({ artista, cerrar }: { artista: Artista; cerrar: () => void }) {
  const video = enlaceReproductor(artista.enlace!)!
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    document.querySelector('audio')?.pause()
    document.body.classList.add('bloqueado')
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && cerrar()
    window.addEventListener('keydown', tecla)
    return () => {
      document.body.classList.remove('bloqueado')
      window.removeEventListener('keydown', tecla)
    }
  }, [cerrar])

  return createPortal(
    <div
      className="modal-fondo fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={artista.nombre}
      onClick={cerrar}
    >
      <div
        className={`modal-caja w-full overflow-hidden rounded-2xl border border-oro/40 bg-fondo shadow-2xl ${video.vertical ? 'max-w-sm' : 'max-w-3xl'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-oro/20 px-4 py-3">
          <span className="ecualizador" aria-hidden>
            <i />
            <i />
            <i />
            <i />
          </span>
          <h3 className="min-w-0 flex-1 truncate font-serif text-xl font-bold leading-tight text-oro">
            {artista.nombre}
          </h3>
          <button
            type="button"
            aria-label={textos.artistas.cerrar}
            onClick={cerrar}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition active:scale-[0.96]"
          >
            <Icono nombre="cerrar" className="size-5" />
          </button>
        </div>
        <div className="relative bg-black">
          {cargando && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-fondo/90 text-xs font-medium tracking-widest text-oro/85 uppercase">
              <span className="ecualizador" aria-hidden>
                <i />
                <i />
                <i />
                <i />
              </span>
              <span>Cargando video…</span>
            </div>
          )}
          <iframe
            title={artista.nombre}
            src={video.src}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            onLoad={() => setCargando(false)}
            className={`block w-full border-0 bg-black ${video.vertical ? 'h-[68dvh] max-h-[600px]' : 'aspect-video'}`}
          />
        </div>
        <div className="flex items-center justify-center border-t border-oro/20 p-3">
          <a
            href={artista.enlace}
            target="_blank"
            rel="noopener noreferrer"
            className="boton-oro min-h-11 !py-2 !px-5 text-xs"
          >
            {video.plataforma === 'tiktok' ? 'Abrir video en TikTok' : textos.artistas.abrirFuera}
          </a>
        </div>
      </div>
    </div>,
    document.body,
  )
}

/**
 * Escenario libre sin bordes para los 2 grupos principales (Internacional Eclisma y Águilas de América):
 * el fondo de escenario se desvanece suavemente en transparencia y el recorte manda en primer plano.
 */
function EscenarioPrincipal({
  art,
  indice,
  ligero,
  alAbrirVideo,
}: {
  art: Artista
  indice: number
  ligero: boolean
  alAbrirVideo: (art: Artista) => void
}) {
  const conVideo = Boolean(art.enlace && enlaceReproductor(art.enlace))
  const estilo = ESCENARIOS[indice % ESCENARIOS.length]
  const ajuste = (art.imagen && AJUSTE_OPTICO[art.imagen]) || 'p-2'

  return (
    <div className="artista-card">
      <Tarjeta3D className="relative rounded-3xl">
        <article className="group relative flex flex-col items-center">
          {/* Escenario amplio simétrico difuminado en sus 4 bordes */}
          <div className="relative aspect-[1/1.05] w-full">
            {art.recorte && <EscenarioFiesta estilo={estilo} indice={indice} ligero={ligero} principal />}

            {/* Resplandor dorado sutil detrás del grupo principal */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-4 z-[5] rounded-full opacity-75"
              style={{
                background:
                  'radial-gradient(circle at 50% 48%, rgba(255,220,90,0.22), transparent 68%)',
              }}
            />

            {/* Recorte nítido y balanceado ópticamente apoyado sobre la misma base */}
            {art.imagen ? (
              <div className="pointer-events-none absolute inset-0 z-10 flex items-end justify-center">
                <img
                  src={art.imagen}
                  alt={art.nombre}
                  loading="lazy"
                  decoding="async"
                  className={
                    art.recorte
                      ? `size-full origin-bottom object-contain object-bottom transition-transform duration-300 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-1.5 ${ajuste} ${
                          ligero
                            ? 'drop-shadow-[0_10px_18px_rgba(0,0,0,0.62)]'
                            : '[filter:drop-shadow(0_16px_26px_rgba(0,0,0,0.72))_drop-shadow(0_0_24px_rgba(255,212,59,0.3))]'
                        }`
                      : 'escenario-difuminado-estelar size-full object-cover transition-transform duration-300 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105'
                  }
                />
              </div>
            ) : (
              <div className="absolute inset-0 grid place-items-center">
                <span className="titulo-festivo text-5xl">{iniciales(art.nombre) || '♪'}</span>
              </div>
            )}
          </div>

          <h3 className={art.recorte ? 'sr-only' : 'titulo-oro mt-2 text-center text-xl sm:text-2xl'}>
            {art.nombre}
          </h3>

          <div className="relative z-20 -mt-3 flex min-h-11 items-center justify-center sm:-mt-3.5">
            {conVideo && (
              <span className="boton-oro pointer-events-none relative z-30 min-h-11 !px-5 !py-2 text-xs shadow-[0_10px_24px_rgba(0,0,0,0.45)] sm:text-sm">
                <span aria-hidden className="pl-0.5 text-[11px]">
                  ▶
                </span>
                <span>Ver video</span>
              </span>
            )}
          </div>
          {conVideo && (
            <button
              type="button"
              onClick={() => alAbrirVideo(art)}
              aria-label={`${textos.artistas.verVideo}: ${art.nombre}`}
              className="absolute inset-0 z-30 cursor-pointer rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-oro"
            />
          )}
        </article>
      </Tarjeta3D>
    </div>
  )
}

/**
 * Escenario libre simétrico (1:1) para las 8 agrupaciones restantes (4+4 en PC, 2×4 en móvil):
 * todos los grupos comparten la misma proporción visual y eje central sin bordes ni etiquetas.
 */
function EscenarioElenco({
  art,
  indice,
  ligero,
  alAbrirVideo,
}: {
  art: Artista
  indice: number
  ligero: boolean
  alAbrirVideo: (art: Artista) => void
}) {
  const conVideo = Boolean(art.enlace && enlaceReproductor(art.enlace))
  const estilo = ESCENARIOS[indice % ESCENARIOS.length]
  const ajuste = (art.imagen && AJUSTE_OPTICO[art.imagen]) || 'p-2'

  return (
    <div className="artista-card">
      <Tarjeta3D className="relative rounded-3xl">
        <article className="group relative flex flex-col items-center">
          <div className="relative aspect-square w-full">
            {art.recorte && <EscenarioFiesta estilo={estilo} indice={indice} ligero={ligero} />}

            {art.imagen ? (
              <div className="pointer-events-none absolute inset-0 z-10 flex items-end justify-center">
                <img
                  src={art.imagen}
                  alt={art.nombre}
                  loading="lazy"
                  decoding="async"
                  className={
                    art.recorte
                      ? `size-full origin-bottom object-contain object-bottom transition-transform duration-300 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-1 ${ajuste} ${
                          ligero ? '' : 'drop-shadow-[0_12px_20px_rgba(0,0,0,0.68)]'
                        }`
                      : 'escenario-difuminado size-full object-cover transition-transform duration-300 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105'
                  }
                />
              </div>
            ) : (
              <div className="absolute inset-0 grid place-items-center">
                <span className="titulo-festivo text-4xl">{iniciales(art.nombre) || '♪'}</span>
              </div>
            )}
          </div>

          <h3 className={art.recorte ? 'sr-only' : 'titulo-oro mt-2 text-center text-sm sm:text-base'}>
            {art.nombre}
          </h3>

          {/* Altura uniforme reservada, levemente montado sobre el borde inferior de la imagen (~2 mm) */}
          <div className="relative z-20 -mt-2.5 flex min-h-9 items-center justify-center sm:-mt-3 sm:min-h-10">
            {conVideo && (
              <span className="pointer-events-none relative z-30 inline-flex min-h-9 items-center gap-1.5 rounded-full border border-oro/65 bg-fondo/90 px-3.5 py-1 text-[10.5px] font-bold tracking-wider text-oro uppercase shadow-[0_8px_18px_rgba(0,0,0,0.42)] transition [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-oro [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-[#2b1a00] sm:min-h-10 sm:px-4 sm:text-[11px]">
                <span aria-hidden className="pl-0.5 text-[9px]">
                  ▶
                </span>
                <span>Ver video</span>
              </span>
            )}
          </div>
          {conVideo && (
            <button
              type="button"
              onClick={() => alAbrirVideo(art)}
              aria-label={`${textos.artistas.verVideo}: ${art.nombre}`}
              className="absolute inset-0 z-30 cursor-pointer rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-oro"
            />
          )}
        </article>
      </Tarjeta3D>
    </div>
  )
}

export function Artistas({ evento }: { evento: Evento }) {
  const a = evento.artistas
  const [abierto, setAbierto] = useState<Artista | null>(null)
  const [enVista, setEnVista] = useState(false)
  const cerrar = useCallback(() => setAbierto(null), [])
  const contenedorRef = useRef<HTMLDivElement>(null)
  const ligero = obtenerEntornoNavegador().modoLigero
  useRevelar3D(contenedorRef, '.artista-card', { y: 18, rotateX: 6, stagger: 0.045, duration: 0.48 })

  // Pausa las animaciones de escenario cuando la cartelera está fuera del viewport
  useEffect(() => {
    const el = contenedorRef.current
    if (!el || ligero || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      ([entry]) => setEnVista(entry.isIntersecting),
      { rootMargin: '220px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ligero])

  if (!a?.lista.length) return null

  // Jerarquía 2 + 4 + 4 en escritorio (1 + 1 y 2 + 2 + 2 + 2 en móvil)
  const conPrincipales = a.lista.length >= 6
  const principales = conPrincipales ? a.lista.slice(0, 2) : []
  const resto = conPrincipales ? a.lista.slice(2) : a.lista

  return (
    <Seccion id="artistas" ancho="max-w-6xl">
      <Aparecer>
        <Cinta subtitulo="Estará amenizada por">{a.titulo}</Cinta>
      </Aparecer>

      <div ref={contenedorRef} data-pausado={!enVista ? 'true' : undefined}>
        {/* Bloque 1: 2 principales — Móvil: 1 y 1 grandes · Escritorio: 2 lado a lado */}
        {principales.length > 0 && (
          <div className="mb-8 sm:mb-12">
            <div className="escena-3d mx-auto grid max-w-4xl grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-8 lg:gap-12">
              {principales.map((art, i) => (
                <EscenarioPrincipal
                  key={art.nombre}
                  art={art}
                  indice={i}
                  ligero={ligero}
                  alAbrirVideo={setAbierto}
                />
              ))}
            </div>
          </div>
        )}

        {/* Bloque 2: 8 restantes — Móvil: 2 + 2 + 2 + 2 · Escritorio: 4 + 4 */}
        <div className="escena-3d grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 sm:gap-y-9 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-10">
          {resto.map((art, i) => (
            <EscenarioElenco
              key={art.nombre}
              art={art}
              indice={i + principales.length}
              ligero={ligero}
              alAbrirVideo={setAbierto}
            />
          ))}
        </div>
      </div>

      {abierto && <ModalVideo artista={abierto} cerrar={cerrar} />}
    </Seccion>
  )
}
