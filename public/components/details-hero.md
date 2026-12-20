# Details Hero

Prominent contact profile hero banner with avatar, status text, and quick call/mute actions.

## Installation

### CLI

```bash
npx shadcn@latest add kirtanpatel01/vaatui/details-hero
```

### Manual

1. Install the following dependencies:

```bash
npm install @tabler/icons-react cn
```

Copy `components/chat/details/details-hero.tsx` into your project:

```tsx
import {
  IconPhone,
  IconVideo,
  IconBell,
  IconBellOff,
  IconUserPlus,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import { type UserProfile } from "@/data/mock-contacts"
import { ChatAvatar } from "@/components/chat/ui/chat-avatar"
import { cn } from "cn"

export interface DetailsHeroProps {
  contact: UserProfile
  isMuted: boolean
  onToggleMute: () => void
}

export function DetailsHero({
  contact,
  isMuted,
  onToggleMute,
}: DetailsHeroProps) {
  const isDirect = contact.type === "direct"
  const isGroup = contact.type === "group"

  const handleCall = () => {
    toast.add({
      title: "Audio Call",
      description: `Calling ${contact.name}...`,
      type: "info",
    })
  }

  const handleVideoCall = () => {
    toast.add({
      title: "Video Call",
      description: `Starting video call with ${contact.name}...`,
      type: "info",
    })
  }

  const handleAddMember = () => {
    toast.add({
      title: "Add Member",
      description: "Invite link copied to clipboard",
      type: "success",
    })
  }

  return (
    <div className="flex flex-col items-center px-4 py-5 text-center bg-gradient-to-b from-muted/30 to-transparent">
      {/* Large Avatar */}
      <ChatAvatar contact={contact} size="xl" showStatus className="mb-3" />

      <h2 className="text-base font-semibold text-foreground tracking-tight max-w-[90%] truncate">
        {contact.name}
      </h2>

      <p className="text-xs text-muted-foreground mt-0.5 truncate max-w-[95%]">
        {isDirect ? (
          contact.isOnline ? (
            <span className="text-online font-medium">Online</span>
          ) : (
            contact.phone || "Last seen recently"
          )
        ) : isGroup ? (
          `${contact.members?.length || 0} members • ${
            contact.members?.filter((m) => m.isOnline).length || 1
          } online`
        ) : (
          "Broadcast Channel • 1.2k subscribers"
        )}
      </p>

      {/* Quick Action Buttons */}
      <div className="flex items-center justify-center gap-2 mt-4 w-full">
        {isDirect ? (
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCall}
              className="flex-1"
              title="Audio call"
            >
              <IconPhone className="size-3.5 text-muted-foreground" />
              <span>Call</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleVideoCall}
              className="flex-1"
              title="Video call"
            >
              <IconVideo className="size-3.5 text-muted-foreground" />
              <span>Video</span>
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              onClick={onToggleMute}
              className={cn(
                isMuted ? "text-starred bg-starred/10 border-starred/30" : "text-muted-foreground"
              )}
              title={isMuted ? "Unmute notifications" : "Mute notifications"}
            >
              {isMuted ? <IconBellOff className="size-3.5" /> : <IconBell className="size-3.5" />}
            </Button>
          </>
        ) : isGroup ? (
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={handleAddMember}
              className="flex-1"
            >
              <IconUserPlus className="size-3.5 text-muted-foreground" />
              <span>Add Member</span>
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              onClick={onToggleMute}
              className={cn(
                isMuted ? "text-starred bg-starred/10 border-starred/30" : "text-muted-foreground"
              )}
              title={isMuted ? "Unmute notifications" : "Mute notifications"}
            >
              {isMuted ? <IconBellOff className="size-3.5" /> : <IconBell className="size-3.5" />}
            </Button>
          </>
        ) : (
          <Button
            variant="outline"
            size="sm"
            onClick={onToggleMute}
            className={cn(
              "w-full",
              isMuted && "text-starred bg-starred/10 border-starred/30"
            )}
          >
            {isMuted ? <IconBellOff className="size-3.5" /> : <IconBell className="size-3.5" />}
            <span>{isMuted ? "Unmute Channel" : "Mute Channel"}</span>
          </Button>
        )}
      </div>
    </div>
  )
}

export default DetailsHero
```

## Usage

```tsx
import { DetailsHero } from "@/components/chat/details/details-hero"
import { MOCK_CONTACTS } from "@/data/mock-contacts"

const mockContact = MOCK_CONTACTS[1]

export default function DetailsHeroExample() {
  return (
    <div className="w-full max-w-xs rounded-xl border border-border/60 overflow-hidden shadow-xs">
            <DetailsHero
              contact={mockContact}
              isMuted={false}
              onToggleMute={() => {}}
            />
          </div>
  )
}
```

## API Reference

### DetailsHero

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `contact` | `UserProfile` | - | Required contact prop. |
| `isMuted` | `boolean` | - | Required isMuted prop. |
| `onToggleMute` | `() => void` | - | Required onToggleMute prop. |
