# File Bubble

Document and file attachment card with extension icon, file size, and download action.

## Installation

### CLI

```bash
npx shadcn@latest add kirtanpatel01/vaatui/file-attachment-bubble
```

### Manual

1. Install the following dependencies:

```bash
npm install @tabler/icons-react cn
```

Copy `components/chat/main/message-feed/file-attachment-bubble.tsx` into your project:

```tsx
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
        "flex items-center gap-3 p-2.5 rounded-xl border transition-colors cursor-pointer select-none min-w-[220px] max-w-[280px]",
        isSentByMe
          ? "bg-chat-bubble-sent-foreground/10 border-chat-bubble-sent-foreground/20 hover:bg-chat-bubble-sent-foreground/15 text-chat-bubble-sent-foreground"
          : "bg-muted/50 border-border/70 hover:bg-muted text-card-foreground"
      )}
    >
      <div
        className={cn(
          "flex size-10 shrink-0 flex-col items-center justify-center rounded-lg font-bold text-xs tracking-tight",
          isSentByMe
            ? "bg-chat-bubble-sent-foreground/15 text-chat-bubble-sent-foreground"
            : "bg-primary/10 text-primary"
        )}
      >
        <IconFile className="size-4 mb-0.5" />
        <span>{extension.slice(0, 4)}</span>
      </div>

      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "text-xs font-semibold truncate leading-tight",
            isSentByMe ? "text-chat-bubble-sent-foreground" : "text-foreground"
          )}
        >
          {fileName}
        </p>
        <p
          className={cn(
            "text-xs mt-0.5",
            isSentByMe ? "text-chat-bubble-sent-foreground/75" : "text-muted-foreground"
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
```

## Usage

```tsx
import { FileAttachmentBubble } from "@/components/chat/main/message-feed/file-attachment-bubble"

export default function FileAttachmentBubbleExample() {
  return (
    <div className="w-full max-w-sm">
            <FileAttachmentBubble
              fileName="Chat_Details_Wireframe_v2.pdf"
              fileSize="4.8 MB"
              isSentByMe={false}
            />
          </div>
  )
}
```

## API Reference

### FileAttachmentBubble

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `fileName` | `string \| undefined` | `"document.pdf"` | Optional fileName prop. |
| `fileSize` | `string \| undefined` | `"2.4 MB"` | Optional fileSize prop. |
| `url` | `string \| undefined` | - | Optional url prop. |
| `isSentByMe` | `boolean` | - | Required isSentByMe prop. |
