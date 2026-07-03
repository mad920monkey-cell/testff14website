import { SITE } from "@/lib/tavern-data"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-coffee-dark">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SITE.avatar || "/placeholder.svg"}
            alt="阿希 AXI 頭像"
            className="gold-frame size-12 rounded-full object-cover"
            crossOrigin="anonymous"
          />
          <h2 className="font-heading text-2xl font-bold text-gold-bright">
            {SITE.name}
          </h2>
        </div>

        <div className="mt-8 grid gap-8 text-base md:grid-cols-3">
          <div>
            <h3 className="font-bold text-gold">聯絡我們</h3>
            <a
              href={SITE.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block break-all text-foreground/85 transition-colors hover:text-gold-bright"
            >
              DC: {SITE.discord}
            </a>
          </div>
          <div>
            <h3 className="font-bold text-gold">營業時間</h3>
            <p className="mt-2 text-foreground/85">{SITE.businessHours}</p>
          </div>
          <div>
            <h3 className="font-bold text-gold">地址</h3>
            <p className="mt-2 text-foreground/85">{SITE.address}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
