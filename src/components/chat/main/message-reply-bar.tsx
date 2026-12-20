import * as React from "react"
import { IconX } from "@tabler/icons-react"
import { cn } from "cn"

export interface MessageReplyBarProps extends React.HTMLAttributes<HTMLDivElement> {
  replyingTo: {
    id?: string
    senderName: string
    text: string
  }
  onCancel?: () => void
}

export function MessageReplyBar({
  replyingTo,
  onCancel,
  className,
  ...props
}: MessageReplyBarProps) {
  return (
    <div
      className={cn(
        "flex animate-in items-center justify-between gap-2 rounded-xl border border-border/40 bg-secondary/80 px-3 py-1.5 text-xs duration-150 fade-in-0 slide-in-from-bottom-1",
        className
      )}
      {...props}
    >
      <div className="min-w-0 flex-1 border-l-2 border-primary pl-2">
        <span className="block leading-tight font-semibold text-primary">
          {replyingTo.senderName}
        </span>
        <span className="block truncate text-xs text-muted-foreground">
          {replyingTo.text}
        </span>
      </div>
      <button
        type="button"
        onClick={onCancel}
        className="cursor-pointer rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground"
        aria-label="Cancel reply"
        title="Cancel reply"
      >
        <IconX className="size-3.5" />
      </button>
    </div>
  )
}

export default MessageReplyBar
