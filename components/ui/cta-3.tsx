import { ArrowUpRightIcon, PlusIcon } from "@phosphor-icons/react/ssr"

import { Button } from "@/components/ui/button"
import { site } from "@/lib/site"

export function CallToAction() {
  return (
    <div className="relative isolate mx-auto flex w-full max-w-3xl flex-col justify-between gap-6 border-y bg-[radial-gradient(35%_80%_at_25%_0%,--theme(--color-foreground/.08),transparent)] px-4 py-8">
      <PlusIcon
        className="absolute top-[-12.5px] left-[-11.5px] z-1 size-6"
        weight="thin"
      />
      <PlusIcon
        className="absolute top-[-12.5px] right-[-11.5px] z-1 size-6"
        weight="thin"
      />
      <PlusIcon
        className="absolute bottom-[-12.5px] left-[-11.5px] z-1 size-6"
        weight="thin"
      />
      <PlusIcon
        className="absolute right-[-11.5px] bottom-[-12.5px] z-1 size-6"
        weight="thin"
      />

      <div className="-inset-y-6 pointer-events-none absolute left-0 w-px border-l" />
      <div className="-inset-y-6 pointer-events-none absolute right-0 w-px border-r" />

      <div className="-z-10 absolute top-0 left-1/2 h-full border-l border-dashed" />

      <div className="flex flex-col gap-1">
        <h2 className="text-center text-2xl font-semibold tracking-tight">
          Let your plans shape the future.
        </h2>
        <p className="text-center text-muted-foreground">
          Contribute to The Viper Foundation
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button
          nativeButton={false}
          render={
            <a href={site.founder.href} target="_blank" rel="noreferrer" />
          }
        >
          Contribute code
          <ArrowUpRightIcon data-icon="inline-end" />
        </Button>
        <Button
          variant="outline"
          nativeButton={false}
          render={
            <a href={site.founder.sponsor} target="_blank" rel="noreferrer" />
          }
        >
          Sponsor on Ko-fi
        </Button>
      </div>
    </div>
  )
}
