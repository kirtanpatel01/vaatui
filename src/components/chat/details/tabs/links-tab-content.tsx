import { useState } from "react"
import {
  IconLinkOff,
  IconCopy,
  IconCheck,
  IconExternalLink,
  IconWorld,
  IconBrandGithub,
  IconBrandFigma,
} from "@tabler/icons-react"
import { toast } from "@/components/ui/toast"

export interface ExtractedLinkItem {
  id: string
  url: string
  domain: string
  title?: string
  description?: string
  image?: string
  senderName: string
  timestamp: string
}

export interface LinksTabContentProps {
  links: ExtractedLinkItem[]
}

function renderDomainIcon(domain: string) {
  const d = domain.toLowerCase()
  if (d.includes("github"))
    return <IconBrandGithub className="size-4 text-foreground" />
  if (d.includes("figma"))
    return <IconBrandFigma className="size-4 text-primary" />
  return <IconWorld className="size-4 text-muted-foreground" />
}

export function LinksTabContent({ links }: LinksTabContentProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const handleCopy = (url: string, id: string) => {
    navigator.clipboard?.writeText(url)
    setCopiedKey(id)
    setTimeout(() => setCopiedKey(null), 2000)
    toast.add({
      title: "Link copied",
      description: url,
      type: "success",
    })
  }

  if (links.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center text-muted-foreground">
        <IconLinkOff className="mb-1.5 size-8 stroke-[1.5] opacity-40" />
        <p className="text-sm font-medium text-foreground">No links shared</p>
        <p className="max-w-[200px] text-sm opacity-75">
          Web links shared in this chat will appear here.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {links.map((linkItem) => {
        const handleOpenLink = (e: React.MouseEvent) => {
          e.stopPropagation()
          window.open(linkItem.url, "_blank", "noopener,noreferrer")
        }

        return (
          <div
            key={linkItem.id}
            onClick={handleOpenLink}
            className="group/link flex cursor-pointer flex-col gap-1.5 rounded-lg border border-border/60 bg-muted/30 p-2.5 transition-colors hover:bg-muted/70"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-1.5">
                {renderDomainIcon(linkItem.domain)}
                <span className="truncate text-sm font-semibold tracking-wider text-primary">
                  {linkItem.domain}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleCopy(linkItem.url, linkItem.id)
                  }}
                  className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
                  title="Copy URL"
                >
                  {copiedKey === linkItem.id ? (
                    <IconCheck className="size-3 text-online" />
                  ) : (
                    <IconCopy className="size-3" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleOpenLink}
                  className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
                  title="Open link"
                >
                  <IconExternalLink className="size-3" />
                </button>
              </div>
            </div>

            {linkItem.title && linkItem.title !== linkItem.domain && (
              <h4 className="line-clamp-1 text-sm leading-snug font-semibold text-foreground group-hover/link:underline">
                {linkItem.title}
              </h4>
            )}

            {linkItem.description && (
              <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                {linkItem.description}
              </p>
            )}

            <span className="block truncate text-sm text-muted-foreground/80">
              {linkItem.url}
            </span>
          </div>
        )
      })}
    </div>
  )
}

export default LinksTabContent
