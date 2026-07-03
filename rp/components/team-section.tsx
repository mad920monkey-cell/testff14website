import { TEAM, EXTRA_STAFF, type StaffMember } from "@/lib/tavern-data"
import { FramedImage } from "@/components/framed-image"
import { CollapsibleSection } from "@/components/collapsible-section"

function StaffCard({ member }: { member: StaffMember }) {
  return (
    <div className="flex flex-col items-center text-center">
      <FramedImage
        src={member.image}
        alt={`${member.name} - ${member.role}`}
        aspect="aspect-square"
        className="w-full max-w-[260px]"
      />
      <h3 className="mt-5 font-heading text-2xl font-bold text-gold-bright">
        {member.name}
      </h3>
      <p className="mt-1 text-base font-semibold text-gold">{member.role}</p>
      <p className="mt-3 max-w-xs text-pretty text-base leading-relaxed text-foreground/85">
        {member.description}
      </p>
    </div>
  )
}

export function TeamSection() {
  return (
    <section
      id="team"
      className="scroll-mt-20 bg-coffee-dark py-20"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% -10%, oklch(0.3 0.05 65 / 60%), transparent 55%)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="text-center font-heading text-3xl font-black text-foreground md:text-4xl">
          這裡是我們<span className="text-gold-bright">頂尖的服務團隊</span>
        </h2>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {TEAM.map((member, i) => (
            <StaffCard key={i} member={member} />
          ))}
        </div>

        {/* 編外員工：可伸縮，方便未來持續擴充 */}
        <div className="mx-auto mt-14 max-w-3xl">
          <CollapsibleSection title="編外員工">
            <div className="grid gap-8 sm:grid-cols-2">
              {EXTRA_STAFF.map((member, i) => (
                <StaffCard key={i} member={member} />
              ))}
            </div>
          </CollapsibleSection>
        </div>
      </div>
    </section>
  )
}
