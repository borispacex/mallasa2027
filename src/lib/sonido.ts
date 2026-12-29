let ctx: AudioContext | null = null

/**
 * Sintetiza un sonido breve y natural de hoja de papel pasando (~220 ms) con Web Audio API.
 * No requiere archivos externos y responde al instante al tocar o deslizar.
 */
export function sonidoPasarPagina() {
  if (typeof window === 'undefined') return
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return
    if (!ctx) ctx = new AudioCtx()
    if (ctx.state === 'suspended') ctx.resume().catch(() => {})

    const ahora = ctx.currentTime
    const duracion = 0.24
    const muestras = Math.floor(ctx.sampleRate * duracion)
    const buffer = ctx.createBuffer(1, muestras, ctx.sampleRate)
    const data = buffer.getChannelData(0)

    // Ruido filtrado con leve textura de fibra de papel
    let ultimo = 0
    for (let i = 0; i < muestras; i++) {
      const blanco = Math.random() * 2 - 1
      ultimo = (ultimo + 0.14 * blanco) / 1.14
      data[i] = ultimo * 2.2 + blanco * 0.25
    }

    const fuente = ctx.createBufferSource()
    fuente.buffer = buffer

    // Barrido de frecuencia que imita el roce del papel al doblarse y asentarse
    const filtro = ctx.createBiquadFilter()
    filtro.type = 'bandpass'
    filtro.Q.setValueAtTime(1.1, ahora)
    filtro.frequency.setValueAtTime(850, ahora)
    filtro.frequency.exponentialRampToValueAtTime(2400, ahora + 0.09)
    filtro.frequency.exponentialRampToValueAtTime(700, ahora + duracion)

    const ganancia = ctx.createGain()
    ganancia.gain.setValueAtTime(0.001, ahora)
    ganancia.gain.linearRampToValueAtTime(0.26, ahora + 0.045)
    ganancia.gain.exponentialRampToValueAtTime(0.001, ahora + duracion)

    fuente.connect(filtro)
    filtro.connect(ganancia)
    ganancia.connect(ctx.destination)

    fuente.start(ahora)
    fuente.stop(ahora + duracion)
  } catch {
    /* si el navegador bloquea Web Audio, la animación sigue normal en silencio */
  }
}
