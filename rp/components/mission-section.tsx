import { MISSION } from "@/lib/tavern-data"
import { FramedImage } from "@/components/framed-image"

export function MissionSection() {
  return (
    <section id="mission" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <div className="grid gap-10 md:grid-cols-[1fr_1fr_0.9fr]">
          <div>
            <h3 className="font-heading text-2xl font-bold text-gold-bright">
              {MISSION.innkeeperTitle}
            </h3>
            <p className="mt-3 font-semibold text-gold">
              {MISSION.innkeeperSubtitle}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-foreground/85">
              {MISSION.innkeeperStory}
            </p>
          </div>

          <div>
            <h3 className="font-heading text-2xl font-bold text-gold-bright">
              {MISSION.missionTitle}
            </h3>
            <div className="mt-4 space-y-2 text-lg leading-relaxed text-foreground/90">
              {MISSION.missionLines.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>

          <FramedImage
            src={MISSION.missionImage}
            alt="傳奇勇者大勝魔王"
            aspect="aspect-[3/4]"
          />
        </div>

        <div className="mt-20">
          <h2 className="font-heading text-4xl font-black leading-tight text-foreground md:text-6xl">
            {MISSION.slogan.map((line, i) => (
              <span key={i} className={i === MISSION.slogan.length - 1 ? "text-gold-bright" : undefined}>
                {line}
                {i < MISSION.slogan.length - 1 && <br />}
              </span>
            ))}
          </h2>
        </div>
      </div>
    </section>
  )
}
