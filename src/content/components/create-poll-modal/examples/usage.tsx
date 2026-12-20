import * as React from "react"
import { CreatePollModal } from "@/components/chat/main/attachments/create-poll-modal"
import { Button } from "@/components/ui/button"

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

export default function CreatePollModalExample() {
  return (
    <ModalPreviewTrigger label="Open Create Poll Modal">
      {(open, setOpen) => (
        <CreatePollModal
          open={open}
          onOpenChange={setOpen}
          onCreatePoll={() => setOpen(false)}
        />
      )}
    </ModalPreviewTrigger>
  )
}
