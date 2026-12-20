import { ChatHeaderOptionsMenu } from "@/components/chat/main/chat-header-options-menu"
import { MOCK_CONTACTS } from "@/data/mock-contacts"
import { MOCK_MESSAGES } from "@/data/mock-messages"

const mockMessages = MOCK_MESSAGES["chat_2"] ?? []

export default function ChatHeaderOptionsMenuExample() {
  return (
    <div className="flex items-center justify-center p-4">
      <ChatHeaderOptionsMenu
        contact={MOCK_CONTACTS[0]}
        messages={mockMessages}
        isMuted={false}
        isBlocked={false}
        starredCount={2}
        pinnedCount={1}
        onToggleMute={() => {}}
        onToggleBlock={() => {}}
        onClearMessages={() => {}}
        onOpenStarredModal={() => {}}
        onOpenPinnedModal={() => {}}
      />
    </div>
  )
}
