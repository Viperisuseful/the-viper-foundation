"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { GithubIcon } from "@/components/ui/github"
import { MenuIcon } from "@/components/ui/menu"
import { Button } from "@/components/ui/button"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { SiteMark } from "@/components/site-mark"
import { ThemeToggle } from "@/components/theme-toggle"
import { nav, site, socials } from "@/lib/site"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const pathname = usePathname()
  const github = socials.find((item) => item.live)

  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-6 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 text-foreground">
          <SiteMark />
          <span className="text-sm font-medium">{site.shortName}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`)
            return (
              <Button
                key={item.href}
                variant="ghost"
                size="sm"
                nativeButton={false}
                render={<Link href={item.href} />}
                className={cn(active && "bg-muted text-foreground")}
              >
                {item.label}
              </Button>
            )
          })}
        </nav>

        <div className="flex items-center gap-1">
          {github ? (
            <ShimmerButton
              href={github.href}
              target="_blank"
              rel="noreferrer"
              shimmerOnHover
              shimmerColor="var(--foreground)"
              background="var(--background)"
              className="hidden h-8 gap-1 border-border px-3 text-sm text-foreground sm:inline-flex"
            >
              <GithubIcon size={16} />
              GitHub
            </ShimmerButton>
          ) : null}
          <ThemeToggle />
          <Sheet>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon-sm" className="md:hidden" />
              }
            >
              <MenuIcon size={16} />
              <span className="sr-only">Open menu</span>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-1 px-4">
                {nav.map((item) => (
                  <Button
                    key={item.href}
                    variant="ghost"
                    nativeButton={false}
                    render={<Link href={item.href} />}
                    className="justify-start"
                  >
                    {item.label}
                  </Button>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
