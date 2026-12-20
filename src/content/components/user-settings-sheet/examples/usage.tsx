import * as React from "react"
import { UserSettingsSheet } from "@/components/chat/sidebar/settings/user-settings-sheet"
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

export default function UserSettingsSheetExample() {
  return (
    <div className="relative flex h-[580px] w-full max-w-[420px] items-center justify-center overflow-hidden rounded-xl border border-border/60 bg-background">
      <ModalPreviewTrigger label="Open User Settings Sheet">
        {(open, setOpen) => (
          <UserSettingsSheet open={open} onOpenChange={setOpen} />
        )}
      </ModalPreviewTrigger>
    </div>
  )
}
