import type { Metadata } from "next"

import { WorkCard } from "@/components/work-card"
import { site, works } from "@/lib/site"

export const metadata: Metadata = {
  title: "Works",
  description: site.description,
}

export default function WorksPage() {
  return (
    <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-6 py-12 sm:px-8 md:py-16">
      <header className="flex max-w-xl flex-col gap-3">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Works
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          ViperCapture and ViperAvatar. Source is on GitHub.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-2">
        {works.map((work) => (
          <WorkCard key={work.slug} work={work} />
        ))}
      </div>
    </div>
  )
}
