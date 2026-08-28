"use client"

import { useEffect, type ReactNode } from "react"
import Image from "next/image"

import { cn } from "@/lib/utils"

const preloaded = new Set<string>()

function preload(href: string) {
  if (preloaded.has(href)) return
  preloaded.add(href)
  const img = new window.Image()
  img.decoding = "async"
  img.src = href
  void img.decode?.().catch(() => undefined)
}

function Shot({
  src,
  alt,
  priority,
  sizes,
  width,
  height,
  className,
}: {
  src: string
  alt: string
  priority: boolean
  sizes: string
  width: number
  height: number
  className: string
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      unoptimized
      priority={priority}
      sizes={sizes}
      className={cn("col-start-1 row-start-1 h-auto w-full", className)}
    />
  )
}

export function ScreenshotFrame({
  src,
  darkSrc,
  mobileSrc,
  mobileDarkSrc,
  alt,
  priority = false,
  sizes,
  className,
  children,
}: {
  src: string
  darkSrc?: string
  mobileSrc?: string
  mobileDarkSrc?: string
  alt: string
  priority?: boolean
  sizes?: string
  className?: string
  children?: ReactNode
}) {
  useEffect(() => {
    preload(src)
    if (darkSrc) preload(darkSrc)
    if (mobileSrc) preload(mobileSrc)
    if (mobileDarkSrc) preload(mobileDarkSrc)
  }, [src, darkSrc, mobileSrc, mobileDarkSrc])

  const desktopSizes = sizes ?? "(min-width: 768px) 90vw, 100vw"
  const phoneSizes = "(max-width: 767px) 100vw, 0px"
  const hasPhone = Boolean(mobileSrc)
  const desktopOnly = hasPhone ? "hidden md:block" : ""
  const phoneOnly = "md:hidden"

  return (
    <div
      className={cn(
        "relative grid overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10",
        className
      )}
    >
      {darkSrc ? (
        <>
          <Shot
            src={darkSrc}
            alt={alt}
            priority={priority}
            sizes={desktopSizes}
            width={2880}
            height={1800}
            className={cn(
              desktopOnly,
              "opacity-100 dark:pointer-events-none dark:opacity-0"
            )}
          />
          <Shot
            src={src}
            alt=""
            priority={priority}
            sizes={desktopSizes}
            width={2880}
            height={1800}
            className={cn(
              desktopOnly,
              "pointer-events-none opacity-0 dark:pointer-events-auto dark:opacity-100"
            )}
          />
        </>
      ) : (
        <Shot
          src={src}
          alt={alt}
          priority={priority}
          sizes={desktopSizes}
          width={2880}
          height={1800}
          className={desktopOnly}
        />
      )}
      {mobileSrc && mobileDarkSrc ? (
        <>
          <Shot
            src={mobileDarkSrc}
            alt={alt}
            priority={priority}
            sizes={phoneSizes}
            width={780}
            height={1688}
            className={cn(
              phoneOnly,
              "opacity-100 dark:pointer-events-none dark:opacity-0"
            )}
          />
          <Shot
            src={mobileSrc}
            alt=""
            priority={priority}
            sizes={phoneSizes}
            width={780}
            height={1688}
            className={cn(
              phoneOnly,
              "pointer-events-none opacity-0 dark:pointer-events-auto dark:opacity-100"
            )}
          />
        </>
      ) : mobileSrc ? (
        <Shot
          src={mobileSrc}
          alt={darkSrc ? "" : alt}
          priority={priority}
          sizes={phoneSizes}
          width={780}
          height={1688}
          className={phoneOnly}
        />
      ) : null}
      {children}
    </div>
  )
}
