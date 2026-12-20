import { DropzoneOverlay } from "@/components/chat/main/attachments/dropzone-overlay"

export default function DropzoneOverlayExample() {
  return (
    <div className="relative h-64 w-full max-w-md overflow-hidden rounded-xl border border-border/60 bg-background">
      <DropzoneOverlay visible={true} />
    </div>
  )
}
