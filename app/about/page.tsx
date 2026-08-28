import type { Metadata } from "next"
import Link from "next/link"

import { GithubGraph } from "@/components/unlumen-ui/github-graph"
import { Button } from "@/components/ui/button"
import { SocialLinks } from "@/components/social-links"
import { site, works } from "@/lib/site"

export const metadata: Metadata = {
  title: "About",
  description:
    "I’m @Viperisuseful, a student and independent developer. The Viper Foundation is the home for that work.",
}

export default function AboutPage() {
  return (
    <div className="mx-auto flex max-w-[1440px] flex-col gap-16 px-6 py-16 sm:px-8 md:py-24">
      <header className="flex max-w-2xl flex-col gap-5">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          About
        </h1>
        <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          <p>
            I’m{" "}
            <a
              href={site.founder.href}
              target="_blank"
              rel="noreferrer"
              className="text-foreground underline-offset-4 hover:underline"
            >
              @{site.founder.handle}
            </a>
            , a student and independent developer building software I want to
            use myself.
          </p>
          <p>
            <span className="text-foreground">The Viper Foundation</span> is
            the home for that work. It brings projects like{" "}
            <Link
              href="/works/vipercapture"
              className="text-foreground underline-offset-4 hover:underline"
            >
              ViperCapture
            </Link>
            , open-source tools, experiments, and whatever I build next under
            one name.
          </p>
        </div>
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold tracking-tight">Activity</h2>
        <GithubGraph
          account="Viperisuseful"
          months={12}
          variant="github"
          animation="none"
          ambientEffect="none"
          showLegend
          className="w-full min-w-0"
        />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold tracking-tight">Works</h2>
        <ul className="flex flex-col gap-3">
          {works.map((work) => (
            <li key={work.slug}>
              <Button
                variant="link"
                nativeButton={false}
                render={<Link href={work.href} />}
                className="h-auto px-0 text-base"
              >
                {work.name}
              </Button>
              <p className="text-sm text-muted-foreground">{work.tagline}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold tracking-tight">Socials</h2>
        <SocialLinks />
      </section>
    </div>
  )
}
