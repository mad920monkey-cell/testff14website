import { SERVICES, HIDDEN_SERVICES, HIDDEN_SERVICES_NOTE } from "@/lib/tavern-data"
import { CollapsibleSection } from "@/components/collapsible-section"

export function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-20 bg-coffee-dark py-20 text-gold"
    >
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <h2 className="font-heading text-4xl font-black text-gold-bright md:text-5xl">
          服務項目
        </h2>

        <ul className="mt-10 space-y-6">
          {SERVICES.map((s, i) => (
            <li
              key={i}
              className="border-b border-border/60 pb-5 last:border-b-0"
            >
              <h3 className="font-heading text-2xl font-bold text-gold-bright md:text-3xl">
                {s.title}
              </h3>
              <p className="mt-2 text-lg leading-relaxed text-gold/90">
                {s.description}
              </p>
            </li>
          ))}
        </ul>

        {/* 隱藏服務：可伸縮，方便未來持續擴充 */}
        <div className="mt-12">
          <CollapsibleSection title="隱藏服務">
            <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
              {HIDDEN_SERVICES_NOTE}
            </p>
            <ul className="space-y-6">
              {HIDDEN_SERVICES.map((s, i) => (
                <li
                  key={i}
                  className="border-b border-border/60 pb-5 last:border-b-0"
                >
                  <h3 className="font-heading text-2xl font-bold text-gold-bright md:text-3xl">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-lg leading-relaxed text-gold/90">
                    {s.description}
                  </p>
                </li>
              ))}
            </ul>
          </CollapsibleSection>
        </div>
      </div>
    </section>
  )
}
