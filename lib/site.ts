export const site = {
  name: "The Viper Foundation",
  shortName: "Viper Foundation",
  domain: "the.viper.foundation",
  url: "https://the.viper.foundation",
  description: "Building the infrastructure of the future.",
  founder: {
    handle: "Viperisuseful",
    href: "https://github.com/Viperisuseful",
    sponsor: "https://ko-fi.com/viperisuseful",
  },
} as const

export const socials = [
  {
    label: "GitHub",
    href: "https://github.com/Viperisuseful",
    live: true,
  },
  {
    label: "X",
    href: "#",
    live: false,
  },
  {
    label: "Bluesky",
    href: "#",
    live: false,
  },
  {
    label: "Discord",
    href: "#",
    live: false,
  },
] as const

export const nav = [
  { href: "/works", label: "Works" },
  { href: "/about", label: "About" },
] as const

export const works = [
  {
    slug: "vipercapture",
    name: "ViperCapture",
    kicker: "01",
    tagline: "Self-hosted browser rendering.",
    summary:
      "Send a URL, HTML, or Markdown. Get a screenshot, PDF, video, or cleaned document back from Chromium, Firefox, or WebKit on your own machine.",
    href: "/works/vipercapture",
    github: "https://github.com/Viperisuseful/ViperCapture",
    live: "https://capture.viperisuseful.cc/",
    image: "/works/vipercapture.png",
    imageDark: "/works/vipercapture-dark.png",
    imageMobile: "/works/vipercapture-mobile.png",
    imageMobileDark: "/works/vipercapture-mobile-dark.png",
    imageAlt: "ViperCapture studio with a URL field, capture settings, and result canvas.",
    mark: "/marks/vipercapture.svg",
  },
  {
    slug: "viperavatar",
    name: "ViperAvatar",
    kicker: "02",
    tagline: "Portraits from a seed.",
    summary:
      "Give it a number from 0 to 999999999. It draws the same face every time, in Canvas 2D.",
    href: "/works/viperavatar",
    github: "https://github.com/Viperisuseful/ViperAvatar",
    live: "https://avatar.viperisuseful.cc/?seed=777",
    image: "/works/viperavatar.png",
    imageDark: undefined,
    imageMobile: "/works/viperavatar-mobile.png",
    imageMobileDark: undefined,
    imageAlt: "ViperAvatar studio showing the portrait for seed 777.",
    mark: "/marks/viperavatar.png",
  },
] as const

export const avatars = [
  { seed: "1", src: "/works/avatars/1.png" },
  { seed: "42", src: "/works/avatars/42.png" },
  { seed: "777", src: "/works/avatars/777.png" },
  { seed: "2026", src: "/works/avatars/2026.png" },
  { seed: "999999999", src: "/works/avatars/max.png" },
] as const
