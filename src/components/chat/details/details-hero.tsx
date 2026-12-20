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
    <div className="flex flex-col items-center bg-gradient-to-b from-muted/30 to-transparent px-4 py-5 text-center">
      {/* Large Avatar */}
      <ChatAvatar contact={contact} size="xl" showStatus className="mb-3" />

      <h2 className="max-w-[90%] truncate text-base font-semibold tracking-tight text-foreground">
        {contact.name}
      </h2>

      <p className="mt-0.5 max-w-[95%] truncate text-xs text-muted-foreground">
        {isDirect ? (
          contact.isOnline ? (
            <span className="font-medium text-online">Online</span>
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
      <div className="mt-4 flex w-full items-center justify-center gap-2">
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
                isMuted
                  ? "border-starred/30 bg-starred/10 text-starred"
                  : "text-muted-foreground"
              )}
              title={isMuted ? "Unmute notifications" : "Mute notifications"}
            >
              {isMuted ? (
                <IconBellOff className="size-3.5" />
              ) : (
                <IconBell className="size-3.5" />
              )}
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
                isMuted
                  ? "border-starred/30 bg-starred/10 text-starred"
                  : "text-muted-foreground"
              )}
              title={isMuted ? "Unmute notifications" : "Mute notifications"}
            >
              {isMuted ? (
                <IconBellOff className="size-3.5" />
              ) : (
                <IconBell className="size-3.5" />
              )}
            </Button>
          </>
        ) : (
          <Button
            variant="outline"
            size="sm"
            onClick={onToggleMute}
            className={cn(
              "w-full",
              isMuted && "border-starred/30 bg-starred/10 text-starred"
            )}
          >
            {isMuted ? (
              <IconBellOff className="size-3.5" />
            ) : (
              <IconBell className="size-3.5" />
            )}
            <span>{isMuted ? "Unmute Channel" : "Mute Channel"}</span>
          </Button>
        )}
      </div>
    </div>
  )
}

export default DetailsHero
