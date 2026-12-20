import * as React from "react"
import { MessageReactions } from "@/components/chat/main/message-feed/message-reactions"
import { MOCK_CONTACTS } from "@/data/mock-contacts"

export default function MessageReactionsExample() {
  const MessageReactionsDemo = () => {
    const [reactions, setReactions] = React.useState([
      { emoji: "❤️", count: 4, hasReacted: true },
      { emoji: "🔥", count: 2, hasReacted: false },
      { emoji: "👍", count: 1, hasReacted: false },
    ])
    const toggle = (emoji: string) => {
      setReactions((prev) => {
        const exists = prev.find((r) => r.emoji === emoji)
        if (exists) {
          if (exists.hasReacted) {
            return exists.count <= 1
              ? prev.filter((r) => r.emoji !== emoji)
              : prev.map((r) =>
                  r.emoji === emoji
                    ? { ...r, count: r.count - 1, hasReacted: false }
                    : r
                )
          }
          return prev.map((r) =>
            r.emoji === emoji
              ? { ...r, count: r.count + 1, hasReacted: true }
              : r
          )
        }
        return [...prev, { emoji, count: 1, hasReacted: true }]
      })
    }
    return (
      <div className="relative flex items-center justify-center p-8">
        <MessageReactions
          reactions={reactions}
          isSentByMe={false}
          contact={
            MOCK_CONTACTS.find((c) => c.type === "group") ?? MOCK_CONTACTS[1]
          }
          className="static"
          onReactionClick={toggle}
        />
      </div>
    )
  }
  return <MessageReactionsDemo />
}
