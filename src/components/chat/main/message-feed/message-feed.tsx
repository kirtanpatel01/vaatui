import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { type ChatMessage } from "@/data/mock-messages"
import { type UserProfile } from "@/data/mock-contacts"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MessageItem } from "./message-item"
import {
  MessageDateSeparator,
  type MessageDateSeparatorVariant,
} from "./message-date-separator"
import { ScrollToBottomButton } from "./scroll-to-bottom-button"
import { TypingIndicator } from "@/components/chat/ui/typing-indicator"
import { cn } from "cn"

export interface MessageFeedProps extends Omit<
  React.ComponentProps<"div">,
  "onCopy"
> {
  messages?: ChatMessage[]
  contact?: UserProfile
  showScrollbar?: boolean
  dateSeparatorVariant?: MessageDateSeparatorVariant
  stickyDateSeparator?: boolean
  searchQuery?: string
  activeSearchMessageId?: string
  onReply?: (message: ChatMessage) => void
  onCopy?: (text: string) => void
  onForward?: (message: ChatMessage) => void
  onStar?: (message: ChatMessage) => void
  onPin?: (message: ChatMessage) => void
  onDeleteMessage?: (messageId: string) => void
  onReact?: (messageId: string, emoji: string) => void
  onVotePoll?: (messageId: string, optionId: string) => void
}

export function MessageFeed({
  messages = [],
  contact,
  className,
  showScrollbar = false,
  dateSeparatorVariant = "sticky",
  stickyDateSeparator = false,
  searchQuery = "",
  activeSearchMessageId,
  onReply,
  onCopy,
  onForward,
  onStar,
  onPin,
  onDeleteMessage,
  onReact,
  onVotePoll,
  ...props
}: MessageFeedProps) {
  const bottomRef = React.useRef<HTMLDivElement>(null)
  const [isScrolledUp, setIsScrolledUp] = React.useState(false)
  const prevMessagesLengthRef = React.useRef<number>(messages.length)
  const prevChatIdRef = React.useRef<string | undefined>(contact?.id)

  // Only auto-scroll to bottom when:
  // 1. Switched to a new conversation (contact id changed)
  // 2. A brand-new message was appended (messages count increased)
  // Does NOT scroll when starring, pinning, reacting, or searching.
  React.useEffect(() => {
    const isNewContact = prevChatIdRef.current !== contact?.id
    const hasNewMessageAppended =
      messages.length > prevMessagesLengthRef.current

    if ((isNewContact || hasNewMessageAppended) && !searchQuery.trim()) {
      bottomRef.current?.scrollIntoView({
        behavior: isNewContact ? "auto" : "smooth",
      })
    }

    prevMessagesLengthRef.current = messages.length
    prevChatIdRef.current = contact?.id
  }, [messages.length, contact?.id, searchQuery])

  React.useEffect(() => {
    if (!activeSearchMessageId) return
    document
      .getElementById(`message-${activeSearchMessageId}`)
      ?.scrollIntoView({ behavior: "smooth", block: "center" })
  }, [activeSearchMessageId])

  // Group messages by date
  const groupedMessages = React.useMemo(() => {
    const groups: { date: string; items: ChatMessage[] }[] = []
    messages.forEach((msg) => {
      const lastGroup = groups[groups.length - 1]
      if (lastGroup && lastGroup.date === msg.date) {
        lastGroup.items.push(msg)
      } else {
        groups.push({ date: msg.date, items: [msg] })
      }
    })
    return groups
  }, [messages])

  const renderContent = () => (
    <div className="flex min-h-full flex-col justify-end gap-4 p-5">
      {groupedMessages.map((group, groupIdx) => (
        <div key={`${group.date}-${groupIdx}`} className="flex flex-col gap-3">
          {/* Date Separator Pill */}
          <MessageDateSeparator
            date={group.date}
            variant={dateSeparatorVariant}
            sticky={stickyDateSeparator}
          />

          {/* Messages */}
          {group.items.map((message) => (
            <div key={message.id} id={`message-${message.id}`}>
              <MessageItem
                message={message}
                contact={contact}
                searchQuery={searchQuery}
                isSearchActiveMatch={activeSearchMessageId === message.id}
                onReply={onReply}
                onCopy={onCopy}
                onForward={onForward}
                onStar={onStar}
                onPin={onPin}
                onDeleteMessage={onDeleteMessage}
                onReact={onReact}
                onVotePoll={onVotePoll}
              />
            </div>
          ))}
        </div>
      ))}

      {contact?.lastMessage?.isTyping && (
        <div className="px-2 pb-1">
          <TypingIndicator variant="dots" />
        </div>
      )}

      {/* Auto-scroll target */}
      <div ref={bottomRef} />
    </div>
  )

  return (
    <div
      className={cn(
        "relative flex min-h-0 w-full flex-1 flex-col overflow-hidden",
        className
      )}
      {...props}
    >
      {showScrollbar ? (
        <ScrollArea className="size-full min-h-0 flex-1">
          {renderContent()}
        </ScrollArea>
      ) : (
        <div
          onScroll={(e) => {
            const el = e.currentTarget
            const distanceFromBottom =
              el.scrollHeight - el.scrollTop - el.clientHeight
            setIsScrolledUp(distanceFromBottom > 120)
          }}
          className="no-scrollbar min-h-0 flex-1 overflow-y-auto scroll-smooth"
        >
          {renderContent()}
        </div>
      )}

      <AnimatePresence>
        {isScrolledUp && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.92 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-4 bottom-4 z-20"
          >
            <ScrollToBottomButton
              visible={true}
              onClick={() =>
                bottomRef.current?.scrollIntoView({ behavior: "smooth" })
              }
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default MessageFeed
