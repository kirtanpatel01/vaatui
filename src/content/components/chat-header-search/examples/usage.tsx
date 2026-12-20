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
    const safeIndex =
      matchingIds.length > 0 ? matchIndex % matchingIds.length : 0

    return (
      <div className="flex h-[480px] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-border/60 bg-background">
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border/40 px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-3">
            <ChatAvatar contact={contact} size="sm" />
            <div className="min-w-0">
              <p className="truncate text-sm leading-tight font-semibold">
                {contact.name}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                Last seen recently
              </p>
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
