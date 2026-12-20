import { MediaPreviewCard } from "@/components/chat/details/media-preview-card"
import { MOCK_MESSAGES } from "@/data/mock-messages"

const mockMessages = MOCK_MESSAGES["chat_2"] ?? []

export default function MediaPreviewCardExample() {
  return (
    <div className="w-full max-w-sm">
      <MediaPreviewCard
        mediaMessages={mockMessages.filter(
          (m) => m.attachment?.type === "photo"
        )}
        fileMessages={mockMessages.filter((m) => m.attachment?.type === "file")}
        links={[]}
        onOpenMediaView={() => {}}
        onSelectMedia={() => {}}
      />
    </div>
  )
}
