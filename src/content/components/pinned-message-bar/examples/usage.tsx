import { PinnedMessageBar } from "@/components/chat/main/pinned-message-bar"

export default function PinnedMessageBarExample() {
  return (
    <div className="w-full max-w-xl">
      <PinnedMessageBar
        pinnedMessages={[
          {
            id: "pin_1",
            chatId: "chat_2",
            senderId: "u2",
            senderName: "Shreya Solanki",
            text: "Pelo UI component library valo project start karyo ke baki?",
            timestamp: "11:20 am",
            date: "Today",
            isSentByMe: false,
            isPinned: true,
          },
        ]}
        onJumpToMessage={() => {}}
        onUnpin={() => {}}
      />
    </div>
  )
}
