import { IconPhotoOff, IconPlayerPlayFilled } from "@tabler/icons-react"
import { type ChatMessage } from "@/data/mock-messages"

export interface MediaTabContentProps {
  mediaMessages: ChatMessage[]
  onSelectMedia: (msg: ChatMessage) => void
}

export function MediaTabContent({
  mediaMessages,
  onSelectMedia,
}: MediaTabContentProps) {
  if (mediaMessages.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center text-muted-foreground">
        <IconPhotoOff className="mb-1.5 size-8 stroke-[1.5] opacity-40" />
        <p className="text-sm font-medium text-foreground">
          No photos or videos
        </p>
        <p className="max-w-[200px] text-sm opacity-75">
          Media shared in this chat will appear here.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-3 gap-1.5">
      {mediaMessages.map((msg) => {
        const isVideo = msg.attachment?.type === "video"
        return (
          <div
            key={msg.id}
            onClick={() => onSelectMedia(msg)}
            className="group/thumb relative aspect-square w-full cursor-pointer overflow-hidden rounded-lg border border-border/50 bg-muted shadow-2xs transition-all duration-150 hover:border-primary/60"
          >
            {msg.attachment?.thumbnailUrl ? (
              <img
                src={msg.attachment.thumbnailUrl}
                alt={msg.attachment.fileName || "Media thumbnail"}
                className="size-full object-cover transition-transform duration-200"
                loading="lazy"
              />
            ) : (
              <div className="flex size-full items-center justify-center text-xl text-muted-foreground">
                {isVideo ? "🎥" : "🖼️"}
              </div>
            )}

            {/* Video overlay indicator */}
            {isVideo && (
              <div className="absolute inset-0 flex items-center justify-center bg-background/30 text-foreground">
                <div className="flex size-6 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-xs">
                  <IconPlayerPlayFilled className="ml-0.5 size-3" />
                </div>
                {msg.attachment?.duration && (
                  <span className="py-0.2 absolute right-1 bottom-1 rounded-xs bg-background/90 px-1 text-sm font-medium text-foreground tabular-nums">
                    {msg.attachment.duration}
                  </span>
                )}
              </div>
            )}

            {/* Hover Overlay */}
            <div className="absolute inset-0 flex items-end bg-background/60 p-1 text-foreground opacity-0 transition-opacity group-hover/thumb:opacity-100">
              <span className="truncate text-sm font-medium drop-shadow-xs">
                {msg.attachment?.fileSize || msg.timestamp}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default MediaTabContent
