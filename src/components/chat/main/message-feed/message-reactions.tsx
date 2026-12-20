import * as React from "react"
import { motion } from "motion/react"
import data from "@emoji-mart/data"
import Picker from "@emoji-mart/react"
import { IconMoodPlus } from "@tabler/icons-react"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { type MessageReaction } from "@/data/mock-messages"
import { type UserProfile } from "@/data/mock-contacts"
import { cn } from "cn"

const FALLBACK_REACTORS = [
  "Aarav Mehta",
  "Priya Sharma",
  "Rohan Deshmukh",
  "Ananya Iyer",
  "Vikram Patel",
]

export interface MessageReactionsProps {
  reactions?: MessageReaction[]
  isSentByMe: boolean
  contact?: UserProfile
  className?: string
  onReactionClick?: (emoji: string) => void
}

export function MessageReactions({
  reactions,
  isSentByMe,
  contact,
  className,
  onReactionClick,
}: MessageReactionsProps) {
  const [open, setOpen] = React.useState(false)
  const [showPicker, setShowPicker] = React.useState(false)
  const [isDark, setIsDark] = React.useState(false)

  React.useEffect(() => {
    const checkDark = () => {
      setIsDark(document.documentElement.classList.contains("dark"))
    }
    checkDark()
    const observer = new MutationObserver(checkDark)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })
    return () => observer.disconnect()
  }, [])

  React.useEffect(() => {
    if (!open) setShowPicker(false)
  }, [open])

  if (!reactions || reactions.length === 0) return null

  const totalCount = reactions.reduce((sum, r) => sum + r.count, 0)
  const isSingle = totalCount <= 1 && reactions.length === 1

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 500, damping: 32 }}
      className={cn(
        "absolute -bottom-3 z-10 flex items-center select-none",
        isSentByMe ? "right-2" : "left-2",
        className
      )}
    >
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <button
              type="button"
              className={cn(
                "flex cursor-pointer items-center justify-center rounded-full bg-background shadow-sm transition-all duration-100 select-none hover:bg-accent active:scale-[0.97]",
                isSingle ? "size-6" : "h-6 gap-1 px-2"
              )}
              aria-label="View reactions"
            />
          }
        >
          <span className="flex items-center -space-x-0.5 text-xs leading-none">
            {reactions.slice(0, 3).map((r) => (
              <span key={r.emoji}>{r.emoji}</span>
            ))}
          </span>
          {totalCount > 1 && (
            <span className="text-xs leading-none font-medium text-muted-foreground tabular-nums">
              {totalCount}
            </span>
          )}
        </PopoverTrigger>

        <PopoverContent
          side="top"
          align={isSentByMe ? "end" : "start"}
          sideOffset={8}
          className={cn(
            "overflow-hidden rounded-2xl p-0 select-none",
            showPicker
              ? "w-auto border-0 bg-transparent shadow-2xl"
              : "w-72 border border-border/60 bg-popover shadow-xl"
          )}
        >
          {showPicker ? (
            <div className="overflow-hidden">
              <Picker
                data={data}
                onEmojiSelect={(emoji: { native: string }) => {
                  setShowPicker(false)
                  setOpen(false)
                  if (emoji.native) onReactionClick?.(emoji.native)
                }}
                set="native"
                theme={isDark ? "dark" : "light"}
                previewPosition="none"
                skinTonePosition="none"
                perLine={8}
              />
            </div>
          ) : (
            <div className="flex flex-col">
              {/* Header */}
              <div className="px-3.5 pt-3 pb-2">
                <p className="text-xs font-medium text-muted-foreground">
                  {totalCount} {totalCount === 1 ? "reaction" : "reactions"}
                </p>

                {/* Top bar: Add reaction + reaction pills */}
                <div className="mt-2 no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
                  <button
                    type="button"
                    onClick={() => setShowPicker(true)}
                    className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-secondary text-muted-foreground transition-colors hover:bg-secondary/80 hover:text-foreground"
                    aria-label="Add reaction"
                    title="Add reaction"
                  >
                    <IconMoodPlus className="size-4" />
                  </button>

                  {reactions.map((r) => (
                    <button
                      key={r.emoji}
                      type="button"
                      onClick={() => onReactionClick?.(r.emoji)}
                      className={cn(
                        "flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded-full px-2.5 text-xs font-medium transition-colors",
                        r.hasReacted
                          ? "bg-primary/15 text-primary"
                          : "bg-secondary text-foreground hover:bg-secondary/80"
                      )}
                    >
                      <span>{r.emoji}</span>
                      <span className="tabular-nums">{r.count}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Scrollable list of reactors */}
              <div className="no-scrollbar max-h-52 overflow-y-auto border-t border-border/40">
                <div className="space-y-0.5 p-1.5">
                  {reactions.flatMap((r) => {
                    const rows: React.ReactNode[] = []
                    const isDirect = contact?.type !== "group"
                    const showAsYou = r.hasReacted || (isDirect && !isSentByMe)

                    if (showAsYou) {
                      rows.push(
                        <button
                          key={`${r.emoji}-you`}
                          type="button"
                          onClick={() => onReactionClick?.(r.emoji)}
                          className="flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-left transition-colors hover:bg-muted/60"
                        >
                          <div className="min-w-0">
                            <p className="text-xs leading-tight font-medium text-foreground">
                              You
                            </p>
                            <p className="mt-0.5 text-xs leading-tight text-muted-foreground">
                              Click to remove
                            </p>
                          </div>
                          <span className="shrink-0 text-base leading-none">
                            {r.emoji}
                          </span>
                        </button>
                      )
                    }
                    const otherCount = Math.max(
                      0,
                      r.count - (showAsYou ? 1 : 0)
                    )
                    const groupNames =
                      contact?.members?.map((m) => m.name) ?? FALLBACK_REACTORS
                    for (let i = 0; i < otherCount; i++) {
                      const reactorName =
                        contact?.type === "group"
                          ? groupNames[i % groupNames.length]
                          : (contact?.name ??
                            FALLBACK_REACTORS[i % FALLBACK_REACTORS.length])
                      rows.push(
                        <div
                          key={`${r.emoji}-other-${i}`}
                          className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left"
                        >
                          <p className="truncate text-xs leading-tight font-medium text-foreground">
                            {reactorName}
                          </p>
                          <span className="shrink-0 text-base leading-none">
                            {r.emoji}
                          </span>
                        </div>
                      )
                    }
                    return rows
                  })}
                </div>
              </div>
            </div>
          )}
        </PopoverContent>
      </Popover>
    </motion.div>
  )
}

export default MessageReactions
