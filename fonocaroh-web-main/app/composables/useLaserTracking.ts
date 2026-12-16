// Mide hasta dónde llega la lectura en las landings «Láser con criterio»: secciones alcanzadas y profundidad de scroll.
// Son eventos de Clarity: indican lectura, no inscripciones ni ventas. Cada evento se envía una sola vez por visita.
// «Sección alcanzada» = su borde superior llegó a la mitad superior de la pantalla (cuenta también si se llegó deslizando rápido).
export function useLaserTracking(version: 'actual' | 'prueba') {
  if (!import.meta.client) return

  const sent = new Set<string>()
  const send = (name: string) => {
    if (sent.has(name)) return
    sent.add(name)
    const c = (window as any).clarity
    if (typeof c === 'function') c('event', `laser_${version}_${name}`)
  }

  const slug = (t: string) =>
    t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 28)

  onMounted(() => {
    const c = (window as any).clarity
    if (typeof c === 'function') c('set', 'laser_landing', version)

    const root = document.querySelector('.lc') as HTMLElement | null
    if (!root) return
    const blocks = Array.from(root.querySelectorAll<HTMLElement>(':scope > header, :scope > section, :scope > div.border-b'))
      .map((el, i) => {
        const k = el.tagName === 'HEADER' ? 'portada' : (el.querySelector('.kicker')?.textContent || el.id || '')
        return { el, name: `seccion_${String(i + 1).padStart(2, '0')}_${slug(k) || 'bloque'}` }
      })

    let ticking = false
    const check = () => {
      ticking = false
      const vh = window.innerHeight
      blocks.forEach((b) => { if (b.el.getBoundingClientRect().top < vh * 0.5) send(b.name) })
      const r = root.getBoundingClientRect()
      const total = r.height - vh
      if (total <= 0) return
      const pct = Math.min(100, Math.max(0, (-r.top / total) * 100))
      ;[25, 50, 75, 100].forEach((m) => { if (pct >= m - 2) send('scroll_' + m) })
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(check) } }
    window.addEventListener('scroll', onScroll, { passive: true })
    check()
    onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
  })
}
