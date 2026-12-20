import { MessageActionsPopover } from "@/components/chat/main/message-feed/message-actions-popover"

export default function MessageActionsPopoverExample() {
  return (
    <div className="flex items-center justify-center p-4">
      <MessageActionsPopover
        isSentByMe={false}
        isStarred={false}
        isPinned={false}
        onQuickReaction={() => {}}
        onReply={() => {}}
        onCopy={() => {}}
        onForward={() => {}}
        onStar={() => {}}
        onPin={() => {}}
        onDelete={() => {}}
      />
    </div>
  )
}
