"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { SITE, NAV_LINKS } from "@/lib/tavern-data"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-coffee-dark/90 backdrop-blur supports-[backdrop-filter]:bg-coffee-dark/75">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Link href="/" className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SITE.avatar || "/placeholder.svg"}
            alt="阿希 AXI 頭像"
            className="gold-frame size-11 rounded-full object-cover"
            crossOrigin="anonymous"
          />
          <span className="font-heading text-gold-bright text-lg font-bold tracking-wide md:text-xl">
            阿希 AXI
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-base font-medium text-foreground/90 transition-colors hover:bg-accent/50 hover:text-gold-bright"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="rounded-md p-2 text-gold md:hidden"
          aria-label="開啟選單"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-border md:hidden",
          open ? "max-h-96" : "max-h-0",
          "transition-[max-height] duration-300",
        )}
      >
        <nav className="flex flex-col gap-1 px-4 py-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-3 text-lg font-medium text-foreground/90 transition-colors hover:bg-accent/50 hover:text-gold-bright"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
