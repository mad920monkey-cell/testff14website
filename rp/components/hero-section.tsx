import { SITE } from "@/lib/tavern-data"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-coffee-dark">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 0%, oklch(0.45 0.08 72 / 40%), transparent 60%)",
        }}
      />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 py-20 text-center md:py-28">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SITE.avatar || "/placeholder.svg"}
          alt="阿希 AXI 頭像"
          className="gold-frame size-28 rounded-full object-cover md:size-32"
          crossOrigin="anonymous"
        />
        <p className="mt-4 text-lg font-medium tracking-widest text-gold md:text-xl">
          {SITE.tagline}
        </p>
        <h1 className="mt-6 text-balance font-heading text-4xl font-black leading-tight text-foreground md:text-6xl">
          {SITE.heroTitle}
          <br />
          <span className="text-gold-bright">{SITE.heroSubtitle}</span>
        </h1>
        <a
          href="#about"
          className="mt-10 gold-frame inline-flex items-center rounded-full bg-card px-8 py-3 text-lg font-bold text-gold-bright transition-transform hover:scale-105"
        >
          進來看看!
        </a>
      </div>
    </section>
  )
}
