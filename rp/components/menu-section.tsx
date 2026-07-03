import { MENU, SPECIAL_MENU } from "@/lib/tavern-data"
import { FramedImage } from "@/components/framed-image"
import { Coin } from "@/components/coin"

export function MenuSection() {
  return (
    <section id="menu" className="scroll-mt-20 bg-background py-20 text-gold">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="font-heading text-4xl font-black text-gold-bright md:text-5xl">
          菜單
        </h2>

        {/* ABCD 套餐 */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MENU.map((item) => (
            <div
              key={item.code}
              className="gold-frame flex flex-col overflow-hidden rounded-xl bg-card"
            >
              <FramedImage
                src={item.image}
                alt={`${item.code}. ${item.title}`}
                aspect="aspect-[4/3]"
                className="rounded-none border-0 shadow-none [background:none]"
              />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-heading text-xl font-bold text-gold-bright">
                  {item.code}. {item.title}
                </h3>
                <ul className="mt-3 flex-1 space-y-1 text-base text-gold/90">
                  {item.details.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
                <p className="mt-4 flex items-center gap-2 text-2xl font-black text-gold-bright">
                  {item.price}
                  <Coin />
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 超級無敵套餐 */}
        <div className="mt-12 gold-frame overflow-hidden rounded-2xl bg-card">
          <div className="grid gap-0 md:grid-cols-2">
            <FramedImage
              src={SPECIAL_MENU.image}
              alt={SPECIAL_MENU.title}
              aspect="aspect-[4/3] md:aspect-auto"
              className="rounded-none border-0 shadow-none [background:none]"
            />
            <div className="flex flex-col justify-center p-7">
              <h3 className="text-balance font-heading text-3xl font-black text-gold-bright md:text-4xl">
                {SPECIAL_MENU.title}
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-gold/90">
                {SPECIAL_MENU.intro}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {SPECIAL_MENU.branches.map((b, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-border bg-coffee-dark/60 p-5"
                  >
                    <h4 className="font-heading text-xl font-bold text-gold-bright">
                      {b.title}
                    </h4>
                    <p className="mt-2 text-base leading-relaxed text-gold/85">
                      {b.description}
                    </p>
                    <p className="mt-3 flex items-center gap-2 text-xl font-black text-gold-bright">
                      {b.price}
                      <Coin />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
