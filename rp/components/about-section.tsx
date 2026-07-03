import { ABOUT } from "@/lib/tavern-data"
import { FramedImage } from "@/components/framed-image"

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 bg-background py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2 md:px-6">
        <FramedImage
          src={ABOUT.image}
          alt="阿希兩百萬酒館外觀"
          aspect="aspect-[4/3]"
        />
        <div>
          <h2 className="font-heading text-4xl font-black leading-tight md:text-5xl">
            <span className="text-foreground">{ABOUT.title[0]}</span>
            <br />
            <span className="text-gold-bright">{ABOUT.title[1]}</span>
          </h2>
          <div className="mt-6 space-y-2 text-lg leading-relaxed text-foreground/90 md:text-xl">
            {ABOUT.paragraphs.map((p, i) => (
              <p
                key={i}
                className={
                  i === ABOUT.paragraphs.length - 1
                    ? "pt-2 font-bold text-gold-bright"
                    : undefined
                }
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
