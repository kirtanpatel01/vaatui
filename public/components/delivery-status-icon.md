# Delivery Status

Visual message status indicator: sending (clock), sent, delivered, read (blue ticks), failed.

## Installation

### CLI

```bash
npx shadcn@latest add kirtanpatel01/vaatui/delivery-status-icon
```

### Manual

1. Install the following dependencies:

```bash
npm install @tabler/icons-react cn
```

Copy `components/chat/main/message-feed/delivery-status-icon.tsx` into your project:

```tsx
import { IconCheck, IconChecks, IconClock, IconAlertCircle } from "@tabler/icons-react"
import { cn } from "cn"

export interface DeliveryStatusIconProps {
  status?: "sending" | "sent" | "delivered" | "read" | "failed" | string
  className?: string
}

export function DeliveryStatusIcon({ status, className }: DeliveryStatusIconProps) {
  if (!status) return null

  switch (status) {
    case "sending":
      return <IconClock className={cn("size-3 text-muted-foreground stroke-[2]", className)} />
    case "sent":
      return <IconCheck className={cn("size-3 text-muted-foreground stroke-[2]", className)} />
    case "delivered":
      return <IconChecks className={cn("size-3 text-muted-foreground stroke-[2]", className)} />
    case "read":
      return <IconChecks className={cn("size-3 text-read stroke-[2.2]", className)} />
    case "failed":
      return <IconAlertCircle className={cn("size-3 text-destructive stroke-[2]", className)} />
    default:
      return null
  }
}

export default DeliveryStatusIcon
```

## Usage

```tsx
import { DeliveryStatusIcon } from "@/components/chat/main/message-feed/delivery-status-icon"

export default function DeliveryStatusIconExample() {
  return (
    <div className="flex items-center gap-6 p-4 rounded-xl border border-border/60 bg-muted/30">
            <div className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground">
              <DeliveryStatusIcon status="sending" />
              <span>Sending</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground">
              <DeliveryStatusIcon status="sent" />
              <span>Sent</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground">
              <DeliveryStatusIcon status="delivered" />
              <span>Delivered</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground">
              <DeliveryStatusIcon status="read" />
              <span className="text-read font-medium">Read</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground">
              <DeliveryStatusIcon status="failed" />
              <span className="text-destructive">Failed</span>
            </div>
          </div>
  )
}
```

## API Reference

### DeliveryStatusIcon

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `"sending" \| "sent" \| "delivered" \| "read" \| "failed" \| string \| undefined` | - | Optional status prop. |
| `className` | `string \| undefined` | - | Optional className prop. |
