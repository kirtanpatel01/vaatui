# Call Modal

Voice and video call dialog with mute, camera, speaker, and end-call controls.

## Installation

### CLI

```bash
npx shadcn@latest add kirtanpatel01/vaatui/call-modal
```

### Manual

1. Install the following dependencies:

```bash
npm install @tabler/icons-react
```

Copy `components/chat/main/call-modal.tsx` into your project:

```tsx
import * as React from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ChatAvatar } from "@/components/chat/ui/chat-avatar"
import { type UserProfile } from "@/data/mock-contacts"
import {
  IconMicrophone,
  IconMicrophoneOff,
  IconPhoneOff,
  IconVideo,
  IconVideoOff,
  IconVolume,
} from "@tabler/icons-react"

export interface CallModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  contact?: UserProfile
  mode?: "audio" | "video"
}

export function CallModal({
  open,
  onOpenChange,
  contact,
  mode = "audio",
}: CallModalProps) {
  const [muted, setMuted] = React.useState(false)
  const [videoOff, setVideoOff] = React.useState(mode === "audio")

  React.useEffect(() => {
    if (open) {
      setMuted(false)
      setVideoOff(mode === "audio")
    }
  }, [open, mode])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm text-center">
        <DialogHeader>
          <DialogTitle className="text-center">
            {mode === "video" ? "Video Call" : "Voice Call"}
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col items-center gap-3 py-6">
          <ChatAvatar contact={contact} size="lg" />
          <div>
            <p className="text-base font-semibold text-foreground">
              {contact?.name ?? "Contact"}
            </p>
            <p className="text-sm text-muted-foreground mt-0.5">Calling...</p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 pb-2">
          <Button
            type="button"
            variant={muted ? "default" : "secondary"}
            size="icon"
            className="rounded-full size-11"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? "Unmute" : "Mute"}
          >
            {muted ? <IconMicrophoneOff className="size-5" /> : <IconMicrophone className="size-5" />}
          </Button>

          {mode === "video" && (
            <Button
              type="button"
              variant={videoOff ? "default" : "secondary"}
              size="icon"
              className="rounded-full size-11"
              onClick={() => setVideoOff((v) => !v)}
              aria-label={videoOff ? "Turn camera on" : "Turn camera off"}
            >
              {videoOff ? <IconVideoOff className="size-5" /> : <IconVideo className="size-5" />}
            </Button>
          )}

          <Button
            type="button"
            variant="secondary"
            size="icon"
            className="rounded-full size-11"
            aria-label="Speaker"
          >
            <IconVolume className="size-5" />
          </Button>

          <Button
            type="button"
            variant="destructive"
            size="icon"
            className="rounded-full size-11"
            onClick={() => onOpenChange(false)}
            aria-label="End call"
          >
            <IconPhoneOff className="size-5" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default CallModal
```

## Usage

```tsx
import * as React from "react"
import { CallModal } from "@/components/chat/main/call-modal"
import { Button } from "@/components/ui/button"
import { MOCK_CONTACTS } from "@/data/mock-contacts"

function ModalPreviewTrigger({
  label,
  children,
}: {
  label: string
  children: (open: boolean, setOpen: (o: boolean) => void) => React.ReactNode
}) {
  const [open, setOpen] = React.useState(false)
  return (
    <div className="flex flex-col items-center gap-3">
      <Button type="button" onClick={() => setOpen(true)}>
        {label}
      </Button>
      {children(open, setOpen)}
    </div>
  )
}

export default function CallModalExample() {
  return (
    <ModalPreviewTrigger label="Open Call Modal">
            {(open, setOpen) => (
              <CallModal
                open={open}
                onOpenChange={setOpen}
                contact={MOCK_CONTACTS[1]}
                mode="video"
              />
            )}
          </ModalPreviewTrigger>
  )
}
```

## API Reference

### CallModal

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | - | Required open prop. |
| `onOpenChange` | `(open: boolean) => void` | - | Required onOpenChange prop. |
| `contact` | `UserProfile \| undefined` | - | Optional contact prop. |
| `mode` | `"audio" \| "video" \| undefined` | `"audio"` | Optional mode prop. |
