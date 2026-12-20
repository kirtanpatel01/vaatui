import { IconExternalLink, IconLink } from "@tabler/icons-react"
import { type LinkPreviewData } from "@/data/mock-messages"
import { useState } from "react"
import { cn } from "cn"

export interface LinkAttachmentBubbleProps {
  link?: LinkPreviewData
  url?: string
  isSentByMe: boolean
  className?: string
}

export function LinkAttachmentBubble({
  link,
  url,
  isSentByMe,
  className,
}: LinkAttachmentBubbleProps) {
  const [imgError, setImgError] = useState(false)
  const targetUrl = link?.url || url || ""
  const domain =
    link?.domain ||
    (targetUrl
      ? targetUrl.replace(/^(?:https?:\/\/)?(?:www\.)?([^/]+).*/, "$1")
      : "link")
  const iconSrc =
    link?.image ||
    (domain && domain !== "link"
      ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`
      : "")

  const handleOpen = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!targetUrl) return
    const href = targetUrl.startsWith("http")
      ? targetUrl
      : `https://${targetUrl}`
    window.open(href, "_blank", "noopener,noreferrer")
  }

  return (
    <div
      onClick={handleOpen}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          handleOpen(e as unknown as React.MouseEvent)
        }
      }}
      className={cn(
        "group/link flex w-full max-w-[280px] cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 transition-colors select-none",
        isSentByMe
          ? "bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/15"
          : "border border-border/50 bg-background/70 text-foreground hover:bg-background",
        className
      )}
    >
      {iconSrc && !imgError ? (
        <img
          src={iconSrc}
          alt={link?.title || domain}
          onError={() => setImgError(true)}
          className="size-9 shrink-0 rounded-lg bg-muted object-cover"
        />
      ) : (
        <IconLink className="size-4 shrink-0 opacity-70" />
      )}

      <div className="min-w-0 flex-1">
        <p className="truncate text-xs leading-tight font-medium">
          {link?.title || domain}
        </p>
        <p
          className={cn(
            "mt-0.5 truncate text-xs leading-tight",
            isSentByMe ? "text-primary-foreground/65" : "text-muted-foreground"
          )}
        >
          {domain}
        </p>
      </div>

      <IconExternalLink
        className={cn(
          "size-3.5 shrink-0 opacity-60",
          isSentByMe ? "text-primary-foreground" : "text-muted-foreground"
        )}
      />
    </div>
  )
}

export default LinkAttachmentBubble
