import { Hero } from "@/components/hero"
import { CallToAction } from "@/components/ui/cta-3"

export default function Page() {
  return (
    <>
      <Hero />

      <section className="px-6 py-24 sm:px-8 lg:py-32">
        <CallToAction />
      </section>
    </>
  )
}
