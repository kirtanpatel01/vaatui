import { TextBubble } from "@/components/chat/main/message-feed/text-bubble"

export default function TextBubbleExample() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="rounded-2xl border border-border/60 bg-chat-bubble-received p-3 text-chat-bubble-received-foreground shadow-xs">
        <TextBubble
          text="Heyy Kirtan! Free che thodi vaar? Check out https://github.com/kirtanpatel01/vaatui"
          isSentByMe={false}
        />
      </div>
      <div className="self-end rounded-2xl border border-border/80 bg-chat-bubble-sent p-3 text-chat-bubble-sent-foreground shadow-sm">
        <TextBubble
          text="Haa bol ne, su thayu? @Shreya Solanki"
          isSentByMe={true}
        />
      </div>
    </div>
  )
}
