import { useEffect, useRef } from "react"

const BLOBS = [
  { color: "var(--accent)", size: 700, top: "-10%", left: "-5%", duration: 28 },
  { color: "var(--accent-2)", size: 600, top: "20%", left: "60%", duration: 35 },
  { color: "var(--accent)", size: 500, top: "55%", left: "10%", duration: 42 },
  { color: "var(--accent-2)", size: 450, top: "70%", left: "75%", duration: 25 },
]

export default function Aurora() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let rafId = 0
    let mx = 0
    let my = 0
    let tx = 0
    let ty = 0

    const onMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2
      const cy = window.innerHeight / 2
      tx = ((e.clientX - cx) / cx) * 25
      ty = ((e.clientY - cy) / cy) * 25
    }

    const tick = () => {
      mx += (tx - mx) * 0.04
      my += (ty - my) * 0.04
      el.style.transform = `translate(${mx}px, ${my}px)`
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener("mousemove", onMove, { passive: true })
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("mousemove", onMove)
    }
  }, [])

  return (
    <div ref={ref} className="absolute inset-0 will-change-transform" aria-hidden="true">
      {BLOBS.map((b, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: b.size,
            height: b.size,
            top: b.top,
            left: b.left,
            background: `radial-gradient(circle at center, ${b.color} 0%, transparent 70%)`,
            opacity: 0.22,
            animation: `aurora-float-${i} ${b.duration}s ease-in-out infinite alternate`,
          }}
        />
      ))}
    </div>
  )
}
