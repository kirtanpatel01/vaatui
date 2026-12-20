import { FilesTabContent } from "@/components/chat/details/tabs/files-tab-content"
import { MOCK_MESSAGES } from "@/data/mock-messages"

const mockMessages = MOCK_MESSAGES["chat_2"] ?? []

export default function FilesTabContentExample() {
  return (
    <div className="h-72 w-full max-w-sm overflow-y-auto rounded-xl border border-border/60 bg-background p-3">
      <FilesTabContent
        fileMessages={mockMessages.filter((m) => m.attachment?.type === "file")}
      />
    </div>
  )
}
