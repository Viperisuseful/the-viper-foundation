import Image from "next/image"

import { cn } from "@/lib/utils"

export function SiteMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("relative inline-grid size-7 shrink-0", className)}
    >
      <Image
        src="/marks/tvf-black.png"
        alt=""
        width={512}
        height={512}
        unoptimized
        className="col-start-1 row-start-1 size-full dark:pointer-events-none dark:opacity-0"
      />
      <Image
        src="/marks/tvf-white.png"
        alt=""
        width={512}
        height={512}
        unoptimized
        className="col-start-1 row-start-1 size-full pointer-events-none opacity-0 dark:pointer-events-auto dark:opacity-100"
      />
    </span>
  )
}
