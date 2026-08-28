import type { Metadata } from "next"
import Link from "next/link"

import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr"

import { ScreenshotFrame } from "@/components/screenshot-frame"
import { Button } from "@/components/ui/button"
import { works } from "@/lib/site"

const work = works[0]

export const metadata: Metadata = {
  title: "ViperCapture",
  description: work.summary,
}

export default function ViperCapturePage() {
  return (
    <article className="flex flex-col gap-16 pb-20 md:gap-24 md:pb-28">
      <header className="relative mx-auto grid w-full max-w-[1440px] items-center gap-10 px-6 pt-10 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:min-h-[calc(100svh-3.5rem)] lg:pt-0">
        <div className="flex flex-col items-start gap-5">
          <p className="text-sm text-muted-foreground">Work</p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {work.name}
          </h1>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            {work.summary}
          </p>
          <div className="flex flex-wrap gap-2">
            {work.live ? (
              <Button
                nativeButton={false}
                render={<a href={work.live} target="_blank" rel="noreferrer" />}
              >
                Open the app
                <ArrowUpRightIcon data-icon="inline-end" />
              </Button>
            ) : null}
            <Button
              variant="outline"
              nativeButton={false}
              render={<a href={work.github} target="_blank" rel="noreferrer" />}
            >
              GitHub
            </Button>
            <Button
              variant="ghost"
              nativeButton={false}
              render={<Link href="/works" />}
            >
              All works
            </Button>
          </div>
        </div>
        <ScreenshotFrame
          src={work.image}
          darkSrc={work.imageDark}
          mobileSrc={work.imageMobile}
          mobileDarkSrc={work.imageMobileDark}
          alt={work.imageAlt}
          priority
          sizes="(min-width: 1024px) 55vw, 100vw"
        />
      </header>

      <section className="mx-auto grid w-full max-w-[1440px] gap-10 px-6 sm:px-8 md:grid-cols-3">
        <div className="flex flex-col gap-2">
          <h2 className="font-semibold tracking-tight">Outputs</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            PNG, JPEG, WebP, AVIF, PDF, HTML, Markdown, metadata, WebM, MP4, GIF.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="font-semibold tracking-tight">Browsers</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Chromium, Firefox, and WebKit. They start only when a job needs them.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="font-semibold tracking-tight">Controls</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Clicks, waits, proxies, consent cleanup, visual diffs, signed async jobs.
          </p>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-6 sm:px-8">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-semibold tracking-tight">
            Captured with ViperCapture
          </h2>
          <p className="text-sm text-muted-foreground">
            anthropic.com and helium.computer, 1440×900 at 2×, from a local instance.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <figure className="flex flex-col gap-2">
            <ScreenshotFrame
              src="/works/sample-anthropic.png"
              alt="Screenshot of anthropic.com taken with ViperCapture."
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <figcaption className="text-sm text-muted-foreground">
              anthropic.com
            </figcaption>
          </figure>
          <figure className="flex flex-col gap-2">
            <ScreenshotFrame
              src="/works/sample-helium.png"
              alt="Screenshot of helium.computer taken with ViperCapture."
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <figcaption className="text-sm text-muted-foreground">
              helium.computer
            </figcaption>
          </figure>
        </div>
      </section>
    </article>
  )
}
