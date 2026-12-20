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
      <div className="flex h-14 shrink-0 items-center justify-between border-b bg-muted/20 px-3">
        <div className="flex min-w-0 items-center gap-1">
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={onBack}
            className="cursor-pointer rounded-lg text-muted-foreground hover:text-foreground"
            title="Back to details"
            aria-label="Back to details"
          >
            <IconArrowLeft className="size-4" />
          </Button>
          <h3 className="ml-1 truncate text-sm font-semibold tracking-wider text-muted-foreground">
            Media, links and docs
          </h3>
        </div>

        <Button
          variant="ghost"
          size="icon-xs"
          onClick={onClose}
          className="cursor-pointer rounded-lg text-muted-foreground hover:text-foreground"
          title="Close details (Esc)"
          aria-label="Close details"
        >
          <IconX className="size-4" />
        </Button>
      </div>
    )
  }

  return (
    <div className="flex h-14 shrink-0 items-center justify-between border-b bg-muted/20 px-4">
      <div className="flex min-w-0 items-center gap-2">
        {isGroup ? (
          <IconUsers className="size-4 shrink-0 text-muted-foreground" />
        ) : isAnnouncement ? (
          <IconSpeakerphone className="size-4 shrink-0 text-muted-foreground" />
        ) : (
          <IconInfoCircle className="size-4 shrink-0 text-muted-foreground" />
        )}
        <h3 className="truncate text-sm font-semibold tracking-wider text-muted-foreground">
          {isGroup
            ? "Group Details"
            : isAnnouncement
              ? "Channel Details"
              : "Contact Details"}
        </h3>
      </div>

      <Button
        variant="ghost"
        size="icon-xs"
        onClick={onClose}
        className="cursor-pointer rounded-lg text-muted-foreground hover:text-foreground"
        title="Close details (Esc)"
        aria-label="Close details"
      >
        <IconX className="size-4" />
      </Button>
    </div>
  )
}

export default DetailsHeader
