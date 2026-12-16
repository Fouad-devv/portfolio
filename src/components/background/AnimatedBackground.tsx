import Aurora from './Aurora'
import ParticleCanvas from './ParticleCanvas'

export default function AnimatedBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Dot grid with radial fade */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle, var(--muted) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          opacity: 0.08,
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)',
        }}
      />

      {/* Aurora blobs */}
      <Aurora />

      {/* Particle network */}
      <ParticleCanvas />
    </div>
  )
}
