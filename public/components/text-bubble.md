# Text Bubble

Rich text message bubble supporting links, mentions, and search keyword highlighting.

## Installation

### CLI

```bash
npx shadcn@latest add kirtanpatel01/vaatui/text-bubble
```

### Manual

1. Install the following dependencies:

```bash
npm install @tabler/icons-react cn
```

Copy `components/chat/main/message-feed/text-bubble.tsx` into your project:

```tsx
import * as React from "react"
import { IconExternalLink } from "@tabler/icons-react"
import { cn } from "cn"

export interface TextBubbleProps extends React.HTMLAttributes<HTMLDivElement> {
  text: string
  searchQuery?: string
  isSearchActiveMatch?: boolean
  isSentByMe?: boolean
  onMentionClick?: (mention: string) => void
}

function renderHighlightedText(
  text: string,
  query: string,
  isSentByMe: boolean,
  isCurrentMatch: boolean
) {
  if (!query.trim()) return text
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  const regex = new RegExp(`(${escaped})`, "gi")
  const parts = text.split(regex)

  const highlightClass = isCurrentMatch
    ? "bg-transparent text-starred font-bold underline decoration-starred decoration-2 underline-offset-2"
    : isSentByMe
      ? "bg-transparent text-starred/80 font-semibold"
      : "bg-transparent text-starred/90 font-semibold"

  return parts.map((part, i) =>
    regex.test(part) ? (
      <mark key={i} className={cn("transition-colors duration-150", highlightClass)}>
        {part}
      </mark>
    ) : (
      part
    )
  )
}

export function TextBubble({
  text,
  searchQuery = "",
  isSearchActiveMatch = false,
  isSentByMe = false,
  onMentionClick,
  className,
  ...props
}: TextBubbleProps) {
  // If search query active, highlight search query
  if (searchQuery.trim()) {
    return (
      <p className={cn("whitespace-pre-wrap break-words leading-relaxed select-text", className)} {...props}>
        {renderHighlightedText(text, searchQuery, isSentByMe, isSearchActiveMatch)}
      </p>
    )
  }

  // Tokenize URLs and @mentions
  const tokenRegex = /(https?:\/\/[^\s<>"'()]+|www\.[^\s<>"'()]+|@[A-Za-z0-9_\s]+?(?=[.,!?]?(\s|$)))/gi
  const parts = text.split(tokenRegex).filter(Boolean)

  return (
    <p className={cn("whitespace-pre-wrap break-words leading-relaxed select-text", className)} {...props}>
      {parts.map((part, i) => {
        // 1. Link / URL
        if (/^(https?:\/\/|www\.)/i.test(part)) {
          const href = part.startsWith("http") ? part : `https://${part}`
          return (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className={cn(
                "font-medium underline underline-offset-2 break-all transition-opacity hover:opacity-80 inline-flex items-center gap-0.5 cursor-pointer",
                isSentByMe
                  ? "text-chat-bubble-sent-foreground underline decoration-chat-bubble-sent-foreground/60 hover:text-chat-bubble-sent-foreground/80"
                  : "text-primary decoration-primary/60 hover:text-primary/80"
              )}
            >
              <span>{part}</span>
              <IconExternalLink className="size-3 inline-block shrink-0 opacity-80" />
            </a>
          )
        }

        // 2. Mention (@Name)
        if (part.startsWith("@") && part.length > 1) {
          return (
            <span
              key={i}
              onClick={(e) => {
                e.stopPropagation()
                onMentionClick?.(part)
              }}
              className={cn(
                "inline-flex items-center font-semibold rounded-md px-1 py-0.2 mx-0.5 transition-colors cursor-pointer select-none",
                isSentByMe
                  ? "bg-chat-bubble-sent-foreground/20 text-chat-bubble-sent-foreground hover:bg-chat-bubble-sent-foreground/30"
                  : "bg-primary/15 text-primary hover:bg-primary/25"
              )}
            >
              {part}
            </span>
          )
        }

        // 3. Plain text
        return part
      })}
    </p>
  )
}

export default TextBubble
```

## Usage

```tsx
import { TextBubble } from "@/components/chat/main/message-feed/text-bubble"

export default function TextBubbleExample() {
  return (
    <div className="flex flex-col gap-3 w-full max-w-md">
            <div className="rounded-2xl bg-chat-bubble-received text-chat-bubble-received-foreground border border-border/60 p-3 shadow-xs">
              <TextBubble text="Heyy Kirtan! Free che thodi vaar? Check out https://github.com/kirtanpatel01/vaatui" isSentByMe={false} />
            </div>
            <div className="rounded-2xl bg-chat-bubble-sent text-chat-bubble-sent-foreground border border-border/80 p-3 shadow-sm self-end">
              <TextBubble text="Haa bol ne, su thayu? @Shreya Solanki" isSentByMe={true} />
            </div>
          </div>
  )
}
```

## API Reference

### TextBubble

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | - | Required text prop. |
| `searchQuery` | `string \| undefined` | `""` | Optional searchQuery prop. |
| `isSearchActiveMatch` | `boolean \| undefined` | `false` | Optional isSearchActiveMatch prop. |
| `isSentByMe` | `boolean \| undefined` | `false` | Optional isSentByMe prop. |
| `onMentionClick` | `(mention: string) => void \| undefined` | - | Optional onMentionClick prop. |
