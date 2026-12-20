import { SidebarMainItem } from "@/components/chat/sidebar/sidebar-main-item"

export default function TypingIndicatorText() {
  return (
    <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-2">
      <SidebarMainItem
        contact={{
          id: "1",
          name: "Alex Kim",
          type: "direct",
          avatar: "",
          isOnline: true,
          tabs: [],
          lastMessage: {
            text: "Yeah, looking at it right now!",
            time: "10:42 AM",
            isSentByMe: false,
            status: "read",
            isTyping: true,
          },
        }}
      />
    </div>
  )
}
