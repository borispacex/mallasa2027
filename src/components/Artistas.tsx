import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import type { Artista, Evento } from '../types'
import { enlaceReproductor } from '../lib/enlaces'
import { diaCorto } from '../lib/fecha'
import { useRevelar3D } from '../lib/animacion'
import textos from '../data/textos.json'
import { Aparecer, Cinta, Icono, Seccion, Tarjeta3D } from './ui'

interface EstiloEscenario {
  imagen: string
  filtro: string
  tinte: string
  hazA: string
  hazB: string
  bokeh: string
  borde: string
  duracion: string
  retraso: string
}

/** 9 fondos de recepción social de preste paceño (salones, carpas, luces, sonido, cholitas y ternos brindando) + Kullawada real exclusiva para la Banda. */
const ESCENARIOS: EstiloEscenario[] = [
  // 0. Internacional Eclisma — Salón de preste paceño, luces cálidas oro/ámbar, cholitas y ternos brindando
  {
    imagen: 'img/escenarios/preste-1.webp',
    filtro: 'saturate(1.14) contrast(1.06) brightness(0.86)',
    tinte: 'linear-gradient(180deg, rgba(245,130,20,0.22) 0%, rgba(18,36,14,0.28) 68%, rgba(4,10,6,0.76) 100%)',
    hazA: 'rgba(255, 210, 72, 0.56)',
    hazB: 'rgba(255, 102, 36, 0.44)',
    bokeh: '#ffd24d',
    borde: 'rgba(255, 196, 54, 0.72)',
    duracion: '5.2s',
    retraso: '0s',
  },
  // 1. Águilas de América — Carpa gigante de preste con luces oro y turquesa, mesas con cerveza, cholitas y ternos
  {
    imagen: 'img/escenarios/preste-2.webp',
    filtro: 'saturate(1.16) contrast(1.06) brightness(0.88)',
    tinte: 'linear-gradient(180deg, rgba(255,190,40,0.18) 0%, rgba(6,112,90,0.3) 68%, rgba(0,20,16,0.76) 100%)',
    hazA: 'rgba(255, 232, 120, 0.6)',
    hazB: 'rgba(46, 230, 185, 0.48)',
    bokeh: '#ffe27a',
    borde: 'rgba(255, 212, 59, 0.75)',
    duracion: '4.6s',
    retraso: '-1.3s',
  },
  // 2. Agrupación Ábida — Salón real de eventos de dos pisos con estructura truss, bola disco y luces fucsia/rojas
  {
    imagen: 'img/escenarios/preste-3.webp',
    filtro: 'saturate(1.22) contrast(1.08) brightness(0.88)',
    tinte: 'linear-gradient(180deg, rgba(196,28,128,0.28) 0%, rgba(46,14,84,0.34) 68%, rgba(12,4,26,0.78) 100%)',
    hazA: 'rgba(255, 120, 215, 0.56)',
    hazB: 'rgba(255, 216, 84, 0.48)',
    bokeh: '#ff85d6',
    borde: 'rgba(255, 130, 210, 0.68)',
    duracion: '5.8s',
    retraso: '-2.4s',
  },
  // 3. Antony y los Internacionales Adoyi — Salón paceño con luces azul eléctrico y oro, invitados brindando con cerveza
  {
    imagen: 'img/escenarios/preste-4.webp',
    filtro: 'saturate(1.16) contrast(1.06) brightness(0.86)',
    tinte: 'linear-gradient(180deg, rgba(20,110,235,0.24) 0%, rgba(8,40,95,0.34) 68%, rgba(2,12,32,0.78) 100%)',
    hazA: 'rgba(92, 205, 255, 0.56)',
    hazB: 'rgba(255, 214, 70, 0.5)',
    bokeh: '#73d6ff',
    borde: 'rgba(115, 214, 255, 0.68)',
    duracion: '4.9s',
    retraso: '-0.8s',
  },
  // 4. Agrupación Krimalda — Escenario grande con luces beam turquesa/oro y público brindando con cerveza
  {
    imagen: 'img/escenarios/preste-5.webp',
    filtro: 'saturate(1.18) contrast(1.06) brightness(0.86)',
    tinte: 'linear-gradient(180deg, rgba(16,185,205,0.24) 0%, rgba(14,42,92,0.34) 68%, rgba(4,14,32,0.78) 100%)',
    hazA: 'rgba(84, 245, 232, 0.54)',
    hazB: 'rgba(255, 198, 64, 0.48)',
    bokeh: '#66f7eb',
    borde: 'rgba(102, 247, 235, 0.68)',
    duracion: '5.5s',
    retraso: '-3.1s',
  },
  // 5. Internacional Macky Morales — Salón de gala paceño con luces champán doradas, cholitas y ternos brindando
  {
    imagen: 'img/escenarios/preste-6.webp',
    filtro: 'saturate(1.14) contrast(1.06) brightness(0.88)',
    tinte: 'linear-gradient(180deg, rgba(255,205,64,0.2) 0%, rgba(18,74,104,0.3) 68%, rgba(6,22,34,0.76) 100%)',
    hazA: 'rgba(255, 244, 175, 0.62)',
    hazB: 'rgba(112, 218, 255, 0.46)',
    bokeh: '#fff0a6',
    borde: 'rgba(255, 224, 102, 0.76)',
    duracion: '4.4s',
    retraso: '-1.9s',
  },
  // 6. Agrupación Perfume del Amor — Recepción social de preste con lluvia de mixtura, luces rubí/magenta y brindis
  {
    imagen: 'img/escenarios/preste-7.webp',
    filtro: 'saturate(1.16) contrast(1.06) brightness(0.86)',
    tinte: 'linear-gradient(180deg, rgba(215,24,78,0.24) 0%, rgba(72,10,44,0.32) 68%, rgba(20,4,14,0.78) 100%)',
    hazA: 'rgba(255, 130, 165, 0.56)',
    hazB: 'rgba(255, 208, 92, 0.48)',
    bokeh: '#ff94b2',
    borde: 'rgba(255, 148, 175, 0.68)',
    duracion: '6.0s',
    retraso: '-2.7s',
  },
  // 7. Son de Amar — Tinglado de preste paceño con torres line-array, luces rojo coral y fuego, gente brindando cerveza
  {
    imagen: 'img/escenarios/preste-8.webp',
    filtro: 'saturate(1.16) contrast(1.06) brightness(0.88)',
    tinte: 'linear-gradient(180deg, rgba(235,58,28,0.22) 0%, rgba(92,32,8,0.3) 68%, rgba(22,8,3,0.76) 100%)',
    hazA: 'rgba(255, 220, 90, 0.58)',
    hazB: 'rgba(255, 110, 75, 0.5)',
    bokeh: '#ffd65c',
    borde: 'rgba(255, 198, 72, 0.72)',
    duracion: '5.0s',
    retraso: '-0.5s',
  },
  // 8. Chuyma Bolivia — Escenario de fiesta nocturna en carpa iluminada con luces esmeralda y oro
  {
    imagen: 'img/escenarios/preste-9.webp',
    filtro: 'saturate(1.18) contrast(1.06) brightness(0.86)',
    tinte: 'linear-gradient(180deg, rgba(20,145,68,0.26) 0%, rgba(95,38,10,0.3) 68%, rgba(8,26,12,0.78) 100%)',
    hazA: 'rgba(255, 224, 82, 0.58)',
    hazB: 'rgba(74, 240, 140, 0.48)',
    bokeh: '#ffe052',
    borde: 'rgba(255, 212, 59, 0.74)',
    duracion: '5.6s',
    retraso: '-3.6s',
  },
  // 9. Banda Orquesta Internacional Verdaderos Mayas Renacer — ÚNICA con foto real de Kullawada bailando en Gran Poder, La Paz
  {
    imagen: 'img/escenarios/fiesta-10.webp',
    filtro: 'saturate(1.2) contrast(1.08) brightness(0.85)',
    tinte: 'linear-gradient(180deg, rgba(255,196,42,0.26) 0%, rgba(110,58,8,0.34) 68%, rgba(14,9,2,0.8) 100%)',
    hazA: 'rgba(255, 220, 82, 0.6)',
    hazB: 'rgba(255, 145, 45, 0.5)',
    bokeh: '#ffd74b',
    borde: 'rgba(255, 212, 59, 0.78)',
    duracion: '4.8s',
    retraso: '-1.5s',
  },
]

