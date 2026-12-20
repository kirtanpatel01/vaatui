import { ChatAvatar } from "@/components/chat/ui/chat-avatar"

export default function ChatAvatarExample() {
  return (
    <div className="flex items-center gap-5 rounded-xl border border-border/60 bg-muted/20 p-4">
      <div className="flex flex-col items-center gap-1 text-xs">
        <ChatAvatar name="Mohit Parmar" size="xs" />
        <span>xs</span>
      </div>
      <div className="flex flex-col items-center gap-1 text-xs">
        <ChatAvatar name="Shreya Solanki" size="sm" showStatus isOnline />
        <span>sm</span>
      </div>
      <div className="flex flex-col items-center gap-1 text-xs">
        <ChatAvatar name="Design Team" type="group" size="default" />
        <span>default</span>
      </div>
      <div className="flex flex-col items-center gap-1 text-xs">
        <ChatAvatar name="Kirtan Patel" size="lg" showStatus isOnline />
        <span>lg</span>
      </div>
      <div className="flex flex-col items-center gap-1 text-xs">
        <ChatAvatar name="Shreya Solanki" size="xl" showStatus isOnline />
        <span>xl</span>
      </div>
    </div>
  )
}
