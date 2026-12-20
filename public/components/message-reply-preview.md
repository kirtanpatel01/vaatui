# Reply Preview

Quoted parent message chip embedded inside a reply message bubble.

## Installation

### CLI

```bash
npx shadcn@latest add kirtanpatel01/vaatui/message-reply-preview
```

### Manual

1. Install the following dependencies:

```bash
npm install @tabler/icons-react cn
```

Copy `components/chat/main/message-feed/message-reply-preview.tsx` into your project:

```tsx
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
        "group/reply relative flex items-start gap-2 rounded-xl px-2.5 py-1.5 text-xs transition-all cursor-pointer select-none border",
        isSentByMe
          ? "bg-chat-bubble-sent-foreground/10 border-chat-bubble-sent-foreground/15 hover:bg-chat-bubble-sent-foreground/20 text-chat-bubble-sent-foreground"
          : "bg-muted/60 border-border/70 hover:bg-muted text-foreground",
        className
      )}
    >
      {/* Subtle indicator bar & icon */}
      <div
        className={cn(
          "w-0.5 self-stretch rounded-full shrink-0",
          isSentByMe ? "bg-chat-bubble-sent-foreground/60" : "bg-primary/70"
        )}
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <IconArrowBackUp
            className={cn(
              "size-3 shrink-0",
              isSentByMe ? "text-chat-bubble-sent-foreground/75" : "text-primary"
            )}
          />
          <span
            className={cn(
              "text-xs font-semibold tracking-tight truncate",
              isSentByMe ? "text-chat-bubble-sent-foreground font-semibold" : "text-primary"
            )}
          >
            {replyTo.senderName}
          </span>
        </div>
        <p
          className={cn(
            "text-xs truncate mt-0.5 line-clamp-1",
            isSentByMe ? "text-chat-bubble-sent-foreground/70" : "text-muted-foreground"
          )}
        >
          {replyTo.text}
        </p>
      </div>
    </div>
  )
}

export default MessageReplyPreview
```

## Usage

```tsx
import { MessageReplyPreview } from "@/components/chat/main/message-feed/message-reply-preview"

export default function MessageReplyPreviewExample() {
  return (
    <div className="w-full max-w-xs rounded-xl bg-muted/70 p-2 border border-border/50">
            <MessageReplyPreview
              replyTo={{
                id: "msg_1",
                senderName: "Shreya Solanki",
                text: "Pelo UI component library valo project start karyo ke baki?",
              }}
              isSentByMe={true}
            />
          </div>
  )
}
```

## API Reference

### MessageReplyPreview

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `replyTo` | `MessageReply` | - | Required replyTo prop. |
| `isSentByMe` | `boolean` | - | Required isSentByMe prop. |
| `onClick` | `() => void \| undefined` | - | Optional onClick prop. |
| `className` | `string \| undefined` | - | Optional className prop. |
