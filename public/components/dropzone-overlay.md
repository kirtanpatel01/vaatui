# Dropzone Overlay

Drag-and-drop overlay shown over the chat panel when dragging files to send.

## Installation

### CLI

```bash
npx shadcn@latest add kirtanpatel01/vaatui/dropzone-overlay
```

### Manual

1. Install the following dependencies:

```bash
npm install @tabler/icons-react cn
```

Copy `components/chat/main/attachments/dropzone-overlay.tsx` into your project:

```tsx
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
        "absolute inset-0 z-50 flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-primary bg-background/90 backdrop-blur-xs pointer-events-none",
        className
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
        <IconUpload className="size-6" />
      </div>
      <div className="text-center">
        <p className="text-sm font-semibold text-foreground">Drop files to send</p>
        <p className="text-xs text-muted-foreground mt-0.5">
          Photos, videos, or documents
        </p>
      </div>
    </div>
  )
}

export default DropzoneOverlay
```

## Usage

```tsx
import { DropzoneOverlay } from "@/components/chat/main/attachments/dropzone-overlay"

export default function DropzoneOverlayExample() {
  return (
    <div className="relative w-full max-w-md h-64 rounded-xl border border-border/60 overflow-hidden bg-background">
            <DropzoneOverlay visible={true} />
          </div>
  )
}
```

## API Reference

### DropzoneOverlay

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `visible` | `boolean` | - | Required visible prop. |
| `className` | `string \| undefined` | - | Optional className prop. |
