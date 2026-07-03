import { cn } from "@/lib/utils"

type FramedImageProps = {
  src: string
  alt: string
  /** tailwind aspect class, e.g. "aspect-square", "aspect-[4/3]", "aspect-video" */
  aspect?: string
  className?: string
  imgClassName?: string
}

/**
 * 統一的暗金色金屬邊框圖片元件。
 * 若 src 為空字串，顯示可替換的佔位框（方便之後補圖）。
 */
export function FramedImage({
  src,
  alt,
  aspect = "aspect-square",
  className,
  imgClassName,
}: FramedImageProps) {
  return (
    <div className={cn("gold-frame overflow-hidden rounded-lg", aspect, className)}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src || "/placeholder.svg"}
          alt={alt}
          className={cn("h-full w-full object-cover", imgClassName)}
          crossOrigin="anonymous"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-coffee-dark text-center">
          <span className="text-gold/70 text-sm">圖片待補</span>
          <span className="mt-1 text-xs text-muted-foreground">{alt}</span>
        </div>
      )}
    </div>
  )
}