const BOKEH_PUNTOS = [
  { left: '14%', top: '42%', size: 22, delay: '0s' },
  { left: '82%', top: '38%', size: 26, delay: '-1.4s' },
  { left: '28%', top: '58%', size: 16, delay: '-2.6s' },
  { left: '72%', top: '56%', size: 18, delay: '-0.8s' },
  { left: '50%', top: '30%', size: 30, delay: '-1.9s' },
]

/** Fondo vivo de escenario real (parlantes, luces, público bailando) con movimiento de cámara y reflectores. */
function EscenarioFiesta({ estilo, indice }: { estilo: EstiloEscenario; indice: number }) {
  return (
    <div
      aria-hidden
      className="escenario-fiesta pointer-events-none absolute inset-0 overflow-hidden bg-fondo"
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
      {/* Escenario real de concierto con movimiento suave de cámara viva (Ken Burns GPU) */}
      <img
        src={estilo.imagen}
        alt=""
        loading="lazy"
        className={`escenario-camara size-full object-cover ${indice % 2 === 1 ? 'escenario-camara-inv' : ''}`}
        style={{ filter: estilo.filtro, animationDelay: `${-(indice * 1.3)}s` }}
      />

      {/* Tinte de iluminación exclusivo de cada artista + viñeta inferior para legibilidad del logo */}
      <div className="absolute inset-0" style={{ background: estilo.tinte }} />

      {/* Reflectores móviles cruzados desde las esquinas superiores del escenario */}
      <span className="haz-escenario haz-izq" />
      <span className="haz-escenario haz-der" />

      {/* Focos luminosos en la parte superior */}
      <span className="foco-top left-[12%]" />
      <span className="foco-top right-[12%]" />

      {/* Luces bokeh del público y escenario latiendo al ritmo */}
      {BOKEH_PUNTOS.map((b, j) => (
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

      {/* Chispas de celebración subiendo detrás del grupo */}
      {[0, 1, 2, 3, 4].map((k) => (
        <i
          key={k}
          className="chispa-escenario"
          style={{
            left: `${14 + ((indice * 19 + k * 21) % 74)}%`,
            animationDuration: `${3.0 + ((indice + k) % 4) * 0.7}s`,
            animationDelay: `${-((indice * 1.1 + k * 0.85) % 4)}s`,
          }}
        />
      ))}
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
    // Silencia la música de fondo para que se escuche el grupo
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

export function Artistas({ evento }: { evento: Evento }) {
  const a = evento.artistas
  const [abierto, setAbierto] = useState<Artista | null>(null)
  const cerrar = useCallback(() => setAbierto(null), [])
  const gridRef = useRef<HTMLDivElement>(null)
  useRevelar3D(gridRef, '.artista-card', { y: 20, rotateX: 8, stagger: 0.05, duration: 0.5 })

  if (!a?.lista.length) return null
  return (
    <Seccion id="artistas" ancho="max-w-6xl">
      <Aparecer>
        <Cinta subtitulo="Estará amenizada por">{a.titulo}</Cinta>
      </Aparecer>
      <div ref={gridRef} className="escena-3d grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:gap-7">
        {a.lista.map((art, i) => {
          const conVideo = !!art.enlace && !!enlaceReproductor(art.enlace)
          const etiqueta = [art.tipo, art.dia && diaCorto(art.dia)].filter(Boolean).join(' · ')
          const estilo = ESCENARIOS[i % ESCENARIOS.length]
          return (
            <div key={i} className="artista-card will-change-transform">
              <Tarjeta3D className="relative rounded-2xl sm:rounded-3xl">
                <article
                  className="afiche group relative aspect-[3/4] overflow-hidden rounded-2xl bg-fondo sm:rounded-3xl"
                  style={{ borderColor: estilo.borde }}
                >
                  {art.recorte && <EscenarioFiesta estilo={estilo} indice={i} />}
                  {art.imagen ? (
                    <img
                      src={art.imagen}
                      alt={art.nombre}
                      loading="lazy"
                      className={
                        art.recorte
                          ? 'relative z-10 size-full object-contain p-2 drop-shadow-[0_12px_22px_rgba(0,0,0,0.65)] transition-transform duration-300 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105 sm:p-3'
                          : 'size-full object-cover transition-transform duration-300 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105'
                      }
                    />
                  ) : (
                    <div className="grid size-full place-items-center bg-gradient-to-br from-rojo via-oro-oscuro to-verde">
                      <span className="titulo-festivo text-5xl">{iniciales(art.nombre) || '♪'}</span>
                    </div>
                  )}
                  {art.recorte ? (
                    <>
                      <h3 className="sr-only">{art.nombre}</h3>
                      {etiqueta && (
                        <p className="absolute top-2.5 left-2.5 z-20 rounded-full border border-white/30 bg-black/55 px-2 py-0.5 text-[9px] font-bold tracking-widest text-oro uppercase backdrop-blur-sm sm:top-3 sm:left-3 sm:px-2.5 sm:text-[10px]">
                          {etiqueta}
                        </p>
                      )}
                    </>
                  ) : (
                    <div className="absolute inset-0 z-10 flex flex-col justify-end bg-gradient-to-t from-black/92 via-black/35 to-transparent p-3 text-center sm:p-4">
                      {etiqueta && (
                        <p className="mx-auto rounded-full border border-oro/40 bg-fondo/80 px-2.5 py-0.5 text-[9px] font-bold tracking-widest text-oro uppercase sm:px-3 sm:text-[10px]">
                          {etiqueta}
                        </p>
                      )}
                      <h3 className="titulo-oro mt-1.5 text-[13.5px] leading-snug sm:mt-2 sm:text-xl">{art.nombre}</h3>
                    </div>
                  )}
                  {conVideo && (
                    <button
                      type="button"
                      onClick={() => setAbierto(art)}
                      aria-label={`${textos.artistas.verVideo}: ${art.nombre}`}
                      className={
                        art.recorte
                          ? 'absolute inset-0 z-30 flex cursor-pointer items-start justify-end p-2.5 sm:p-3'
                          : 'absolute inset-0 z-30 flex cursor-pointer items-center justify-center'
                      }
                    >
                      <span className={art.recorte ? 'boton-play !size-9 !text-xs sm:!size-11 sm:!text-sm' : 'boton-play'}>
                        ▶
                      </span>
                    </button>
                  )}
                </article>
              </Tarjeta3D>
            </div>
          )
        })}
      </div>
      {abierto && <ModalVideo artista={abierto} cerrar={cerrar} />}
    </Seccion>
  )
}
