import { PhotoAttachmentBubble } from "@/components/chat/main/message-feed/photo-attachment-bubble"

export default function PhotoAttachmentBubbleExample() {
  return (
    <div className="w-full max-w-xs">
      <PhotoAttachmentBubble
        thumbnailUrl="/media/goku.png"
        fileName="goku.png"
        fileSize="1.8 MB"
        caption="Current UI development preview"
        timestamp="11:32 am"
        isSentByMe={true}
        status="read"
      />
    </div>
  )
}
