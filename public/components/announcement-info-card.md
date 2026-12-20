# Announcement Info

Broadcast channel card with subscriber count, channel description, and mute toggle.

## Installation

### CLI

```bash
npx shadcn@latest add kirtanpatel01/vaatui/announcement-info-card
```

### Manual

1. Install the following dependencies:

```bash
npm install @tabler/icons-react
```

Copy `components/chat/details/announcement-info-card.tsx` into your project:

```tsx
import { IconShieldCheck } from "@tabler/icons-react"
import { type UserProfile } from "@/data/mock-contacts"

export interface AnnouncementInfoCardProps {
  contact: UserProfile
}

export function AnnouncementInfoCard({ contact }: AnnouncementInfoCardProps) {
  return (
    <div className="p-4 space-y-4 text-sm">
      <div>
        <span className="text-sm font-semibold tracking-wider text-muted-foreground block mb-1">
          Channel Description
        </span>
        <p className="text-foreground leading-relaxed">
          {contact.description ||
            "Official broadcast channel for announcements, product launches and changelogs."}
        </p>
      </div>

      <div className="p-3 rounded-lg bg-primary/5 border border-primary/20 text-sm">
        <div className="flex items-center gap-2 font-semibold text-primary mb-1">
          <IconShieldCheck className="size-4" />
          <span>Broadcast Only</span>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Only channel administrators are allowed to post updates to this channel.
        </p>
      </div>
    </div>
  )
}

export default AnnouncementInfoCard
```

## Usage

```tsx
import { AnnouncementInfoCard } from "@/components/chat/details/announcement-info-card"
import { MOCK_CONTACTS } from "@/data/mock-contacts"

export default function AnnouncementInfoCardExample() {
  return (
    <div className="w-full max-w-xs rounded-xl border border-border/60 overflow-hidden shadow-xs">
            <AnnouncementInfoCard contact={MOCK_CONTACTS[6]} />
          </div>
  )
}
```

## API Reference

### AnnouncementInfoCard

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `contact` | `UserProfile` | - | Required contact prop. |
