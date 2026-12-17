import { motion } from "motion/react"
import { Briefcase, GraduationCap, Users, MapPin } from "lucide-react"
import { experiences } from "@/data/experience"
import { education } from "@/data/education"
import { skillGroups, languages } from "@/data/skills"
import { useLang } from "@/hooks/useLang"
import type { Experience } from "@/data/types"

type Lang = "fr" | "en"
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const TYPE_STYLES: Record<
  Experience["type"],
  { icon: React.ReactNode; color: string; border: string }
> = {
  work: {
    icon: <Briefcase size={12} />,
    color: "text-accent bg-accent/10",
    border: "border-accent/30",
  },
  education: {
    icon: <GraduationCap size={12} />,
    color: "text-accent-2 bg-accent-2/10",
    border: "border-accent-2/30",
  },
  association: {
    icon: <Users size={12} />,
    color: "text-accent-3 bg-accent-3/10",
    border: "border-accent-3/30",
  },
}

function TimelineItem({ entry, index, lang }: { entry: Experience; index: number; lang: Lang }) {
  const style = TYPE_STYLES[entry.type]

  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: EASE }}
      className="relative pl-8 pb-10 last:pb-0"
    >
      {/* Timeline dot */}
      <div
        className={`absolute left-0 top-1 w-3 h-3 rounded-full border-2 bg-bg ${style.border}`}
      />
      {/* Vertical line */}
      <div className="absolute left-[5px] top-4 bottom-0 w-px bg-border last:hidden" />

      {/* Card */}
      <div className="rounded-2xl border border-border bg-surface p-5 hover:border-accent/20 transition-colors duration-300">
        {/* Top row */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {entry.badge && (
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${style.color} ${style.border}`}
            >
              {style.icon}
              {entry.badge[lang]}
            </span>
          )}
          <span className="text-xs text-muted">{entry.period[lang]}</span>
        </div>

        {/* Title */}
        <h3 className="font-display font-bold text-text leading-snug mb-1">
          {entry.title[lang]}
        </h3>

        {/* Org + location */}
        <p className="text-sm text-muted font-medium">{entry.org[lang]}</p>
        <p className="flex items-center gap-1 text-xs text-muted/70 mt-0.5 mb-4">
          <MapPin size={11} strokeWidth={1.5} />
          {entry.location[lang]}
        </p>

        {/* Description */}
        <ul className="flex flex-col gap-1.5">
          {entry.description[lang].map((point, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-muted leading-relaxed">
              <span className="mt-2 w-1 h-1 rounded-full bg-muted/50 shrink-0" />
              {point}
            </li>
          ))}
        </ul>

        {/* Stack */}
        {entry.stack && entry.stack.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-border">
            {entry.stack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 text-xs rounded-md bg-elevated border border-border text-muted font-mono"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}

function TimelineSection({
  title,
  items,
  lang,
}: {
  title: string
  items: Experience[]
  lang: Lang
}) {
  return (
    <section>
      <h2 className="text-xl font-display font-bold text-text mb-8">{title}</h2>
      <div className="relative">
        {items.map((entry, i) => (
          <TimelineItem key={entry.id} entry={entry} index={i} lang={lang} />
        ))}
      </div>
    </section>
  )
}

export default function ParcoursPage() {
  const lang = useLang()

  return (
    <main className="min-h-screen pt-10 md:pt-12 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-display font-black text-text mb-3">
            {lang === "fr" ? "Mon parcours" : "My journey"}
          </h1>
          <p className="text-muted text-lg max-w-xl">
            {lang === "fr"
              ? "Expériences professionnelles, formation académique et compétences techniques."
              : "Professional experience, academic background and technical skills."}
          </p>
        </motion.div>

        <div className="flex flex-col gap-16">
          {/* Experience */}
          <TimelineSection
            title={lang === "fr" ? "Expérience" : "Experience"}
            items={experiences}
            lang={lang}
          />

          {/* Education */}
          <TimelineSection
            title={lang === "fr" ? "Formation" : "Education"}
            items={education}
            lang={lang}
          />

          {/* Skills */}
          <section>
            <h2 className="text-xl font-display font-bold text-text mb-8">
              {lang === "fr" ? "Compétences" : "Skills"}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map((group, i) => (
                <motion.div
                  key={group.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
                  className="rounded-2xl border border-border bg-surface p-5"
                >
                  <h3 className="text-sm font-medium text-text mb-3">{group.label[lang]}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="px-2.5 py-1 text-xs rounded-lg bg-elevated border border-border text-muted"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Languages */}
          <section>
            <h2 className="text-xl font-display font-bold text-text mb-6">
              {lang === "fr" ? "Langues" : "Languages"}
            </h2>
            <div className="flex flex-wrap gap-4">
              {languages.map((l) => (
                <motion.div
                  key={l.name.fr}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="flex items-center gap-3 px-5 py-3 rounded-xl border border-border bg-surface"
                >
                  <span className="font-medium text-text">{l.name[lang]}</span>
                  <span className="text-sm text-muted">{l.level[lang]}</span>
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
