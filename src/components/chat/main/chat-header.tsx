import * as React from "react"
import { Button } from "@/components/ui/button"
import { IconInfoCircle, IconBellOff } from "@tabler/icons-react"
import { type UserProfile } from "@/data/mock-contacts"
import { type ChatMessage } from "@/data/mock-messages"
import { useChatStore } from "@/stores/chat-store"
import { ChatHeaderOptionsMenu } from "./chat-header-options-menu"
import { ChatHeaderSearch } from "./chat-header-search"
import { ChatAvatar } from "@/components/chat/ui/chat-avatar"
import { TypingIndicator } from "@/components/chat/ui/typing-indicator"
import { cn } from "cn"

export interface ChatHeaderProps extends React.ComponentProps<"div"> {
  contact?: UserProfile
  messages?: ChatMessage[]
  searchQuery?: string
  onSearchQueryChange?: (query: string) => void
  isSearchOpen?: boolean
  onToggleSearch?: (open: boolean) => void
  searchMatchCount?: number
  searchMatchIndex?: number
  onNextMatch?: () => void
  onPrevMatch?: () => void
  onToggleDetails?: () => void
  onOpenStarredModal?: () => void
  onOpenPinnedModal?: () => void
}

export function ChatHeader({
  contact,
  messages = [],
  className,
  searchQuery = "",
  onSearchQueryChange,
  isSearchOpen = false,
  onToggleSearch,
  searchMatchCount = 0,
  searchMatchIndex = 0,
  onNextMatch,
  onPrevMatch,
  onToggleDetails,
  onOpenStarredModal,
  onOpenPinnedModal,
  ...props
}: ChatHeaderProps) {
  const chatDetailsOpen = useChatStore((s) => s.chatDetailsOpen)
  const setChatDetailsOpen = useChatStore((s) => s.setChatDetailsOpen)
  const toggleMute = useChatStore((s) => s.toggleMute)
  const toggleBlock = useChatStore((s) => s.toggleBlock)
  const clearMessages = useChatStore((s) => s.clearMessages)
  const isBlocked = useChatStore((s) =>
    contact ? s.blockedContactIds.has(contact.id) : false
  )
  const isMuted = Boolean(contact?.isMuted)

  if (!contact) {
    return (
      <header
        className={cn(
          "flex h-16 w-full shrink-0 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-xs select-none",
          className
        )}
        {...props}
      >
        <span className="text-sm text-muted-foreground">
          Select a conversation
        </span>
      </header>
    )
  }

  const handleToggle = () => {
    if (onToggleDetails) {
      onToggleDetails()
    } else {
      setChatDetailsOpen((prev) => !prev)
    }
  }

  return (
    <header
      className={cn(
        "relative flex h-16 w-full shrink-0 items-center justify-between overflow-hidden border-b bg-background/80 px-5 backdrop-blur-xs select-none",
        className
      )}
      {...props}
    >
      {/* Left: Contact Avatar & Info */}
      <div
        onClick={handleToggle}
        className="flex min-w-0 cursor-pointer items-center gap-3 transition-opacity hover:opacity-90"
      >
        <ChatAvatar contact={contact} size="default" />

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h2 className="truncate text-sm leading-tight font-semibold text-foreground">
              {contact.name}
            </h2>
            {isMuted && (
              <IconBellOff
                className="size-3.5 shrink-0 text-muted-foreground/70"
                title="Muted"
              />
            )}
          </div>
          <div className="mt-0.5 flex items-center gap-1.5">
            {contact.lastMessage.isTyping ? (
              <TypingIndicator variant="full" />
            ) : (
              <>
                {contact.isOnline && (
                  <span className="inline-block size-2 shrink-0 rounded-full bg-online" />
                )}
                <p className="truncate text-xs leading-none text-muted-foreground">
                  {contact.isOnline ? "Online" : "Last seen recently"}
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Right: Actions & Expanding Motion Search Bar */}
      <div className="flex shrink-0 items-center gap-1 text-muted-foreground">
        <ChatHeaderSearch
          isSearchOpen={isSearchOpen}
          onToggleSearch={onToggleSearch}
          searchQuery={searchQuery}
          onSearchQueryChange={onSearchQueryChange}
          searchMatchCount={searchMatchCount}
          searchMatchIndex={searchMatchIndex}
          onNextMatch={onNextMatch}
          onPrevMatch={onPrevMatch}
        />

        <Button
          variant="ghost"
          size="icon-sm"
          onClick={handleToggle}
          className={cn(
            "transition-colors hover:text-foreground",
            chatDetailsOpen
              ? "bg-secondary text-primary"
              : "text-muted-foreground"
          )}
          aria-label="Contact information"
        >
          <IconInfoCircle className="size-4.5" />
        </Button>

        {/* Conversation Options Dropdown Menu */}
        <ChatHeaderOptionsMenu
          contact={contact}
          messages={messages}
          isMuted={isMuted}
          isBlocked={isBlocked}
          starredCount={messages.filter((m) => m.isStarred).length}
          pinnedCount={messages.filter((m) => m.isPinned).length}
          onToggleMute={() => toggleMute(contact.id)}
          onToggleBlock={() => toggleBlock(contact.id)}
          onClearMessages={() => clearMessages(contact.id)}
          onOpenStarredModal={() => onOpenStarredModal?.()}
          onOpenPinnedModal={() => onOpenPinnedModal?.()}
        />
      </div>
    </header>
  )
}

export default ChatHeader
