import { Hero } from "./Hero"
import { FeaturedProjects } from "./FeaturedProjects"
import { TechMarquee } from "./TechMarquee"
import { CallToAction } from "./CallToAction"

export default function HomePage() {
  return (
    <main>
      <Hero />
      <FeaturedProjects />
      <TechMarquee />
      <CallToAction />
    </main>
  )
}
