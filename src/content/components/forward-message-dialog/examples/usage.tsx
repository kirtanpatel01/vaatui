import * as React from "react"
import { ForwardMessageDialog } from "@/components/chat/main/forward-message-dialog"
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

export default function ForwardMessageDialogExample() {
  return (
    <ModalPreviewTrigger label="Open Forward Dialog">
      {(open, setOpen) => (
        <ForwardMessageDialog
          message={mockMessages[0]}
          open={open}
          onOpenChange={setOpen}
          onForwardConfirm={() => setOpen(false)}
        />
      )}
    </ModalPreviewTrigger>
  )
}
