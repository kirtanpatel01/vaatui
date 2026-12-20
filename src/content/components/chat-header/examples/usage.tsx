import { ChatHeader } from "@/components/chat/main/chat-header"
import { MOCK_CONTACTS } from "@/data/mock-contacts"
import { MOCK_MESSAGES } from "@/data/mock-messages"

const mockContact = MOCK_CONTACTS[1]
const mockMessages = MOCK_MESSAGES["chat_2"] ?? []

export default function ChatHeaderExample() {
  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-xl border border-border/60 shadow-xs">
      <ChatHeader contact={mockContact} messages={mockMessages} />
    </div>
  )
}
