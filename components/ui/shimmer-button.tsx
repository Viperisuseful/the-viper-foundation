import React, {
  type ComponentPropsWithoutRef,
  type CSSProperties,
} from "react"

import { cn } from "@/lib/utils"

type ShimmerButtonProps = {
  shimmerColor?: string
  shimmerSize?: string
  borderRadius?: string
  shimmerDuration?: string
  background?: string
  shimmerOnHover?: boolean
  className?: string
  children?: React.ReactNode
} & ComponentPropsWithoutRef<"button"> &
  ComponentPropsWithoutRef<"a">

export const ShimmerButton = React.forwardRef<
  HTMLButtonElement & HTMLAnchorElement,
  ShimmerButtonProps
>(
  (
    {
      shimmerColor = "#ffffff",
      shimmerSize = "0.05em",
      shimmerDuration = "3s",
      borderRadius = "100px",
      background = "rgba(0, 0, 0, 1)",
      shimmerOnHover = false,
      className,
      children,
      href,
      ...props
    },
    ref
  ) => {
    const Comp = href ? "a" : "button"

    return (
      <Comp
        style={
          {
            "--spread": "90deg",
            "--shimmer-color": shimmerColor,
            "--radius": borderRadius,
            "--speed": shimmerDuration,
            "--cut": shimmerSize,
            "--bg": background,
          } as CSSProperties
        }
        className={cn(
          "group relative z-0 flex cursor-pointer items-center justify-center overflow-hidden [border-radius:var(--radius)] border border-white/10 px-6 py-3 whitespace-nowrap text-white [background:var(--bg)]",
          "transform-gpu transition-transform duration-300 ease-in-out active:translate-y-px",
          className
        )}
        ref={ref}
        href={href}
        {...props}
      >
        <div
          className={cn(
            "-z-30 blur-[2px]",
            "@container-[size] absolute inset-0 overflow-visible",
            shimmerOnHover &&
              "opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          )}
        >
          <div
            className={cn(
              "animate-shimmer-slide absolute inset-0 aspect-[1] h-[100cqh] rounded-none [mask:none]",
              shimmerOnHover &&
                "[animation-play-state:paused] group-hover:[animation-play-state:running]"
            )}
          >
            <div
              className={cn(
                "animate-spin-around absolute -inset-full w-auto [translate:0_0] rotate-0 [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))]",
                shimmerOnHover &&
                  "[animation-play-state:paused] group-hover:[animation-play-state:running]"
              )}
            />
          </div>
        </div>
        {children}

        <div
          className={cn(
            "pointer-events-none absolute inset-0 size-full",
            "rounded-2xl px-4 py-1.5 text-sm font-medium shadow-[inset_0_-8px_10px_#ffffff1f]",
            "transform-gpu transition-all duration-300 ease-in-out",
            "group-hover:shadow-[inset_0_-6px_10px_#ffffff3f]",
            "group-active:shadow-[inset_0_-10px_10px_#ffffff3f]"
          )}
        />

        <div
          className={cn(
            "absolute inset-(--cut) -z-20 [border-radius:var(--radius)] [background:var(--bg)]"
          )}
        />
      </Comp>
    )
  }
)

ShimmerButton.displayName = "ShimmerButton"
