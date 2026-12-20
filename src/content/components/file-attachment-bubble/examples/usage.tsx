import { FileAttachmentBubble } from "@/components/chat/main/message-feed/file-attachment-bubble"

export default function FileAttachmentBubbleExample() {
  return (
    <div className="w-full max-w-sm">
      <FileAttachmentBubble
        fileName="Chat_Details_Wireframe_v2.pdf"
        fileSize="4.8 MB"
        isSentByMe={false}
      />
    </div>
  )
}
