"use client"

import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import { MoonIcon } from "@/components/ui/moon"
import { SunIcon } from "@/components/ui/sun"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label="Toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <SunIcon size={16} className="hidden dark:block" />
      <MoonIcon size={16} className="dark:hidden" />
    </Button>
  )
}
