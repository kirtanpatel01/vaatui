import * as React from "react"
import { type ChatMessage } from "@/data/mock-messages"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import {
  IconStar,
  IconPin,
  IconSearch,
  IconX,
  IconArrowRight,
  IconCalendar,
  IconCheck,
  IconTrash,
  IconShare,
  IconChecks,
} from "@tabler/icons-react"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { toast } from "@/components/ui/toast"
import { cn } from "cn"

export interface SavedMessagesMenuItemProps extends React.ComponentProps<
  typeof DropdownMenuItem
> {
  count?: number
}

export const StarredMessagesMenuItem = React.forwardRef<
  HTMLDivElement,
  SavedMessagesMenuItemProps
>(({ count = 0, className, ...props }, ref) => (
  <DropdownMenuItem
    ref={ref}
    className={cn("cursor-pointer", className)}
    {...props}
  >
    <IconStar className="size-4 text-starred" />
    <span className="flex-1">Starred messages</span>
    {count > 0 && (
      <span className="rounded-full bg-muted px-1.5 py-0.5 text-sm text-muted-foreground tabular-nums">
        {count}
      </span>
    )}
  </DropdownMenuItem>
))
StarredMessagesMenuItem.displayName = "StarredMessagesMenuItem"

export const PinnedMessagesMenuItem = React.forwardRef<
  HTMLDivElement,
  SavedMessagesMenuItemProps
>(({ count = 0, className, ...props }, ref) => (
  <DropdownMenuItem
    ref={ref}
    className={cn("cursor-pointer", className)}
    {...props}
  >
    <IconPin className="size-4 text-primary" />
    <span className="flex-1">Pinned messages</span>
    {count > 0 && (
      <span className="rounded-full bg-muted px-1.5 py-0.5 text-sm text-muted-foreground tabular-nums">
        {count}
      </span>
    )}
  </DropdownMenuItem>
))
PinnedMessagesMenuItem.displayName = "PinnedMessagesMenuItem"

export interface SavedMessagesSheetProps {
  type: "starred" | "pinned"
  messages: ChatMessage[]
  open: boolean
  onOpenChange: (open: boolean) => void
  onJumpToMessage: (messageId: string) => void
  onToggleStatus: (messageId: string) => void
  onBulkUnset?: (messageIds: string[]) => void
  onBulkDelete?: (messageIds: string[]) => void
  onBulkForward?: (messages: ChatMessage[]) => void
}

const BATCH_SIZE = 25

