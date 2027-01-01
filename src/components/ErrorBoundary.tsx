import { Component, type ErrorInfo, type ReactNode } from 'react'
import { copiarEnlaceActual, enlaceAbrirEnChrome } from '../lib/navegador'

interface Props {
  children: ReactNode
}

interface State {
  conError: boolean
  copiado: boolean
}

/**
 * Red de seguridad de último recurso: si algún componente lanza un error inesperado
 * en un WebView antiguo o lector QR, evita la pantalla en blanco y ofrece opciones claras.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { conError: false, copiado: false }

  static getDerivedStateFromError(): State {
    return { conError: true, copiado: false }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error('ErrorBoundary capturó un error:', error, info)
    }
  }

  render() {
    if (!this.state.conError) return this.props.children

    const urlChrome = enlaceAbrirEnChrome()

    return (
      <div
        style={{ backgroundColor: '#064420', color: '#ffffff', minHeight: '100vh' }}
        className="flex min-h-screen flex-col items-center justify-center bg-[#064420] px-6 py-10 text-center text-white"
      >
        <div className="w-full max-w-md rounded-3xl border border-[#ffd43b]/40 bg-[#042b14]/95 p-6 shadow-2xl">
          <p className="text-[11px] font-bold tracking-[0.26em] text-[#ffd43b] uppercase">
            ✦ Invitación 2027 · Mallasa ✦
          </p>
          <h1 className="mt-3 font-serif text-2xl font-bold text-white">
            Virgen de Candelaria 2027
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-white/85">
            Este navegador integrado tuvo un inconveniente al mostrar la invitación completa. Puedes recargar o abrirla en Chrome / Safari.
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            {urlChrome && (
              <a
                href={urlChrome}
                className="boton-oro min-h-11 w-full text-sm"
              >
                Abrir en Chrome
              </a>
            )}
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="boton-borde min-h-11 w-full cursor-pointer text-sm text-white"
            >
              Recargar invitación
            </button>
            <button
              type="button"
              onClick={async () => {
                const ok = await copiarEnlaceActual()
                if (ok) this.setState({ copiado: true })
              }}
              className="min-h-11 w-full cursor-pointer rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white/85"
            >
              {this.state.copiado ? '¡Enlace copiado! Pégalo en Chrome o Safari' : 'Copiar enlace'}
            </button>
          </div>
        </div>
      </div>
    )
  }
}
