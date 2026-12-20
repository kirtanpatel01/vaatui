# Header Search

Animated expanding search bar with match counter (`x/y`) and previous/next navigation.

## Installation

### CLI

```bash
npx shadcn@latest add kirtanpatel01/vaatui/chat-header-search
```

### Manual

1. Install the following dependencies:

```bash
npm install motion @tabler/icons-react cn
```

Copy `components/chat/main/chat-header-search.tsx` into your project:

```tsx
import * as React from "react"
import { motion } from "motion/react"
import {
  IconSearch,
  IconX,
  IconChevronUp,
  IconChevronDown,
} from "@tabler/icons-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { cn } from "cn"

export interface ChatHeaderSearchProps {
  isSearchOpen: boolean
  onToggleSearch?: (open: boolean) => void
  searchQuery: string
  onSearchQueryChange?: (query: string) => void
  searchMatchCount?: number
  searchMatchIndex?: number
  onNextMatch?: () => void
  onPrevMatch?: () => void
  className?: string
}

export function ChatHeaderSearch({
  isSearchOpen,
  onToggleSearch,
  searchQuery,
  onSearchQueryChange,
  searchMatchCount = 0,
  searchMatchIndex = 0,
  onNextMatch,
  onPrevMatch,
  className,
}: ChatHeaderSearchProps) {
  const searchInputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    if (isSearchOpen) {
      const timer = setTimeout(() => {
        searchInputRef.current?.focus()
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [isSearchOpen])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      onToggleSearch?.(false)
      onSearchQueryChange?.("")
    } else if (e.key === "Enter") {
      if (e.shiftKey) {
        onPrevMatch?.()
      } else {
        onNextMatch?.()
      }
    }
  }

  return (
    <motion.div
      initial={false}
      animate={{
        width: isSearchOpen ? 240 : 36,
      }}
      transition={{ type: "spring", stiffness: 450, damping: 30 }}
      className={cn(
        "relative flex h-9 items-center overflow-hidden rounded-full border transition-colors",
        isSearchOpen
          ? "border-border bg-secondary/80 shadow-xs"
          : "border-transparent bg-transparent hover:bg-muted/60",
        className
      )}
    >
      {/* Search trigger icon button */}
      <button
        type="button"
        onClick={() => {
          if (!isSearchOpen) {
            onToggleSearch?.(true)
          }
        }}
        className="flex size-9 shrink-0 items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        aria-label="Search conversation messages"
      >
        <IconSearch className="size-4.5" />
      </button>

      {/* Search input field visible only when open */}
      <InputGroup
        className={cn(
          "flex-1 min-w-0 border-0 bg-transparent shadow-none h-9 pr-1.5 transition-opacity duration-150 has-[[data-slot=input-group-control]:focus-visible]:ring-0 has-[[data-slot=input-group-control]:focus-visible]:border-transparent",
          isSearchOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
      >
        <InputGroupInput
          ref={searchInputRef}
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchQueryChange?.(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search messages..."
          tabIndex={isSearchOpen ? 0 : -1}
          className="h-9 px-0 text-sm"
        />

        {/* Match Counter & Next/Prev when there are results */}
        {searchQuery.trim().length > 0 && (
          <InputGroupAddon align="inline-end" className="gap-0.5 pr-0.5 text-sm font-medium select-none">
            {searchMatchCount > 0 ? (
              <>
                <span className="tabular-nums mr-0.5">
                  {searchMatchIndex + 1}/{searchMatchCount}
                </span>
                <button
                  type="button"
                  onClick={onPrevMatch}
                  className="p-0.5 hover:text-foreground transition-colors rounded-sm cursor-pointer"
                  title="Previous match (Shift+Enter)"
                >
                  <IconChevronUp className="size-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onNextMatch}
                  className="p-0.5 hover:text-foreground transition-colors rounded-sm cursor-pointer"
                  title="Next match (Enter)"
                >
                  <IconChevronDown className="size-3.5" />
                </button>
              </>
            ) : (
              <span className="text-muted-foreground/80">0</span>
            )}
          </InputGroupAddon>
        )}

        {/* Close / Clear Search Button */}
        <button
          type="button"
          onClick={() => {
            if (searchQuery) {
              onSearchQueryChange?.("")
            } else {
              onToggleSearch?.(false)
            }
          }}
          className="p-0.5 text-muted-foreground hover:text-foreground transition-colors rounded-sm shrink-0 cursor-pointer"
          title={searchQuery ? "Clear search" : "Close search"}
        >
          <IconX className="size-3.5" />
        </button>
      </InputGroup>
    </motion.div>
  )
}

export default ChatHeaderSearch
```

