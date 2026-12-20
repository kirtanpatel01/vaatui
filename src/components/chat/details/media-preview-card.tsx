import {
  IconChevronRight,
  IconPlayerPlayFilled,
  IconFileText,
  IconLink,
} from "@tabler/icons-react"
import { type ChatMessage } from "@/data/mock-messages"
import { type ExtractedLinkItem } from "./tabs/links-tab-content"

export interface MediaPreviewCardProps {
  mediaMessages: ChatMessage[]
  fileMessages: ChatMessage[]
  links: ExtractedLinkItem[]
  onOpenMediaView: (tab?: "photos" | "files" | "links") => void
  onSelectMedia: (msg: ChatMessage) => void
}

export function MediaPreviewCard({
  mediaMessages,
  fileMessages,
  links,
  onOpenMediaView,
  onSelectMedia,
}: MediaPreviewCardProps) {
  const totalCount = mediaMessages.length + fileMessages.length + links.length
  const previewMedia = mediaMessages.slice(0, 3)
  const remainingCount = mediaMessages.length - 2

  return (
    <div className="py-2.5">
      {/* Clickable Header Row */}
      <button
        type="button"
        onClick={() => onOpenMediaView("photos")}
        className="group flex w-full cursor-pointer items-center justify-between px-4 py-1.5 text-left transition-colors hover:bg-muted/40"
      >
        <span className="text-sm font-semibold text-foreground">
          Media, links and docs
        </span>
        <div className="flex items-center gap-1 text-muted-foreground transition-colors group-hover:text-foreground">
          <span className="text-xs font-medium tabular-nums">{totalCount}</span>
          <IconChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </div>
      </button>

      {/* Preview Content */}
      <div className="px-4 pt-2">
        {mediaMessages.length > 0 ? (
          <div className="grid grid-cols-3 gap-2">
            {previewMedia.map((msg, idx) => {
              const isVideo = msg.attachment?.type === "video"
              const isLastWithOverflow = idx === 2 && mediaMessages.length > 3

              return (
                <div
                  key={msg.id}
                  onClick={() => {
                    if (isLastWithOverflow) {
                      onOpenMediaView("photos")
                    } else {
                      onSelectMedia(msg)
                    }
                  }}
                  className="group/thumb relative aspect-square w-full cursor-pointer overflow-hidden rounded-lg border border-border/60 bg-muted shadow-2xs transition-all duration-150 hover:border-primary/60"
                  title={
                    isLastWithOverflow
                      ? `View all ${mediaMessages.length} photos & videos`
                      : msg.attachment?.fileName || "View media"
                  }
                >
                  {msg.attachment?.thumbnailUrl ? (
                    <img
                      src={msg.attachment.thumbnailUrl}
                      alt={msg.attachment.fileName || "Media preview"}
                      className="size-full object-cover transition-transform duration-200"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex size-full items-center justify-center text-sm text-muted-foreground">
                      {isVideo ? "🎥" : "🖼️"}
                    </div>
                  )}

                  {/* Video Play Overlay */}
                  {isVideo && !isLastWithOverflow && (
                    <div className="absolute inset-0 flex items-center justify-center bg-background/30 text-foreground">
                      <div className="flex size-5 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-xs">
                        <IconPlayerPlayFilled className="ml-0.5 size-2.5" />
                      </div>
                    </div>
                  )}

                  {/* "+N More" Overlay on 3rd Thumbnail */}
                  {isLastWithOverflow && (
                    <div className="backdrop-blur-2xs absolute inset-0 flex items-center justify-center bg-background/80 text-sm font-semibold text-foreground transition-colors hover:bg-background/70">
                      +{remainingCount}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        ) : fileMessages.length > 0 ? (
          /* Fallback preview for files if no photos */
          <button
            type="button"
            onClick={() => onOpenMediaView("files")}
            className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg border border-border/50 bg-muted/40 p-2 text-left transition-colors hover:bg-muted/70"
          >
            <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
              <IconFileText className="size-4" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-foreground">
                {fileMessages[0].attachment?.fileName || "Document"}
              </span>
              <span className="block text-xs text-muted-foreground">
                {fileMessages[0].attachment?.fileSize || "File"} • Tap to view
                all files
              </span>
            </div>
          </button>
        ) : links.length > 0 ? (
          /* Fallback preview for links if no photos/files */
          <button
            type="button"
            onClick={() => onOpenMediaView("links")}
            className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg border border-border/50 bg-muted/40 p-2 text-left transition-colors hover:bg-muted/70"
          >
            <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
              <IconLink className="size-4" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-foreground">
                {links[0].title || links[0].domain}
              </span>
              <span className="block truncate text-xs text-muted-foreground">
                {links[0].url}
              </span>
            </div>
          </button>
        ) : (
          <p className="py-1 text-xs text-muted-foreground/70">
            No media, links, or docs shared yet
          </p>
        )}
      </div>
    </div>
  )
}

export default MediaPreviewCard
