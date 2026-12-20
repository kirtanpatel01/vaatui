import { LinkAttachmentBubble } from "@/components/chat/main/message-feed/link-attachment-bubble"

export default function LinkAttachmentBubbleExample() {
  return (
    <div className="w-full max-w-sm">
      <LinkAttachmentBubble
        link={{
          url: "https://react.dev/blog/2024/12/05/react-19",
          title: "React v19 – React Blog",
          description:
            "Actions, useActionState, useOptimistic, and new Server Components features.",
          domain: "react.dev",
        }}
        isSentByMe={false}
      />
    </div>
  )
}