## Usage

```tsx
import * as React from "react"
import { ChatHeaderSearch } from "@/components/chat/main/chat-header-search"
import { MessageFeed } from "@/components/chat/main/message-feed/message-feed"
import { ChatAvatar } from "@/components/chat/ui/chat-avatar"
import { MOCK_CONTACTS } from "@/data/mock-contacts"
import { MOCK_MESSAGES } from "@/data/mock-messages"

const mockMessages = MOCK_MESSAGES["chat_2"] ?? []

export default function ChatHeaderSearchExample() {
  const ChatHeaderSearchDemo = () => {
          const [isOpen, setIsOpen] = React.useState(true)
          const [query, setQuery] = React.useState("he")
          const [matchIndex, setMatchIndex] = React.useState(0)
          const contact = MOCK_CONTACTS[0]
          const messages = mockMessages
          const matchingIds = React.useMemo(() => {
            const q = query.trim().toLowerCase()
            if (!q) return []
            return messages
              .filter((m) => m.text?.toLowerCase().includes(q))
              .map((m) => m.id)
          }, [query, messages])
          const safeIndex = matchingIds.length > 0 ? matchIndex % matchingIds.length : 0
  
          return (
            <div className="flex flex-col w-full max-w-2xl h-[480px] rounded-xl border border-border/60 bg-background overflow-hidden">
              <div className="flex items-center justify-between gap-3 border-b border-border/40 px-4 py-2.5 shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <ChatAvatar contact={contact} size="sm" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold leading-tight truncate">{contact.name}</p>
                    <p className="text-xs text-muted-foreground truncate">Last seen recently</p>
                  </div>
                </div>
                <ChatHeaderSearch
                  isSearchOpen={isOpen}
                  onToggleSearch={setIsOpen}
                  searchQuery={query}
                  onSearchQueryChange={(q) => {
                    setQuery(q)
                    setMatchIndex(0)
                  }}
                  searchMatchCount={matchingIds.length}
                  searchMatchIndex={safeIndex}
                  onNextMatch={() =>
                    setMatchIndex((i) =>
                      matchingIds.length ? (i + 1) % matchingIds.length : 0
                    )
                  }
                  onPrevMatch={() =>
                    setMatchIndex((i) =>
                      matchingIds.length
                        ? (i - 1 + matchingIds.length) % matchingIds.length
                        : 0
                    )
                  }
                />
              </div>
              <MessageFeed
                contact={contact}
                messages={messages}
                searchQuery={query}
                activeSearchMessageId={matchingIds[safeIndex]}
              />
            </div>
          )
        }
        return <ChatHeaderSearchDemo />
}
```

## API Reference

### ChatHeaderSearch

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isSearchOpen` | `boolean` | - | Required isSearchOpen prop. |
| `onToggleSearch` | `(open: boolean) => void \| undefined` | - | Optional onToggleSearch prop. |
| `searchQuery` | `string` | - | Required searchQuery prop. |
| `onSearchQueryChange` | `(query: string) => void \| undefined` | - | Optional onSearchQueryChange prop. |
| `searchMatchCount` | `number \| undefined` | `0` | Optional searchMatchCount prop. |
| `searchMatchIndex` | `number \| undefined` | `0` | Optional searchMatchIndex prop. |
| `onNextMatch` | `() => void \| undefined` | - | Optional onNextMatch prop. |
| `onPrevMatch` | `() => void \| undefined` | - | Optional onPrevMatch prop. |
| `className` | `string \| undefined` | - | Optional className prop. |
