import * as React from "react"
import { CameraModal } from "@/components/chat/main/attachments/camera-modal"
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

export default function CameraModalExample() {
  return (
    <ModalPreviewTrigger label="Open Camera Modal">
      {(open, setOpen) => (
        <CameraModal
          open={open}
          onOpenChange={setOpen}
          onCapture={() => setOpen(false)}
        />
      )}
    </ModalPreviewTrigger>
  )
}
