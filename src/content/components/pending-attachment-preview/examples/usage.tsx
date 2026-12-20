import { PendingAttachmentPreview } from "@/components/chat/main/attachments/pending-attachment-preview"

export default function PendingAttachmentPreviewExample() {
  return (
    <div className="flex flex-col gap-3">
      <PendingAttachmentPreview
        attachment={{
          type: "file",
          fileName: "Chat_Details_Wireframe.pdf",
          fileSize: "4.8 MB",
        }}
        onRemove={() => {}}
      />
      <PendingAttachmentPreview
        attachment={{
          type: "photo",
          thumbnailUrl:
            "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&auto=format&fit=crop&q=80",
          fileName: "Preview.jpg",
          fileSize: "1.2 MB",
        }}
        onRemove={() => {}}
      />
    </div>
  )
}
