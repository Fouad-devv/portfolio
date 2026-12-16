import { MotionValue, motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { useEffect } from 'react'

interface BlobConfig {
  color: string
  size: number
  top: string
  left: string
  duration: number
  delay: number
}

const BLOBS: BlobConfig[] = [
  { color: 'var(--accent)', size: 700, top: '-10%', left: '-5%', duration: 28, delay: 0 },
  { color: 'var(--accent-2)', size: 600, top: '20%', left: '60%', duration: 35, delay: -8 },
  { color: 'var(--accent)', size: 500, top: '55%', left: '10%', duration: 42, delay: -15 },
  { color: 'var(--accent-2)', size: 450, top: '70%', left: '75%', duration: 25, delay: -5 },
]

interface BlobProps {
  config: BlobConfig
  mx: MotionValue<number>
  my: MotionValue<number>
  index: number
}

function AuroraBlob({ config, mx, my, index }: BlobProps) {
  const strength = 20 + index * 8
  const blobX = useTransform(mx, (v) => v * strength)
  const blobY = useTransform(my, (v) => v * strength)

  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        width: config.size,
        height: config.size,
        top: config.top,
        left: config.left,
        background: config.color,
        filter: 'blur(120px)',
        opacity: 0.18,
        x: blobX,
        y: blobY,
      }}
      animate={{
        x: [0, 60, -40, 30, 0],
        y: [0, -50, 70, -20, 0],
        scale: [1, 1.1, 0.95, 1.05, 1],
      }}
      transition={{
        duration: config.duration,
        delay: config.delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  )
}

export default function Aurora() {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const mx = useSpring(rawX, { stiffness: 30, damping: 20 })
  const my = useSpring(rawY, { stiffness: 30, damping: 20 })

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const cx = window.innerWidth / 2
      const cy = window.innerHeight / 2
      rawX.set((e.clientX - cx) / cx)
      rawY.set((e.clientY - cy) / cy)
    }
    window.addEventListener('mousemove', handler, { passive: true })
    return () => window.removeEventListener('mousemove', handler)
  }, [rawX, rawY])

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {BLOBS.map((config, i) => (
        <AuroraBlob key={i} config={config} mx={mx} my={my} index={i} />
      ))}
    </div>
  )
}
