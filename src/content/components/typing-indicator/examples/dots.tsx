import { TypingIndicator } from "@/components/chat/ui/typing-indicator"
import { TextBubble } from "@/components/chat/main/message-feed/text-bubble"

export default function TypingIndicatorDots() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="self-start rounded-2xl rounded-tl-xs bg-secondary px-3.5 py-2 text-secondary-foreground">
        <TextBubble text="Hey, are you free to review the PR?" />
      </div>
      <div className="self-end rounded-2xl rounded-tr-xs bg-primary px-3.5 py-2 text-primary-foreground">
        <TextBubble text="Yeah, looking at it right now!" isSentByMe />
      </div>
      <TypingIndicator variant="dots" />
    </div>
  )
}
