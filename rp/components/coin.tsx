import { SITE } from "@/lib/tavern-data"
import { cn } from "@/lib/utils"

export function Coin({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={SITE.coin || "/placeholder.svg"}
      alt="Gil"
      className={cn("inline-block size-6 rounded-full align-middle", className)}
      crossOrigin="anonymous"
    />
  )
}
