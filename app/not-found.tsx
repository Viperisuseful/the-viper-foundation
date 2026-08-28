import Link from "next/link"

import { DotGridSpotlight } from "@/components/dot-grid-spotlight"
import { SiteMark } from "@/components/site-mark"
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <section className="relative flex min-h-[calc(100svh-3.5rem)] flex-col">
      <div className="absolute inset-0 overflow-hidden">
        <DotGridSpotlight
          className="size-full"
          spacing={22}
          baseRadius={1}
          activeRadius={2.2}
          interactionRadius={140}
          dotColor="rgb(128 128 128 / 0.18)"
          activeDotColor="rgb(128 128 128 / 0.55)"
        />
      </div>

      <div className="relative mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-6 py-24 text-center sm:py-32">
        <SiteMark className="size-14 sm:size-16" />
        <h1 className="mt-5 text-4xl leading-[1.08] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
          This path{" "}
          <br />
          doesn’t exist.
        </h1>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <Button nativeButton={false} render={<Link href="/" />}>
            <AnimatedShinyText className="mx-0 max-w-none text-primary-foreground/80 dark:text-primary-foreground/80 via-primary-foreground dark:via-primary-foreground">
              Home
            </AnimatedShinyText>
          </Button>
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="/works" />}
          >
            See the work
          </Button>
        </div>
      </div>
    </section>
  )
}
