# Unread Divider

Horizontal divider marking where unread messages begin in a conversation.

## Installation

### CLI

```bash
npx shadcn@latest add kirtanpatel01/vaatui/unread-divider
```

### Manual

1. Install the following dependencies:

```bash
npm install cn
```

Copy `components/chat/main/message-feed/unread-divider.tsx` into your project:

```tsx
import { cn } from "cn"

export interface UnreadDividerProps {
  count?: number
  className?: string
}

export function UnreadDivider({ count = 1, className }: UnreadDividerProps) {
  return (
    <div className={cn("flex items-center gap-3 my-3 select-none", className)}>
      <div className="h-px flex-1 bg-primary/30" />
      <span className="rounded-full bg-primary/10 px-3 py-0.5 text-xs font-medium text-primary">
        {count} unread {count === 1 ? "message" : "messages"}
      </span>
      <div className="h-px flex-1 bg-primary/30" />
    </div>
  )
}

export default UnreadDivider
```

## Usage

```tsx
import { UnreadDivider } from "@/components/chat/main/message-feed/unread-divider"

export default function UnreadDividerExample() {
  return (
    <div className="w-full max-w-md">
            <UnreadDivider count={4} />
          </div>
  )
}
```

## API Reference

### UnreadDivider

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count` | `number \| undefined` | `1` | Optional count prop. |
| `className` | `string \| undefined` | - | Optional className prop. |
