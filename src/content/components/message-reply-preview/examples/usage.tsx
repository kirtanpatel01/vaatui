import { MessageReplyPreview } from "@/components/chat/main/message-feed/message-reply-preview"

export default function MessageReplyPreviewExample() {
  return (
    <div className="w-full max-w-xs rounded-xl border border-border/50 bg-muted/70 p-2">
      <MessageReplyPreview
        replyTo={{
          id: "msg_1",
          senderName: "Shreya Solanki",
          text: "Pelo UI component library valo project start karyo ke baki?",
        }}
        isSentByMe={true}
      />
    </div>
  )
}
