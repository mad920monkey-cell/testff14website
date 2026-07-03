import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FramedImage } from "@/components/framed-image"
import { ENVIRONMENT } from "@/lib/tavern-data"

export const metadata: Metadata = {
  title: "本店環境 | 阿希兩百萬酒館",
  description: "阿希兩百萬酒館的各個區域：酒館外觀、吧檯區、集會區域與員工休息區。",
}

export default function EnvironmentPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-background">
        <section className="bg-coffee-dark py-16">
          <div className="mx-auto max-w-6xl px-4 text-center md:px-6">
            <h1 className="font-heading text-4xl font-black text-gold-bright md:text-6xl">
              本店環境
            </h1>
            <p className="mt-4 text-lg text-foreground/85">
              帶你逛逛阿希兩百萬酒館的每一個角落。
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-6xl space-y-20 px-4 py-20 md:px-6">
          {ENVIRONMENT.map((area, i) => (
            <section key={i} id={`area-${i}`} className="scroll-mt-20">
              <h2 className="font-heading text-3xl font-black text-gold-bright md:text-4xl">
                {area.name}
              </h2>
              <p className="mt-3 max-w-3xl text-lg leading-relaxed text-foreground/90">
                {area.description}
              </p>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {area.images.map((src, j) => (
                  <FramedImage
                    key={j}
                    src={src}
                    alt={`${area.name} 照片 ${j + 1}`}
                    aspect="aspect-video"
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
