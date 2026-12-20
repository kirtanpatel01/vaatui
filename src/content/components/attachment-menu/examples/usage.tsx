import * as React from "react"
import { AttachmentMenu } from "@/components/chat/main/attachments/attachment-menu"

export default function AttachmentMenuExample() {
  const [open, setOpen] = React.useState(true)
  return (
    <div className="flex items-center justify-center pt-32 pb-4">
      <AttachmentMenu
        open={open}
        onOpenChange={setOpen}
        onSelectOption={() => {}}
      />
    </div>
  )
}
