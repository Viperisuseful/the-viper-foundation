import { Button } from "@/components/ui/button"
import { socials } from "@/lib/site"

export function SocialLinks() {
  return (
    <div className="flex flex-wrap gap-2">
      {socials.map((item) =>
        item.live ? (
          <Button
            key={item.label}
            variant="outline"
            nativeButton={false}
            render={<a href={item.href} target="_blank" rel="noreferrer" />}
            className="min-w-24"
          >
            {item.label}
          </Button>
        ) : (
          <Button key={item.label} variant="outline" disabled className="min-w-24">
            {item.label}
          </Button>
        )
      )}
    </div>
  )
}
