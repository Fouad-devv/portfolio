import { motion } from "motion/react"
import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { useLang } from "@/hooks/useLang"

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export default function NotFoundPage() {
  const lang = useLang()

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        {/* Giant 404 */}
        <div className="font-display text-[8rem] sm:text-[12rem] font-black leading-none bg-gradient-to-br from-accent/30 via-accent/10 to-accent-2/20 bg-clip-text text-transparent select-none">
          404
        </div>

        <h1 className="text-2xl sm:text-3xl font-display font-bold text-text mb-3 -mt-4">
          {lang === "fr" ? "Page introuvable" : "Page not found"}
        </h1>
        <p className="text-muted text-base max-w-sm mx-auto mb-8">
          {lang === "fr"
            ? "Cette page n'existe pas ou a été déplacée."
            : "This page doesn't exist or has been moved."}
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-white font-medium text-sm transition-all duration-200 hover:bg-accent/90 hover:scale-[1.02] active:scale-[0.98]"
        >
          <ArrowLeft size={15} />
          {lang === "fr" ? "Retour à l'accueil" : "Back to home"}
        </Link>
      </motion.div>
    </main>
  )
}
