# Chat Header

Active conversation top bar with participant avatar, online status, search bar, and options menu.

## Installation

### CLI

```bash
npx shadcn@latest add kirtanpatel01/vaatui/chat-header
```

### Manual

1. Install the following dependencies:

```bash
npm install @tabler/icons-react cn
```

Copy `components/chat/main/chat-header.tsx` into your project:

```tsx
import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  IconInfoCircle,
  IconBellOff,
} from "@tabler/icons-react"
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
  const isBlocked = useChatStore((s) => contact ? s.blockedContactIds.has(contact.id) : false)
  const isMuted = Boolean(contact?.isMuted)

  if (!contact) {
    return (
      <header
        className={cn(
          "flex h-16 w-full items-center justify-between border-b px-4 shrink-0 bg-background/80 backdrop-blur-xs select-none",
          className
        )}
        {...props}
      >
        <span className="text-sm text-muted-foreground">Select a conversation</span>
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
        "relative flex h-16 w-full items-center justify-between border-b px-5 shrink-0 bg-background/80 backdrop-blur-xs select-none overflow-hidden",
        className
      )}
      {...props}
    >
      {/* Left: Contact Avatar & Info */}
      <div
        onClick={handleToggle}
        className="flex items-center gap-3 min-w-0 cursor-pointer hover:opacity-90 transition-opacity"
      >
        <ChatAvatar contact={contact} size="default" />

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h2 className="text-sm font-semibold text-foreground truncate leading-tight">
              {contact.name}
            </h2>
            {isMuted && (
              <IconBellOff className="size-3.5 text-muted-foreground/70 shrink-0" title="Muted" />
            )}
          </div>
          <div className="flex items-center gap-1.5 mt-0.5">
            {contact.lastMessage.isTyping ? (
              <TypingIndicator variant="full" />
            ) : (
              <>
                {contact.isOnline && (
                  <span className="size-2 rounded-full bg-online inline-block shrink-0" />
                )}
                <p className="text-xs text-muted-foreground truncate leading-none">
                  {contact.isOnline ? "Online" : "Last seen recently"}
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Right: Actions & Expanding Motion Search Bar */}
      <div className="flex items-center gap-1 shrink-0 text-muted-foreground">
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
            "hover:text-foreground transition-colors",
            chatDetailsOpen ? "text-primary bg-secondary" : "text-muted-foreground"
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
```

## Usage

```tsx
import { ChatHeader } from "@/components/chat/main/chat-header"
import { MOCK_CONTACTS } from "@/data/mock-contacts"
import { MOCK_MESSAGES } from "@/data/mock-messages"

const mockContact = MOCK_CONTACTS[1]
const mockMessages = MOCK_MESSAGES["chat_2"] ?? []

export default function ChatHeaderExample() {
  return (
    <div className="w-full max-w-2xl rounded-xl border border-border/60 overflow-hidden shadow-xs">
            <ChatHeader contact={mockContact} messages={mockMessages} />
          </div>
  )
}
```

## API Reference

### ChatHeader

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `contact` | `UserProfile \| undefined` | - | Optional contact prop. |
| `messages` | `ChatMessage[] \| undefined` | `[]` | Optional messages prop. |
| `searchQuery` | `string \| undefined` | `""` | Optional searchQuery prop. |
| `onSearchQueryChange` | `(query: string) => void \| undefined` | - | Optional onSearchQueryChange prop. |
| `isSearchOpen` | `boolean \| undefined` | `false` | Optional isSearchOpen prop. |
| `onToggleSearch` | `(open: boolean) => void \| undefined` | - | Optional onToggleSearch prop. |
| `searchMatchCount` | `number \| undefined` | `0` | Optional searchMatchCount prop. |
| `searchMatchIndex` | `number \| undefined` | `0` | Optional searchMatchIndex prop. |
| `onNextMatch` | `() => void \| undefined` | - | Optional onNextMatch prop. |
| `onPrevMatch` | `() => void \| undefined` | - | Optional onPrevMatch prop. |
| `onToggleDetails` | `() => void \| undefined` | - | Optional onToggleDetails prop. |
| `onOpenStarredModal` | `() => void \| undefined` | - | Optional onOpenStarredModal prop. |
| `onOpenPinnedModal` | `() => void \| undefined` | - | Optional onOpenPinnedModal prop. |
