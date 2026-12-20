# Scroll Bottom

Floating button to jump back to the latest message with an optional unread count badge.

## Installation

### CLI

```bash
npx shadcn@latest add kirtanpatel01/vaatui/scroll-to-bottom
```

### Manual

1. Install the following dependencies:

```bash
npm install @tabler/icons-react cn
```

Copy `components/chat/main/message-feed/scroll-to-bottom-button.tsx` into your project:

```tsx
import { IconChevronDown } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { cn } from "cn"

export interface ScrollToBottomButtonProps {
  visible?: boolean
  unreadCount?: number
  onClick?: () => void
  className?: string
}

export function ScrollToBottomButton({
  visible = true,
  unreadCount = 0,
  onClick,
  className,
}: ScrollToBottomButtonProps) {
  if (!visible) return null

  return (
    <Button
      type="button"
      variant="secondary"
      size="icon"
      onClick={onClick}
      aria-label="Scroll to bottom"
      className={cn(
        "relative rounded-full shadow-md border border-border/60 bg-background hover:bg-accent active:scale-[0.97] transition-all duration-100 cursor-pointer",
        className
      )}
    >
      <IconChevronDown className="size-4" />
      {unreadCount > 0 && (
        <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-4 px-1 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground leading-none">
          {unreadCount > 99 ? "99+" : unreadCount}
        </span>
      )}
    </Button>
  )
}

export default ScrollToBottomButton
```

## Usage

```tsx
import { ScrollToBottomButton } from "@/components/chat/main/message-feed/scroll-to-bottom-button"

export default function ScrollToBottomButtonExample() {
  return (
    <ScrollToBottomButton visible={true} unreadCount={3} />
  )
}
```

## API Reference

### ScrollToBottomButton

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `visible` | `boolean \| undefined` | `true` | Optional visible prop. |
| `unreadCount` | `number \| undefined` | `0` | Optional unreadCount prop. |
| `onClick` | `() => void \| undefined` | - | Optional onClick prop. |
| `className` | `string \| undefined` | - | Optional className prop. |
