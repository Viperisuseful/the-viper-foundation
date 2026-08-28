import Link from "next/link"

import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr"

import { ScreenshotFrame } from "@/components/screenshot-frame"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { works } from "@/lib/site"

type Work = (typeof works)[number]

export function WorkCard({ work }: { work: Work }) {
  return (
    <Card className="h-full pt-0">
      <ScreenshotFrame
        src={work.image}
        darkSrc={work.imageDark}
        mobileSrc={work.imageMobile}
        mobileDarkSrc={work.imageMobileDark}
        alt={work.imageAlt}
        className="rounded-none ring-0"
        sizes="(min-width: 768px) 50vw, 100vw"
      />
      <CardHeader>
        <p className="text-sm text-muted-foreground">{work.name}</p>
        <CardTitle className="text-xl font-semibold tracking-tight">
          {work.tagline}
        </CardTitle>
        <CardDescription className="text-sm leading-relaxed">
          {work.summary}
        </CardDescription>
      </CardHeader>
      <CardFooter className="mt-auto justify-between gap-3">
        <Button nativeButton={false} render={<Link href={work.href} />}>
          Read more
          <ArrowUpRightIcon data-icon="inline-end" />
        </Button>
        <Button
          variant="ghost"
          nativeButton={false}
          render={<a href={work.github} target="_blank" rel="noreferrer" />}
        >
          GitHub
        </Button>
      </CardFooter>
    </Card>
  )
}
