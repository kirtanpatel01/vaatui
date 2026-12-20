import * as React from "react"
import { GifPicker } from "@/components/chat/main/attachments/gif-picker"
import { Button } from "@/components/ui/button"

export default function GifPickerExample() {
  const [open, setOpen] = React.useState(false)
  return (
    <div className="flex flex-col items-center gap-3">
      <GifPicker
        open={open}
        onOpenChange={setOpen}
        onSelectGif={() => setOpen(false)}
      >
        <Button type="button" onClick={() => setOpen(true)}>
          Open GIF Picker
        </Button>
      </GifPicker>
    </div>
  )
}
