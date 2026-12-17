import { skillGroups } from "@/data/skills"

const allSkills = skillGroups.flatMap((g) => g.skills.map((s) => s.name))

const ROW_1 = allSkills.slice(0, Math.ceil(allSkills.length / 2))
const ROW_2 = allSkills.slice(Math.ceil(allSkills.length / 2))

function SkillTag({ name }: { name: string }) {
  return (
    <span className="inline-flex shrink-0 items-center px-3.5 py-1.5 rounded-full border border-border bg-elevated text-sm text-muted whitespace-nowrap mx-2">
      {name}
    </span>
  )
}

type RowProps = { items: string[]; reverse?: boolean }

function MarqueeRow({ items, reverse = false }: RowProps) {
  const doubled = [...items, ...items]
  return (
    <div className="relative overflow-hidden py-1.5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div
        className="flex"
        style={{
          animation: `${reverse ? "marquee-right" : "marquee-left"} ${items.length * 2}s linear infinite`,
        }}
      >
        {doubled.map((name, i) => (
          <SkillTag key={`${name}-${i}`} name={name} />
        ))}
      </div>
    </div>
  )
}

export function TechMarquee() {
  return (
    <section className="py-10 md:py-16 overflow-hidden" aria-label="Technologies maîtrisées">
      <div className="flex flex-col gap-3">
        <MarqueeRow items={ROW_1} />
        <MarqueeRow items={ROW_2} reverse />
      </div>
    </section>
  )
}
