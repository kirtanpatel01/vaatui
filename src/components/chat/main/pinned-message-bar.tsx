import * as React from "react"
import { motion } from "motion/react"
import { type ChatMessage } from "@/data/mock-messages"
import { IconPin, IconX, IconChevronRight } from "@tabler/icons-react"
import { cn } from "cn"

export interface PinnedMessageBarProps {
  pinnedMessages: ChatMessage[]
  onJumpToMessage: (messageId: string) => void
  onUnpin?: (messageId: string) => void
  className?: string
}

export function PinnedMessageBar({
  pinnedMessages,
  onJumpToMessage,
  onUnpin,
  className,
}: PinnedMessageBarProps) {
  const [currentIndex, setCurrentIndex] = React.useState(0)

  // Keep index in bounds if pinned messages change
  React.useEffect(() => {
    if (currentIndex >= pinnedMessages.length) {
      setCurrentIndex(Math.max(0, pinnedMessages.length - 1))
    }
  }, [pinnedMessages.length, currentIndex])

  if (!pinnedMessages || pinnedMessages.length === 0) return null

  const currentMsg = pinnedMessages[currentIndex] || pinnedMessages[0]
  const totalCount = pinnedMessages.length

  const handleNextPin = (e: React.MouseEvent) => {
    e.stopPropagation()
    setCurrentIndex((prev) => (prev + 1) % totalCount)
  }

  const getPreviewText = (msg: ChatMessage) => {
    if (msg.text) return msg.text
    if (msg.attachment?.type === "photo") return "Photo"
    if (msg.attachment?.type === "audio") return "Voice note"
    if (msg.attachment?.type === "file")
      return msg.attachment.fileName || "File document"
    return "Message"
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
      onClick={() => onJumpToMessage(currentMsg.id)}
      className={cn(
        "relative z-20 flex h-9 w-full cursor-pointer items-center justify-between border-b border-border/50 bg-background/95 px-3.5 text-xs backdrop-blur-md transition-all select-none hover:bg-muted/40",
        className
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2.5">
        {/* Vertical Pin icon (upright, 0deg) */}
        <IconPin className="size-3.5 shrink-0 stroke-[2] text-muted-foreground" />

        {/* Only the message text/content */}
        <p className="min-w-0 flex-1 truncate text-xs font-normal text-foreground/90">
          {getPreviewText(currentMsg)}
        </p>

        {/* Counter indicator if multiple pins */}
        {totalCount > 1 && (
          <span className="shrink-0 text-xs font-medium text-muted-foreground tabular-nums">
            {currentIndex + 1}/{totalCount}
          </span>
        )}
      </div>

      {/* Right controls */}
      <div className="ml-2 flex shrink-0 items-center gap-1">
        {totalCount > 1 && (
          <button
            type="button"
            onClick={handleNextPin}
            className="flex size-5 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            title="Next pinned message"
          >
            <IconChevronRight className="size-3.5" />
          </button>
        )}

        {onUnpin && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onUnpin(currentMsg.id)
            }}
            className="flex size-5 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            title="Unpin message"
          >
            <IconX className="size-3" />
          </button>
        )}
      </div>
    </motion.div>
  )
}

export default PinnedMessageBar
