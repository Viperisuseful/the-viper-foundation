import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr"

import { ScreenshotFrame } from "@/components/screenshot-frame"
import { Button } from "@/components/ui/button"
import { avatars, works } from "@/lib/site"

const work = works[1]

export const metadata: Metadata = {
  title: "ViperAvatar",
  description: work.summary,
}

export default function ViperAvatarPage() {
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
                Open the studio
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
          <h2 className="font-semibold tracking-tight">Seeds</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Integers from 0 to 999999999. Head, hair, and ink use separate random streams so one change does not reshuffle the rest.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="font-semibold tracking-tight">Landmarks</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Eyes, brows, nose, mouth, and accessories share one skeleton.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="font-semibold tracking-tight">API</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            The site, PNG download, and /api/v1/avatar call the same renderer.
          </p>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-6 sm:px-8">
        <h2 className="text-2xl font-semibold tracking-tight">Sample seeds</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {avatars.map((avatar) => (
            <figure key={avatar.seed} className="flex flex-col gap-2">
              <div className="relative aspect-square overflow-hidden rounded-xl bg-muted ring-1 ring-foreground/10">
                <Image
                  src={avatar.src}
                  alt={`ViperAvatar portrait for seed ${avatar.seed}`}
                  fill
                  sizes="200px"
                  className="object-contain p-3"
                />
              </div>
              <figcaption className="text-sm text-muted-foreground">
                {avatar.seed}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </article>
  )
}
