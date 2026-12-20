import * as React from "react"
import { ShareContactModal } from "@/components/chat/main/attachments/share-contact-modal"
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

export default function ShareContactModalExample() {
  return (
    <ModalPreviewTrigger label="Open Share Contact Modal">
      {(open, setOpen) => (
        <ShareContactModal
          contacts={MOCK_CONTACTS}
          open={open}
          onOpenChange={setOpen}
          onShareContact={() => setOpen(false)}
        />
      )}
    </ModalPreviewTrigger>
  )
}
