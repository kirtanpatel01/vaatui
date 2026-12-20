import * as React from "react"
import { MediaLightboxModal } from "@/components/chat/details/tabs/media-lightbox-modal"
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

export default function MediaLightboxModalExample() {
  return (
    <ModalPreviewTrigger label="Open Media Lightbox">
      {(open, setOpen) => (
        <MediaLightboxModal
          media={
            open
              ? (mockMessages.find((m) => m.attachment?.type === "photo") ??
                null)
              : null
          }
          allMedia={mockMessages.filter((m) => m.attachment?.type === "photo")}
          onClose={() => setOpen(false)}
        />
      )}
    </ModalPreviewTrigger>
  )
}
