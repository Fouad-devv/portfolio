import { useEffect, useRef } from "react"

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  alpha: number
}

function getAccentColor(): string {
  return getComputedStyle(document.documentElement).getPropertyValue("--accent").trim()
}

function countParticles(w: number, h: number) {
  const area = w * h
  const isMobile = w < 768
  const count = Math.round(area / (isMobile ? 25000 : 14000))
  return Math.max(isMobile ? 20 : 40, Math.min(isMobile ? 50 : 100, count))
}

function makeParticles(w: number, h: number): Particle[] {
  const n = countParticles(w, h)
  return Array.from({ length: n }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    alpha: 0.3 + Math.random() * 0.4,
  }))
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Captured non-null references for use in closures
    const cv: HTMLCanvasElement = canvas
    const cx: CanvasRenderingContext2D = ctx

    let rafId = 0
    let paused = false
    const mouse = { x: -9999, y: -9999 }

    const MAX_DIST = 140
    const MOUSE_RADIUS = 100
    const MOUSE_FORCE = 0.4

    let particles: Particle[] = []
    let accentColor = getAccentColor()

    function resize() {
      const dpr = Math.min(window.devicePixelRatio, 2)
      cv.width = window.innerWidth * dpr
      cv.height = window.innerHeight * dpr
      cv.style.width = `${window.innerWidth}px`
      cv.style.height = `${window.innerHeight}px`
      cx.scale(dpr, dpr)
      accentColor = getAccentColor()
      particles = makeParticles(window.innerWidth, window.innerHeight)
    }

    function draw() {
      if (!paused) {
        const W = window.innerWidth
        const H = window.innerHeight
        cx.clearRect(0, 0, W, H)

        for (const p of particles) {
          const dx = mouse.x - p.x
          const dy = mouse.y - p.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < MOUSE_RADIUS && dist > 0) {
            const force = ((MOUSE_RADIUS - dist) / MOUSE_RADIUS) * MOUSE_FORCE
            p.vx -= (dx / dist) * force
            p.vy -= (dy / dist) * force
          }

          p.x += p.vx
          p.y += p.vy
          p.vx *= 0.99
          p.vy *= 0.99

          const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
          if (speed > 1.5) {
            p.vx = (p.vx / speed) * 1.5
            p.vy = (p.vy / speed) * 1.5
          }

          if (p.x < 0) p.x = W
          if (p.x > W) p.x = 0
          if (p.y < 0) p.y = H
          if (p.y > H) p.y = 0

          cx.beginPath()
          cx.arc(p.x, p.y, 1.5, 0, Math.PI * 2)
          cx.fillStyle = accentColor
          cx.globalAlpha = p.alpha * 0.6
          cx.fill()
          cx.globalAlpha = 1
        }

        for (let i = 0; i < particles.length; i++) {
          const a = particles[i]
          if (!a) continue
          for (let j = i + 1; j < particles.length; j++) {
            const b = particles[j]
            if (!b) continue
            const dx = a.x - b.x
            const dy = a.y - b.y
            const dist = Math.sqrt(dx * dx + dy * dy)
            if (dist < MAX_DIST) {
              cx.beginPath()
              cx.moveTo(a.x, a.y)
              cx.lineTo(b.x, b.y)
              cx.strokeStyle = accentColor
              cx.globalAlpha = (1 - dist / MAX_DIST) * 0.15
              cx.lineWidth = 0.8
              cx.stroke()
              cx.globalAlpha = 1
            }
          }
        }
      }

      rafId = requestAnimationFrame(draw)
    }

    function onMouseMove(e: MouseEvent) {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }

    function onVisibility() {
      paused = document.hidden
    }

    let resizeTimer = 0
    function onResize() {
      clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(resize, 150)
    }

    resize()
    draw()
    window.addEventListener("mousemove", onMouseMove, { passive: true })
    window.addEventListener("resize", onResize, { passive: true })
    document.addEventListener("visibilitychange", onVisibility)

    return () => {
      cancelAnimationFrame(rafId)
      clearTimeout(resizeTimer)
      window.removeEventListener("mousemove", onMouseMove)
      window.removeEventListener("resize", onResize)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [])

  return (
    <canvas ref={canvasRef} className="pointer-events-none absolute inset-0" aria-hidden="true" />
  )
}