export function SavedMessagesSheet({
  type,
  messages,
  open,
  onOpenChange,
  onJumpToMessage,
  onToggleStatus,
  onBulkUnset,
  onBulkDelete,
  onBulkForward,
}: SavedMessagesSheetProps) {
  const [filterQuery, setFilterQuery] = React.useState("")
  const [visibleCount, setVisibleCount] = React.useState(BATCH_SIZE)
  const [isSelectMode, setIsSelectMode] = React.useState(false)
  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(new Set())
  const scrollContainerRef = React.useRef<HTMLDivElement>(null)

  const isStarred = type === "starred"
  const title = isStarred ? "Starred messages" : "Pinned messages"

  // Reset state when opened or type changes
  React.useEffect(() => {
    if (open) {
      setFilterQuery("")
      setVisibleCount(BATCH_SIZE)
      setIsSelectMode(false)
      setSelectedIds(new Set())
    }
  }, [open, type])

  // Filter messages by text or sender
  const filteredMessages = React.useMemo(() => {
    const q = filterQuery.trim().toLowerCase()
    if (!q) return messages
    return messages.filter((m) => {
      const matchText = m.text?.toLowerCase().includes(q)
      const matchSender = m.senderName?.toLowerCase().includes(q)
      return matchText || matchSender
    })
  }, [messages, filterQuery])

  // Slice for progressive rendering
  const renderedMessages = React.useMemo(() => {
    return filteredMessages.slice(0, visibleCount)
  }, [filteredMessages, visibleCount])

  // Progressive infinite scroll loader
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget
    if (scrollHeight - scrollTop - clientHeight < 150) {
      if (visibleCount < filteredMessages.length) {
        setVisibleCount((prev) =>
          Math.min(prev + BATCH_SIZE, filteredMessages.length)
        )
      }
    }
  }

  const toggleSelectAll = () => {
    if (selectedIds.size === filteredMessages.length) {
      setSelectedIds(new Set())
    } else {
      setSelectedIds(new Set(filteredMessages.map((m) => m.id)))
    }
  }

  const toggleSelectOne = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const handleBulkUnset = () => {
    if (selectedIds.size === 0) return
    const ids = Array.from(selectedIds)
    if (onBulkUnset) {
      onBulkUnset(ids)
    } else {
      ids.forEach((id) => onToggleStatus(id))
    }
    toast.add({
      title: isStarred
        ? `Unstarred ${ids.length} messages`
        : `Unpinned ${ids.length} messages`,
      type: "success",
    })
    setSelectedIds(new Set())
    setIsSelectMode(false)
  }

  const handleBulkDelete = () => {
    if (selectedIds.size === 0) return
    const ids = Array.from(selectedIds)
    onBulkDelete?.(ids)
    toast.add({
      title: `Deleted ${ids.length} messages`,
      type: "success",
    })
    setSelectedIds(new Set())
    setIsSelectMode(false)
  }

  const handleBulkForward = () => {
    if (selectedIds.size === 0) return
    const selectedMsgs = messages.filter((m) => selectedIds.has(m.id))
    onBulkForward?.(selectedMsgs)
    onOpenChange(false)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex h-full w-full flex-col p-0 sm:max-w-md"
      >
        {/* Header */}
        <SheetHeader className="shrink-0 border-b p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              {isStarred ? (
                <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-starred/10 text-starred">
                  <IconStar className="size-4.5 fill-starred" />
                </div>
              ) : (
                <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <IconPin className="size-4.5" />
                </div>
              )}
              <div>
                <SheetTitle className="text-sm font-semibold">
                  {title}
                </SheetTitle>
                <p className="text-sm text-muted-foreground">
                  {messages.length}{" "}
                  {messages.length === 1 ? "message" : "messages"}
                </p>
              </div>
            </div>

            {/* Select Toggle Button */}
            {messages.length > 0 && (
              <Button
                variant={isSelectMode ? "secondary" : "ghost"}
                size="sm"
                onClick={() => {
                  setIsSelectMode(!isSelectMode)
                  setSelectedIds(new Set())
                }}
                className="mr-6 h-7 cursor-pointer px-2.5 text-sm"
              >
                {isSelectMode ? "Cancel" : "Select"}
              </Button>
            )}
          </div>

          {/* Quick Search Bar for Large Archives */}
          {messages.length > 5 && !isSelectMode && (
            <div className="relative mt-2">
              <IconSearch className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={filterQuery}
                onChange={(e) => {
                  setFilterQuery(e.target.value)
                  setVisibleCount(BATCH_SIZE)
                }}
                placeholder={`Search ${isStarred ? "starred" : "pinned"} messages...`}
                className="h-8 w-full rounded-lg border border-border/70 bg-background pr-7 pl-8 text-sm text-foreground transition-colors placeholder:text-muted-foreground focus:border-primary/60 focus:outline-hidden"
              />
              {filterQuery && (
                <button
                  type="button"
                  onClick={() => setFilterQuery("")}
                  className="absolute top-1/2 right-2 -translate-y-1/2 p-0.5 text-muted-foreground hover:text-foreground"
                >
                  <IconX className="size-3" />
                </button>
              )}
            </div>
          )}

          {/* Selection Bar when in select mode */}
          {isSelectMode && (
            <div className="flex items-center justify-between pt-2 text-sm">
              <span className="font-medium text-muted-foreground">
                {selectedIds.size} of {filteredMessages.length} selected
              </span>
              <button
                type="button"
                onClick={toggleSelectAll}
                className="inline-flex cursor-pointer items-center gap-1 font-medium text-primary hover:underline"
              >
                <IconChecks className="size-3.5" />
                {selectedIds.size === filteredMessages.length
                  ? "Deselect all"
                  : "Select all"}
              </button>
            </div>
          )}
        </SheetHeader>

        {/* Scrollable Message List */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="no-scrollbar flex-1 space-y-2.5 overflow-y-auto p-4"
        >
          {filteredMessages.length === 0 ? (
            <div className="py-20 text-center text-sm text-muted-foreground">
              {filterQuery
                ? "No matching messages found."
                : `No ${isStarred ? "starred" : "pinned"} messages in this conversation.`}
            </div>
          ) : (
            renderedMessages.map((msg) => {
              const isSelected = selectedIds.has(msg.id)

              return (
                <div
                  key={msg.id}
                  onClick={() => {
                    if (isSelectMode) {
                      toggleSelectOne(msg.id)
                    } else {
                      onJumpToMessage(msg.id)
                      onOpenChange(false)
                    }
                  }}
                  className={cn(
                    "group relative flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-all select-none",
                    isSelected
                      ? "border-primary/60 bg-primary/5 ring-1 ring-primary/30"
                      : "border-border/70 bg-card hover:border-border hover:bg-accent/40"
                  )}
                >
                  {/* Select Checkbox Indicator */}
                  {isSelectMode && (
                    <div
                      className={cn(
                        "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors",
                        isSelected
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-muted-foreground/40 bg-background"
                      )}
                    >
                      {isSelected && (
                        <IconCheck className="size-3.5 stroke-[2.5]" />
                      )}
                    </div>
                  )}

                  <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="truncate font-medium text-foreground">
                        {msg.isSentByMe ? "You" : msg.senderName}
                      </span>
                      <div className="flex shrink-0 items-center gap-1.5 text-sm text-muted-foreground">
                        <IconCalendar className="size-3" />
                        <span>{msg.date}</span>
                        <span>•</span>
                        <span>{msg.timestamp}</span>
                      </div>
                    </div>

                    <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {msg.text ||
                        (msg.attachment ? `[${msg.attachment.type}]` : "")}
                    </p>

                    {!isSelectMode && (
                      <div className="mt-1 flex items-center justify-between border-t border-border/40 pt-1 text-sm">
                        <span className="inline-flex items-center gap-1 font-medium text-primary group-hover:underline">
                          Jump to message
                          <IconArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                        </span>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            onToggleStatus(msg.id)
                          }}
                          className="cursor-pointer text-sm text-muted-foreground transition-colors hover:text-destructive"
                        >
                          {isStarred ? "Unstar" : "Unpin"}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )
            })
          )}

          {/* Progressive batch indicator if more items remain */}
          {visibleCount < filteredMessages.length && (
            <div className="py-2 text-center text-sm text-muted-foreground">
              Showing {visibleCount} of {filteredMessages.length} messages...
            </div>
          )}
        </div>

        {/* Bulk Action Footer in Select Mode */}
        {isSelectMode && (
          <div className="flex shrink-0 animate-in items-center justify-between gap-2 border-t bg-muted/30 p-3 duration-150 slide-in-from-bottom-2">
            <span className="ml-1 text-sm font-medium text-foreground">
              {selectedIds.size} selected
            </span>

            <div className="flex items-center gap-1.5">
              {/* Bulk Forward */}
              <Button
                variant="outline"
                size="sm"
                disabled={selectedIds.size === 0}
                onClick={handleBulkForward}
                className="h-8 cursor-pointer gap-1.5 text-sm"
              >
                <IconShare className="size-3.5" />
                <span>Forward</span>
              </Button>

              {/* Bulk Unstar / Unpin */}
              <Button
                variant="outline"
                size="sm"
                disabled={selectedIds.size === 0}
                onClick={handleBulkUnset}
                className="h-8 cursor-pointer gap-1.5 text-sm"
              >
                {isStarred ? (
                  <IconStar className="size-3.5" />
                ) : (
                  <IconPin className="size-3.5" />
                )}
                <span>{isStarred ? "Unstar" : "Unpin"}</span>
              </Button>

              {/* Bulk Delete */}
              <Button
                variant="destructive"
                size="sm"
                disabled={selectedIds.size === 0}
                onClick={handleBulkDelete}
                className="h-8 cursor-pointer gap-1.5 text-sm"
              >
                <IconTrash className="size-3.5" />
                <span>Delete</span>
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}

export default SavedMessagesSheet
