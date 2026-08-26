import { useState } from "react"
import { ImageIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface ImageWithFallbackProps {
  src: string
  alt: string
  className?: string
  fallbackLabel?: string
}

export function ImageWithFallback({
  src,
  alt,
  className,
  fallbackLabel = "Application Screenshot Placeholder"
}: ImageWithFallbackProps) {
  const [error, setError] = useState(false)

  if (error) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center gap-3 bg-neutral-100 text-neutral-400",
          className
        )}
      >
        <ImageIcon className="h-10 w-10" />
        <span className="text-xs font-medium">{fallbackLabel}</span>
        <span className="text-[11px]">Replace {src}</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={cn("object-cover", className)}
      onError={() => setError(true)}
    />
  )
}