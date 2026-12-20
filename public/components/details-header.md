# Details Header

Top header bar for the chat details panel with close action.

## Installation

### CLI

```bash
npx shadcn@latest add kirtanpatel01/vaatui/details-header
```

### Manual

1. Install the following dependencies:

```bash
npm install @tabler/icons-react
```

Copy `components/chat/details/details-header.tsx` into your project:

```tsx
import {
  IconX,
  IconInfoCircle,
  IconUsers,
  IconSpeakerphone,
  IconArrowLeft,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { type ChatType } from "@/data/mock-contacts"

export interface DetailsHeaderProps {
  type: ChatType
  onClose: () => void
  view?: "overview" | "media"
  onBack?: () => void
}

export function DetailsHeader({
  type,
  onClose,
  view = "overview",
  onBack,
}: DetailsHeaderProps) {
  const isGroup = type === "group"
  const isAnnouncement = type === "announcement"

  if (view === "media") {
    return (
      <div className="flex h-14 shrink-0 items-center justify-between border-b px-3 bg-muted/20">
        <div className="flex items-center gap-1 min-w-0">
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={onBack}
            className="text-muted-foreground hover:text-foreground cursor-pointer rounded-lg"
            title="Back to details"
            aria-label="Back to details"
          >
            <IconArrowLeft className="size-4" />
          </Button>
          <h3 className="text-sm font-semibold tracking-wider text-muted-foreground truncate ml-1">
            Media, links and docs
          </h3>
        </div>

        <Button
          variant="ghost"
          size="icon-xs"
          onClick={onClose}
          className="text-muted-foreground hover:text-foreground cursor-pointer rounded-lg"
          title="Close details (Esc)"
          aria-label="Close details"
        >
          <IconX className="size-4" />
        </Button>
      </div>
    )
  }

  return (
    <div className="flex h-14 shrink-0 items-center justify-between border-b px-4 bg-muted/20">
      <div className="flex items-center gap-2 min-w-0">
        {isGroup ? (
          <IconUsers className="size-4 text-muted-foreground shrink-0" />
        ) : isAnnouncement ? (
          <IconSpeakerphone className="size-4 text-muted-foreground shrink-0" />
        ) : (
          <IconInfoCircle className="size-4 text-muted-foreground shrink-0" />
        )}
        <h3 className="text-sm font-semibold tracking-wider text-muted-foreground truncate">
          {isGroup ? "Group Details" : isAnnouncement ? "Channel Details" : "Contact Details"}
        </h3>
      </div>

      <Button
        variant="ghost"
        size="icon-xs"
        onClick={onClose}
        className="text-muted-foreground hover:text-foreground cursor-pointer rounded-lg"
        title="Close details (Esc)"
        aria-label="Close details"
      >
        <IconX className="size-4" />
      </Button>
    </div>
  )
}

export default DetailsHeader
```

## Usage

```tsx
import { DetailsHeader } from "@/components/chat/details/details-header"
import { MOCK_CONTACTS } from "@/data/mock-contacts"

export default function DetailsHeaderExample() {
  return (
    <div className="w-full max-w-sm rounded-xl border border-border/60 bg-background overflow-hidden">
            <DetailsHeader contact={MOCK_CONTACTS[0]} onClose={() => {}} />
          </div>
  )
}
```

## API Reference

### DetailsHeader

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `ChatType` | - | Required type prop. |
| `onClose` | `() => void` | - | Required onClose prop. |
| `view` | `"overview" \| "media" \| undefined` | `"overview"` | Optional view prop. |
| `onBack` | `() => void \| undefined` | - | Optional onBack prop. |
