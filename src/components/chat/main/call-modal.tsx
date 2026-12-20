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
      <DialogContent className="text-center sm:max-w-sm">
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
            <p className="mt-0.5 text-sm text-muted-foreground">Calling...</p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 pb-2">
          <Button
            type="button"
            variant={muted ? "default" : "secondary"}
            size="icon"
            className="size-11 rounded-full"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? "Unmute" : "Mute"}
          >
            {muted ? (
              <IconMicrophoneOff className="size-5" />
            ) : (
              <IconMicrophone className="size-5" />
            )}
          </Button>

          {mode === "video" && (
            <Button
              type="button"
              variant={videoOff ? "default" : "secondary"}
              size="icon"
              className="size-11 rounded-full"
              onClick={() => setVideoOff((v) => !v)}
              aria-label={videoOff ? "Turn camera on" : "Turn camera off"}
            >
              {videoOff ? (
                <IconVideoOff className="size-5" />
              ) : (
                <IconVideo className="size-5" />
              )}
            </Button>
          )}

          <Button
            type="button"
            variant="secondary"
            size="icon"
            className="size-11 rounded-full"
            aria-label="Speaker"
          >
            <IconVolume className="size-5" />
          </Button>

          <Button
            type="button"
            variant="destructive"
            size="icon"
            className="size-11 rounded-full"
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
