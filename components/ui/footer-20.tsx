'use client'

import Link from 'next/link'
import { motion, type Variants } from 'motion/react'
import { ArrowUpRightIcon } from '@phosphor-icons/react'

import { SiteMark } from '@/components/site-mark'

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
}

const riseItem: Variants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { type: 'spring', duration: 0.6, bounce: 0 },
  },
}

const giantTextVariant: Variants = {
  hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { type: 'spring', duration: 0.8, bounce: 0 },
  },
}

export interface Footer20Props {
  brandName?: string
  description?: string
  email?: string
  links?: {
    good: { label: string; href: string }[]
    boring: { label: string; href: string }[]
    cool: { label: string; href: string }[]
  }
}

export default function Footer20({
  brandName = 'The Viper Foundation',
  description = 'Building the infrastructure of the future.',
  email,
  links = {
    good: [
      { label: 'Home', href: '/' },
      { label: 'Works', href: '/works' },
      { label: 'About', href: '/about' },
    ],
    boring: [
      { label: 'ViperCapture', href: '/works/vipercapture' },
      { label: 'ViperAvatar', href: '/works/viperavatar' },
    ],
    cool: [
      { label: 'GitHub', href: 'https://github.com/Viperisuseful' },
      { label: 'X', href: '#' },
      { label: 'Bluesky', href: '#' },
      { label: 'Discord', href: '#' },
    ],
  },
}: Footer20Props) {
  return (
    <motion.footer
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className="relative mt-auto flex w-full flex-col justify-between overflow-hidden border-t bg-background text-muted-foreground"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col border-x border-dashed border-border px-6 pt-20 md:px-12 md:pt-32 lg:px-16">
        <div className="mb-10 grid grid-cols-1 gap-16 lg:mb-24 lg:grid-cols-12 lg:gap-8 md:mb-16">
          <motion.div variants={riseItem} className="flex flex-col gap-6 lg:col-span-5 xl:col-span-4 md:gap-8">
            <div className="flex items-center gap-2 text-foreground">
              <SiteMark className="size-8" />
              <span className="mt-0.5 text-lg font-medium tracking-wide">{brandName}</span>
            </div>
            <p className="max-w-[320px] text-[15px] leading-relaxed text-muted-foreground">
              {description}
            </p>
            {email ? (
              <a
                href={`mailto:${email}`}
                className="group mt-2 inline-flex items-center gap-2 text-[17px] text-foreground/80 transition-colors hover:text-foreground"
              >
                {email}
                <ArrowUpRightIcon className="text-muted-foreground transition-colors group-hover:text-foreground" />
              </a>
            ) : null}
          </motion.div>

          <div className="grid grid-cols-2 gap-12 sm:grid-cols-3 lg:col-span-7 lg:gap-8 xl:col-span-8">
            <motion.div variants={riseItem} className="flex flex-col gap-6">
              <h4 className="font-medium text-foreground">The Good</h4>
              <ul className="flex flex-col gap-3">
                {links.good.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-[15px] text-muted-foreground transition-colors hover:text-foreground">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div variants={riseItem} className="flex flex-col gap-6">
              <h4 className="font-medium text-foreground">Works</h4>
              <ul className="flex flex-col gap-3">
                {links.boring.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-[15px] text-muted-foreground transition-colors hover:text-foreground">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div variants={riseItem} className="flex flex-col gap-6">
              <h4 className="font-medium text-foreground">The Cool</h4>
              <ul className="flex flex-col gap-3">
                {links.cool.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[15px] text-muted-foreground transition-colors hover:text-foreground"
                      {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>

        <motion.div
          variants={giantTextVariant}
          aria-hidden
          className="relative w-full overflow-hidden md:mt-auto"
        >
          <div className="relative mx-auto aspect-[2/1] w-full max-w-xl overflow-hidden [mask-image:linear-gradient(to_bottom,rgb(0_0_0/0.22),rgb(0_0_0/0.05))] [-webkit-mask-image:linear-gradient(to_bottom,rgb(0_0_0/0.22),rgb(0_0_0/0.05))]">
            <SiteMark className="pointer-events-none absolute top-0 left-0 h-[200%] w-full select-none" />
          </div>
        </motion.div>
      </div>
    </motion.footer>
  )
}
