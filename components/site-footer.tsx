import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { SiteMark } from "@/components/site-mark"
import { SocialLinks } from "@/components/social-links"
import { nav, site, works } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-6 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <SiteMark className="size-6" />
              <span className="text-sm font-medium">{site.name}</span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {site.domain}. viper.foundation and www redirect here.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-sm text-muted-foreground">Index</p>
            <div className="flex flex-col items-start gap-1">
              {nav.map((item) => (
                <Button
                  key={item.href}
                  variant="link"
                  size="sm"
                  nativeButton={false}
                  render={<Link href={item.href} />}
                  className="h-auto px-0"
                >
                  {item.label}
                </Button>
              ))}
              {works.map((work) => (
                <Button
                  key={work.slug}
                  variant="link"
                  size="sm"
                  nativeButton={false}
                  render={<Link href={work.href} />}
                  className="h-auto px-0"
                >
                  {work.name}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-sm text-muted-foreground">Socials</p>
            <SocialLinks />
          </div>
        </div>

        <Separator />

        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  )
}
