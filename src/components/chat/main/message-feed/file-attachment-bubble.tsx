import { IconFile, IconDownload } from "@tabler/icons-react"
import { cn } from "cn"

export interface FileAttachmentBubbleProps {
  fileName?: string
  fileSize?: string
  url?: string
  isSentByMe: boolean
}

export function FileAttachmentBubble({
  fileName = "document.pdf",
  fileSize = "2.4 MB",
  url,
  isSentByMe,
}: FileAttachmentBubbleProps) {
  const extension = fileName.split(".").pop()?.toUpperCase() || "FILE"

  const handleDownload = () => {
    if (url) {
      window.open(url, "_blank")
    }
  }

  return (
    <div
      onClick={handleDownload}
      className={cn(
        "flex max-w-[280px] min-w-[220px] cursor-pointer items-center gap-3 rounded-xl border p-2.5 transition-colors select-none",
        isSentByMe
          ? "border-chat-bubble-sent-foreground/20 bg-chat-bubble-sent-foreground/10 text-chat-bubble-sent-foreground hover:bg-chat-bubble-sent-foreground/15"
          : "border-border/70 bg-muted/50 text-card-foreground hover:bg-muted"
      )}
    >
      <div
        className={cn(
          "flex size-10 shrink-0 flex-col items-center justify-center rounded-lg text-xs font-bold tracking-tight",
          isSentByMe
            ? "bg-chat-bubble-sent-foreground/15 text-chat-bubble-sent-foreground"
            : "bg-primary/10 text-primary"
        )}
      >
        <IconFile className="mb-0.5 size-4" />
        <span>{extension.slice(0, 4)}</span>
      </div>

      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "truncate text-xs leading-tight font-semibold",
            isSentByMe ? "text-chat-bubble-sent-foreground" : "text-foreground"
          )}
        >
          {fileName}
        </p>
        <p
          className={cn(
            "mt-0.5 text-xs",
            isSentByMe
              ? "text-chat-bubble-sent-foreground/75"
              : "text-muted-foreground"
          )}
        >
          {fileSize}
        </p>
      </div>

      <div
        className={cn(
          "flex size-7 shrink-0 items-center justify-center rounded-full transition-colors",
          isSentByMe
            ? "bg-chat-bubble-sent-foreground/20 text-chat-bubble-sent-foreground hover:bg-chat-bubble-sent-foreground/30"
            : "bg-muted text-muted-foreground hover:text-foreground"
        )}
      >
        <IconDownload className="size-3.5" />
      </div>
    </div>
  )
}

export default FileAttachmentBubble
