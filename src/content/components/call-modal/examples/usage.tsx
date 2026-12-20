import * as React from "react"
import { CallModal } from "@/components/chat/main/call-modal"
import { Button } from "@/components/ui/button"
import { MOCK_CONTACTS } from "@/data/mock-contacts"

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

export default function CallModalExample() {
  return (
    <ModalPreviewTrigger label="Open Call Modal">
      {(open, setOpen) => (
        <CallModal
          open={open}
          onOpenChange={setOpen}
          contact={MOCK_CONTACTS[1]}
          mode="video"
        />
      )}
    </ModalPreviewTrigger>
  )
}
