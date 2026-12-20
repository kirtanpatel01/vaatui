import * as React from "react"
import { IconFile, IconX } from "@tabler/icons-react"
import { type MessageAttachment } from "@/data/mock-messages"
import { cn } from "cn"

export interface PendingAttachmentPreviewProps extends React.HTMLAttributes<HTMLDivElement> {
  attachment: MessageAttachment
  onRemove?: () => void
}

export function PendingAttachmentPreview({
  attachment,
  onRemove,
  className,
  ...props
}: PendingAttachmentPreviewProps) {
  return (
    <div className={cn("flex items-center", className)} {...props}>
      <div className="inline-flex max-w-sm animate-in items-center gap-2.5 rounded-2xl border border-border/70 bg-muted/70 p-1.5 pr-2.5 text-xs shadow-xs duration-100 fade-in-0 zoom-in-95">
        {attachment.thumbnailUrl ? (
          <img
            src={attachment.thumbnailUrl}
            alt="Upload preview"
            className="size-9 shrink-0 rounded-xl object-cover ring-1 ring-border/50"
          />
        ) : (
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <IconFile className="size-4.5" />
          </div>
        )}
        <div className="min-w-0 pr-1">
          <p className="max-w-[180px] truncate text-xs leading-tight font-semibold text-foreground">
            {attachment.fileName || "Attachment"}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {attachment.fileSize}
          </p>
        </div>

        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="ml-1 shrink-0 cursor-pointer rounded-full p-1 text-muted-foreground transition-colors hover:bg-background/80 hover:text-foreground"
            title="Remove attachment"
            aria-label="Remove attachment"
          >
            <IconX className="size-3.5" />
          </button>
        )}
      </div>
    </div>
  )
}

export default PendingAttachmentPreview
