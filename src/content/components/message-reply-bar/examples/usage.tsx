import { MessageReplyBar } from "@/components/chat/main/message-reply-bar"

export default function MessageReplyBarExample() {
  return (
    <div className="w-full max-w-lg">
      <MessageReplyBar
        replyingTo={{
          senderName: "Shreya Solanki",
          text: "Heyy Kirtan! Free che thodi vaar?",
        }}
        onCancel={() => {}}
      />
    </div>
  )
}
