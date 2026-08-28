"use client"

import Link from "next/link"
import { motion } from "motion/react"

import { ArrowUpRightIcon } from "@phosphor-icons/react"

import { DotGridSpotlight } from "@/components/dot-grid-spotlight"
import { ScreenshotFrame } from "@/components/screenshot-frame"
import { SiteMark } from "@/components/site-mark"
import { TextFlip } from "@/components/text-flip"
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text"
import { BorderBeam } from "@/components/ui/border-beam"
import { Button } from "@/components/ui/button"
import { works } from "@/lib/site"

const flipWords = ["infrastructure", "systems", "software"] as const

export function Hero() {
  const capture = works[0]

  return (
    <section className="relative">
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

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 pt-24 pb-12 text-center sm:pt-32 sm:pb-16">
        <SiteMark className="size-14 sm:size-16" />
        <h1 className="mt-5 text-4xl leading-[1.08] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
          Building the{" "}
          <span className="inline-grid align-baseline underline decoration-[0.08em] underline-offset-[0.16em]">
            <span
              aria-hidden
              className="invisible col-start-1 row-start-1 whitespace-nowrap"
            >
              infrastructure
            </span>
            <TextFlip
              as={motion.span}
              className="col-start-1 row-start-1 whitespace-nowrap"
              interval={2.6}
            >
              {flipWords.map((word) => (
                <span key={word}>{word}</span>
              ))}
            </TextFlip>
          </span>
          <br />
          of the future.
        </h1>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <Button nativeButton={false} render={<Link href="/works" />}>
            <AnimatedShinyText className="mx-0 max-w-none text-primary-foreground/80 dark:text-primary-foreground/80 via-primary-foreground dark:via-primary-foreground">
              See the work
            </AnimatedShinyText>
            <ArrowUpRightIcon data-icon="inline-end" />
          </Button>
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="/about" />}
          >
            About
          </Button>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-sm px-4 md:left-1/2 md:max-w-none md:w-[min(1680px,100vw)] md:-translate-x-1/2">
        <ScreenshotFrame
          src={capture.image}
          darkSrc={capture.imageDark}
          mobileSrc={capture.imageMobile}
          mobileDarkSrc={capture.imageMobileDark}
          alt={capture.imageAlt}
          priority
          sizes="(min-width: 768px) 100vw, 24rem"
        >
          <BorderBeam
            size={400}
            duration={8}
            borderWidth={3}
            initialOffset={0}
          />
        </ScreenshotFrame>
      </div>
    </section>
  )
}
