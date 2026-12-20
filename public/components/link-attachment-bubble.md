# Link Bubble

Rich OpenGraph link card with image banner, domain badge, and preview text.

## Installation

### CLI

```bash
npx shadcn@latest add kirtanpatel01/vaatui/link-attachment-bubble
```

### Manual

1. Install the following dependencies:

```bash
npm install @tabler/icons-react cn
```

Copy `components/chat/main/message-feed/link-attachment-bubble.tsx` into your project:

```tsx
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
    const href = targetUrl.startsWith("http") ? targetUrl : `https://${targetUrl}`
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
        "group/link flex items-center gap-2.5 w-full max-w-[280px] rounded-xl px-3 py-2 transition-colors cursor-pointer select-none",
        isSentByMe
          ? "bg-primary-foreground/10 hover:bg-primary-foreground/15 text-primary-foreground"
          : "bg-background/70 hover:bg-background text-foreground border border-border/50",
        className
      )}
    >
      {iconSrc && !imgError ? (
        <img
          src={iconSrc}
          alt={link?.title || domain}
          onError={() => setImgError(true)}
          className="size-9 rounded-lg object-cover shrink-0 bg-muted"
        />
      ) : (
        <IconLink className="size-4 shrink-0 opacity-70" />
      )}

      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium truncate leading-tight">
          {link?.title || domain}
        </p>
        <p
          className={cn(
            "text-xs truncate leading-tight mt-0.5",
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
```

## Usage

```tsx
import { LinkAttachmentBubble } from "@/components/chat/main/message-feed/link-attachment-bubble"

export default function LinkAttachmentBubbleExample() {
  return (
    <div className="w-full max-w-sm">
            <LinkAttachmentBubble
              link={{
                url: "https://react.dev/blog/2024/12/05/react-19",
                title: "React v19 – React Blog",
                description: "Actions, useActionState, useOptimistic, and new Server Components features.",
                domain: "react.dev",
              }}
              isSentByMe={false}
            />
          </div>
  )
}
```

## API Reference

### LinkAttachmentBubble

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `link` | `LinkPreviewData \| undefined` | - | Optional link prop. |
| `url` | `string \| undefined` | - | Optional url prop. |
| `isSentByMe` | `boolean` | - | Required isSentByMe prop. |
| `className` | `string \| undefined` | - | Optional className prop. |
