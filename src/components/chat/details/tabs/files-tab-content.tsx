import {
  IconFileX,
  IconDownload,
  IconFileTypePdf,
  IconArchive,
  IconFileText,
} from "@tabler/icons-react"
import { toast } from "@/components/ui/toast"
import { type ChatMessage } from "@/data/mock-messages"

export interface FilesTabContentProps {
  fileMessages: ChatMessage[]
}

function renderFileIcon(fileName?: string) {
  const ext = fileName?.split(".").pop()?.toLowerCase() || ""
  if (ext === "pdf") {
    return (
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-sm font-bold text-destructive">
        <IconFileTypePdf className="size-5" />
      </div>
    )
  }
  if (ext === "zip" || ext === "fig" || ext === "tar") {
    return (
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-starred/10 text-sm font-bold text-starred">
        <IconArchive className="size-5" />
      </div>
    )
  }
  return (
    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
      <IconFileText className="size-5" />
    </div>
  )
}

export function FilesTabContent({ fileMessages }: FilesTabContentProps) {
  if (fileMessages.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center text-muted-foreground">
        <IconFileX className="mb-1.5 size-8 stroke-[1.5] opacity-40" />
        <p className="text-sm font-medium text-foreground">
          No documents or files
        </p>
        <p className="max-w-[200px] text-sm opacity-75">
          Files and attachments will appear here.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {fileMessages.map((msg) => {
        const fileName = msg.attachment?.fileName || "document.pdf"
        const fileSize = msg.attachment?.fileSize || "1.2 MB"
        const fileUrl = msg.attachment?.url

        const handleDownload = (e: React.MouseEvent) => {
          e.stopPropagation()
          if (fileUrl) window.open(fileUrl, "_blank")
          else {
            toast.add({
              title: "Downloading file",
              description: `${fileName} (${fileSize})`,
              type: "success",
            })
          }
        }

        return (
          <div
            key={msg.id}
            onClick={handleDownload}
            className="group/file flex cursor-pointer items-center justify-between gap-2.5 rounded-lg border border-border/60 bg-muted/30 p-2 transition-colors hover:bg-muted/70"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              {renderFileIcon(fileName)}
              <div className="min-w-0">
                <span className="block truncate text-sm leading-snug font-semibold text-foreground transition-colors group-hover/file:text-primary">
                  {fileName}
                </span>
                <span className="mt-0.5 block text-sm text-muted-foreground">
                  {fileSize} • {msg.timestamp}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDownload}
              className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md border border-border/70 bg-background text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground"
              title="Download file"
            >
              <IconDownload className="size-3.5" />
            </button>
          </div>
        )
      })}
    </div>
  )
}

export default FilesTabContent
