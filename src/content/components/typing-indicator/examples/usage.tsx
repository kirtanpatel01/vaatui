import { TypingIndicator } from "@/components/chat/ui/typing-indicator"

export default function ChatFeedUsage() {
  return (
    <div className="flex flex-col gap-3">
      <TypingIndicator variant="dots" />
    </div>
  )
}
