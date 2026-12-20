import * as React from "react"
import { SavedMessagesSheet } from "@/components/chat/main/saved-messages-sheet"
import { Button } from "@/components/ui/button"
import { MOCK_MESSAGES } from "@/data/mock-messages"

function ModalPreviewTrigger({
  label,
  children,
}: {
  label: string
  children: (open: boolean, setOpen: (o: boolean) => void) => React.ReactNode
}) {
  const [open, setOpen] = React.useState(false)
  return (
    <div className="flex flex-col items-center gap-3">
      <Button type="button" onClick={() => setOpen(true)}>
        {label}
      </Button>
      {children(open, setOpen)}
    </div>
  )
}

const mockMessages = MOCK_MESSAGES["chat_2"] ?? []

export default function SavedMessagesSheetExample() {
  return (
    <ModalPreviewTrigger label="Open Starred / Pinned Sheet">
      {(open, setOpen) => (
        <SavedMessagesSheet
          type="starred"
          open={open}
          onOpenChange={setOpen}
          messages={mockMessages.filter((m) => m.isStarred || m.isPinned)}
          onJumpToMessage={() => {}}
          onToggleStatus={() => {}}
        />
      )}
    </ModalPreviewTrigger>
  )
}
