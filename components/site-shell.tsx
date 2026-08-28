import Footer20 from "@/components/ui/footer-20"
import { SiteHeader } from "@/components/site-header"

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <Footer20 brandName="The Viper Foundation" />
    </div>
  )
}
