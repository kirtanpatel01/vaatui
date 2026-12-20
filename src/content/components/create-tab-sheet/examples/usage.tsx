import * as React from "react"
import { CreateTabSheet } from "@/components/chat/sidebar/header/create-tab-sheet"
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

export default function CreateTabSheetExample() {
  return (
    <div className="relative flex h-[580px] w-full max-w-[420px] items-center justify-center overflow-hidden rounded-xl border border-border/60 bg-background">
      <ModalPreviewTrigger label="Open Create Tab">
        {(open, setOpen) => (
          <CreateTabSheet
            open={open}
            onOpenChange={setOpen}
            contacts={MOCK_CONTACTS}
            onCreateTab={() => {}}
          />
        )}
      </ModalPreviewTrigger>
    </div>
  )
}
