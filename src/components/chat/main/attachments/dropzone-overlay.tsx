import { IconUpload } from "@tabler/icons-react"
import { cn } from "cn"

export interface DropzoneOverlayProps {
  visible: boolean
  className?: string
}

export function DropzoneOverlay({ visible, className }: DropzoneOverlayProps) {
  if (!visible) return null

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 z-50 flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-primary bg-background/90 backdrop-blur-xs",
        className
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
        <IconUpload className="size-6" />
      </div>
      <div className="text-center">
        <p className="text-sm font-semibold text-foreground">
          Drop files to send
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Photos, videos, or documents
        </p>
      </div>
    </div>
  )
}

export default DropzoneOverlay
