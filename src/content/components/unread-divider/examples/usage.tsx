import { UnreadDivider } from "@/components/chat/main/message-feed/unread-divider"

export default function UnreadDividerExample() {
  return (
    <div className="w-full max-w-md">
      <UnreadDivider count={4} />
    </div>
  )
}
