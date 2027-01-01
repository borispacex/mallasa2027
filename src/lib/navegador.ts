/**
 * Detección del entorno del navegador (lectores QR, WebViews de WhatsApp/FB/IG/TikTok
 * y dispositivos con recursos limitados) para adaptar efectos GPU y ofrecer apertura en Chrome.
 */

export interface EntornoNavegador {
  esWebView: boolean
  nombreApp: string | null
  esAndroid: boolean
  esIOS: boolean
  modoLigero: boolean
}

let cacheEntorno: EntornoNavegador | null = null

export function obtenerEntornoNavegador(): EntornoNavegador {
  if (cacheEntorno) return cacheEntorno
  if (typeof navigator === 'undefined') {
    return { esWebView: false, nombreApp: null, esAndroid: false, esIOS: false, modoLigero: false }
  }

  const ua = navigator.userAgent || ''
  const esAndroid = /Android/i.test(ua)
  const esIOS = /iPhone|iPad|iPod/i.test(ua)

  let nombreApp: string | null = null
  if (/WhatsApp/i.test(ua)) nombreApp = 'WhatsApp'
  else if (/Instagram/i.test(ua)) nombreApp = 'Instagram'
  else if (/FBAN|FBAV|FB_IAB|Messenger/i.test(ua)) nombreApp = 'Facebook'
  else if (/TikTok|musical_ly|BytedanceWebview|ByteLocale/i.test(ua)) nombreApp = 'TikTok'
  else if (/Telegram/i.test(ua)) nombreApp = 'Telegram'
  else if (/Line\//i.test(ua)) nombreApp = 'LINE'
  else if (/MicroMessenger/i.test(ua)) nombreApp = 'WeChat'
  else if (/Snapchat/i.test(ua)) nombreApp = 'Snapchat'
  else if (/GSA\//i.test(ua)) nombreApp = 'Google App'
  else if (/; wv\)|\bWebView\b|MiuiBrowser|SamsungBrowser\/[1-9]\.|QR|Scanner/i.test(ua)) nombreApp = 'este visor'

  // iOS WKWebView embebido (lectores QR, apps): es iOS con AppleWebKit pero sin Safari/ ni CriOS/FxiOS/EdgiOS
  const esIOSWebView =
    esIOS && /AppleWebKit/i.test(ua) && !/Safari\//i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua)
  // Android System WebView explícito (usado por la mayoría de lectores QR y apps)
  const esAndroidWebView = esAndroid && (/; wv\)/i.test(ua) || /Version\/\d+\.\d+.*Chrome\//i.test(ua))

  const esWebView = Boolean(nombreApp || esIOSWebView || esAndroidWebView)
  if (esWebView && !nombreApp) nombreApp = 'este visor'

  const navExt = navigator as Navigator & {
    deviceMemory?: number
    connection?: { saveData?: boolean; effectiveType?: string }
  }
  const ahorroDatos = Boolean(navExt.connection?.saveData)
  const redLenta = navExt.connection?.effectiveType === '2g' || navExt.connection?.effectiveType === 'slow-2g'
  const memoriaBaja = typeof navExt.deviceMemory === 'number' && navExt.deviceMemory <= 3
  const cpuBaja = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4

  // Activa modo ligero automáticamente en cualquier WebView/lector QR o celular de gama de entrada / ahorro de datos
  const modoLigero = esWebView || ahorroDatos || redLenta || memoriaBaja || (esAndroid && cpuBaja)

  cacheEntorno = { esWebView, nombreApp, esAndroid, esIOS, modoLigero }
  return cacheEntorno
}

/** Marca en <html> el perfil de rendimiento para que CSS reduzca blurs/blend-modes en WebViews. */
export function aplicarPerfilNavegador(): EntornoNavegador {
  const entorno = obtenerEntornoNavegador()
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.modoLigero = entorno.modoLigero ? 'true' : 'false'
    if (entorno.esWebView) document.documentElement.dataset.webview = 'true'
  }
  return entorno
}

/**
 * Genera un enlace intent:// en Android para abrir la URL actual directamente en Google Chrome
 * (con fallback automático a la URL normal si Chrome no está instalado).
 */
export function enlaceAbrirEnChrome(): string | null {
  if (typeof window === 'undefined') return null
  const { esAndroid } = obtenerEntornoNavegador()
  if (!esAndroid) return null
  try {
    const u = new URL(window.location.href)
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return null
    const esquema = u.protocol.replace(':', '')
    const destino = `${u.host}${u.pathname}${u.search}${u.hash}`
    const fallback = encodeURIComponent(u.href)
    return `intent://${destino}#Intent;scheme=${esquema};package=com.android.chrome;S.browser_fallback_url=${fallback};end`
  } catch {
    return null
  }
}

/** Copia el enlace actual al portapapeles con fallback compatible con WebViews antiguos. */
export async function copiarEnlaceActual(): Promise<boolean> {
  const url = typeof window !== 'undefined' ? window.location.href : ''
  if (!url) return false
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url)
      return true
    }
  } catch {
    /* fallback manual abajo */
  }
  try {
    const area = document.createElement('textarea')
    area.value = url
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  } catch {
    return false
  }
}
