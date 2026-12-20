import { type MessageReply } from "@/data/mock-messages"
import { IconArrowBackUp } from "@tabler/icons-react"
import { cn } from "cn"

export interface MessageReplyPreviewProps {
  replyTo: MessageReply
  isSentByMe: boolean
  onClick?: () => void
  className?: string
}

export function MessageReplyPreview({
  replyTo,
  isSentByMe,
  onClick,
  className,
}: MessageReplyPreviewProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "group/reply relative flex cursor-pointer items-start gap-2 rounded-xl border px-2.5 py-1.5 text-xs transition-all select-none",
        isSentByMe
          ? "border-chat-bubble-sent-foreground/15 bg-chat-bubble-sent-foreground/10 text-chat-bubble-sent-foreground hover:bg-chat-bubble-sent-foreground/20"
          : "border-border/70 bg-muted/60 text-foreground hover:bg-muted",
        className
      )}
    >
      {/* Subtle indicator bar & icon */}
      <div
        className={cn(
          "w-0.5 shrink-0 self-stretch rounded-full",
          isSentByMe ? "bg-chat-bubble-sent-foreground/60" : "bg-primary/70"
        )}
      />

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <IconArrowBackUp
            className={cn(
              "size-3 shrink-0",
              isSentByMe
                ? "text-chat-bubble-sent-foreground/75"
                : "text-primary"
            )}
          />
          <span
            className={cn(
              "truncate text-xs font-semibold tracking-tight",
              isSentByMe
                ? "font-semibold text-chat-bubble-sent-foreground"
                : "text-primary"
            )}
          >
            {replyTo.senderName}
          </span>
        </div>
        <p
          className={cn(
            "mt-0.5 line-clamp-1 truncate text-xs",
            isSentByMe
              ? "text-chat-bubble-sent-foreground/70"
              : "text-muted-foreground"
          )}
        >
          {replyTo.text}
        </p>
      </div>
    </div>
  )
}

export default MessageReplyPreview
