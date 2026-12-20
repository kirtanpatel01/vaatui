import { DetailsTabs } from "@/components/chat/details/tabs/details-tabs"
import { MOCK_MESSAGES } from "@/data/mock-messages"

const mockMessages = MOCK_MESSAGES["chat_2"] ?? []

export default function DetailsTabsExample() {
  return (
    <div className="h-[480px] w-[360px] overflow-hidden rounded-xl border border-border/60">
      <DetailsTabs
        mediaMessages={mockMessages.filter(
          (m) => m.attachment?.type === "photo"
        )}
        fileMessages={mockMessages.filter((m) => m.attachment?.type === "file")}
        links={[]}
        onSelectMedia={() => {}}
      />
    </div>
  )
}
