import * as React from "react"
import { EmojiPicker } from "@/components/chat/main/attachments/emoji-picker"

export default function EmojiPickerExample() {
  const [open, setOpen] = React.useState(true)
  return (
    <div className="flex items-center justify-center pt-80 pb-4">
      <EmojiPicker
        open={open}
        onOpenChange={setOpen}
        onSelectEmoji={() => {}}
      />
    </div>
  )
}
