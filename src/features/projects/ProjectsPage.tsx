import { AnimatePresence, motion } from "motion/react"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { ArrowRight, ExternalLink, Lock, Star } from "lucide-react"
import { projects, otherRepos } from "@/data/projects"
import type { Category } from "@/data/types"
import { useLang } from "@/hooks/useLang"
import { ProjectCover } from "./ProjectCover"

type Lang = "fr" | "en"

const CAT_LABELS: Record<Category, Record<Lang, string>> = {
  fullstack: { fr: "Full-Stack", en: "Full-Stack" },
  ai: { fr: "IA", en: "AI" },
  iot: { fr: "IoT", en: "IoT" },
  optimization: { fr: "Optimisation", en: "Optimization" },
  data: { fr: "Data", en: "Data" },
  web: { fr: "Web", en: "Web" },
}

function catLabel(cat: Category, lang: Lang): string {
  return CAT_LABELS[cat]?.[lang] ?? cat
}

const ALL_CATEGORIES: Category[] = Array.from(
  new Set(projects.flatMap((p) => p.categories)),
).sort()

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export default function ProjectsPage() {
  const lang = useLang()
  const navigate = useNavigate()
  const [filter, setFilter] = useState<Category | null>(null)

  const visible = filter ? projects.filter((p) => p.categories.includes(filter)) : projects

  return (
    <main className="min-h-screen pt-10 md:pt-12 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-display font-black text-text mb-3">
            {lang === "fr" ? "Mes projets" : "My projects"}
          </h1>
          <p className="text-muted text-lg max-w-xl">
            {lang === "fr"
              ? "Applications full-stack, intégration IA, IoT industriel et bien plus."
              : "Full-stack applications, AI integration, industrial IoT and more."}
          </p>
        </motion.div>

        {/* Filter chips — scrollable on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
          className="relative mb-10"
        >
          <div className="flex gap-2 overflow-x-auto snap-x snap-mandatory pb-2 md:flex-wrap md:overflow-x-visible md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(to_right,black_90%,transparent)] md:[mask-image:none]">

            <button
              onClick={() => setFilter(null)}
              className={`snap-start shrink-0 px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                filter === null
                  ? "bg-accent text-white border-accent"
                  : "border-border text-muted hover:border-accent/40 hover:text-text"
              }`}
            >
              {lang === "fr" ? "Tous" : "All"} ({projects.length})
            </button>
            {ALL_CATEGORIES.map((cat) => {
              const count = projects.filter((p) => p.categories.includes(cat)).length
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat === filter ? null : cat)}
                  className={`snap-start shrink-0 px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                    filter === cat
                      ? "bg-accent text-white border-accent"
                      : "border-border text-muted hover:border-accent/40 hover:text-text"
                  }`}
                >
                  {catLabel(cat, lang)} ({count})
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Projects grid */}
        <motion.div
          layout
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, delay: Math.min(i * 0.04, 0.3), ease: EASE }}
                whileHover={{ y: -4 }}
                onClick={() => { void navigate(`/projets/${project.slug}`) }}
                className="group rounded-2xl border border-border bg-surface overflow-hidden flex flex-col cursor-pointer"
              >
                {/* Cover */}
                <ProjectCover cover={project.cover} height="h-44">
                  {/* Top badges */}
                  <div className="absolute top-3 right-3 flex gap-1.5">
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-full bg-black/40 text-amber-300 backdrop-blur-sm border border-amber-400/20">
                        <Star size={9} fill="currentColor" />
                        {lang === "fr" ? "Mis en avant" : "Featured"}
                      </span>
                    )}
                    {project.visibility === "private" && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-full bg-black/40 text-white/60 backdrop-blur-sm border border-white/10">
                        <Lock size={9} />
                        {lang === "fr" ? "Privé" : "Private"}
                      </span>
                    )}
                  </div>
                  {/* Category chips */}
                  <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                    {project.categories.map((cat) => (
                      <span
                        key={cat}
                        className="px-2 py-0.5 text-xs rounded-full bg-black/40 text-white backdrop-blur-sm border border-white/10"
                      >
                        {catLabel(cat, lang)}
                      </span>
                    ))}
                  </div>
                  {project.year && (
                    <span className="absolute bottom-3 right-3 text-xs text-white/50">
                      {project.year}
                    </span>
                  )}
                </ProjectCover>

                {/* Body */}
                <div className="flex flex-col gap-3 p-5 flex-1">
                  <div>
                    <h2 className="font-display font-bold text-text leading-snug line-clamp-2 group-hover:text-accent transition-colors duration-200">
                      {project.title[lang]}
                    </h2>
                    <p className="text-xs text-muted mt-1">{project.context[lang]}</p>
                  </div>
                  <p className="text-sm text-muted leading-relaxed line-clamp-3">
                    {project.summary[lang]}
                  </p>

                  {/* Stack */}
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
                    {project.stack.slice(0, 4).map((tech, idx) => (
                      <span
                        key={tech}
                        className={`px-2 py-0.5 text-xs rounded-md bg-elevated border border-border text-muted${idx === 3 ? " hidden sm:inline-flex" : ""}`}
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="px-2 py-0.5 text-xs rounded-md bg-elevated border border-border text-muted">
                        +{project.stack.length - 4}
                      </span>
                    )}
                    {project.stack.length === 4 && (
                      <span className="inline-flex sm:hidden px-2 py-0.5 text-xs rounded-md bg-elevated border border-border text-muted">
                        +1
                      </span>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-2 mt-auto">
                    <Link
                      to={`/projets/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm text-accent font-medium hover:gap-2.5 transition-all duration-200"
                    >
                      {lang === "fr" ? "Cas d'usage" : "Case study"}
                      <ArrowRight size={14} />
                    </Link>
                    {project.links.repo && (
                      <a
                        href={project.links.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-muted hover:text-text transition-colors"
                        aria-label="Dépôt GitHub"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Other repos */}
        {otherRepos.length > 0 && (
          <div className="mt-20">
            <h2 className="text-xl font-display font-bold text-text mb-6">
              {lang === "fr" ? "Autres dépôts" : "Other repositories"}
            </h2>
            <div className="flex flex-col gap-3">
              {otherRepos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-4 rounded-xl border border-border bg-surface hover:border-accent/30 hover:bg-elevated transition-all duration-200"
                >
                  <div>
                    <span className="font-mono text-sm font-medium text-text group-hover:text-accent transition-colors">
                      {repo.name}
                    </span>
                    <p className="text-xs text-muted mt-0.5">{repo.description[lang]}</p>
                  </div>
                  <ExternalLink
                    size={14}
                    className="text-muted group-hover:text-accent transition-colors shrink-0"
                  />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
