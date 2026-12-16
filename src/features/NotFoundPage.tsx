import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="font-display text-6xl font-bold text-text">404</h1>
      <p className="text-muted">Page introuvable.</p>
      <Link to="/" className="text-accent underline">
        Retour à l&apos;accueil
      </Link>
    </main>
  )
}
