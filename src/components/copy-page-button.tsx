import * as React from "react"
import {
  IconCheck,
  IconChevronDown,
  IconCopy,
  IconExternalLink,
  IconMarkdown,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard"

export interface CopyPageButtonProps {
  markdown: string
  markdownPath: string
}

export function CopyPageButton({
  markdown,
  markdownPath,
}: CopyPageButtonProps) {
  const { state, copy } = useCopyToClipboard()
  const [origin, setOrigin] = React.useState("")

  React.useEffect(() => {
    setOrigin(window.location.origin)
  }, [])

  const docUrl = `${origin}${markdownPath}`
  const promptQuery = encodeURIComponent(
    `Read ${docUrl}, I want to ask questions about it.`
  )

  const aiLinks = [
    {
      label: "Open in ChatGPT",
      href: `https://chatgpt.com/?q=${promptQuery}`,
    },
    {
      label: "Open in Claude",
      href: `https://claude.ai/new?q=${promptQuery}`,
    },
    {
      label: "Open in Cursor",
      href: `cursor://anysphere.cursor-deeplink/prompt?text=${promptQuery}`,
    },
    {
      label: "Open in v0",
      href: `https://v0.app/?q=${promptQuery}`,
    },
    {
      label: "Open in Grok",
      href: `https://grok.com/?q=${promptQuery}`,
    },
  ]

  return (
    <ButtonGroup>
      <Button variant="outline" size="sm" onClick={() => copy(markdown)}>
        {state === "done" ? (
          <IconCheck data-icon="inline-start" />
        ) : (
          <IconCopy data-icon="inline-start" />
        )}
        {state === "done" ? "Copied" : "Copy page"}
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="More page actions"
            />
          }
        >
          <IconChevronDown />
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end">
          <DropdownMenuItem
            render={
              <a href={markdownPath} target="_blank" rel="noreferrer" />
            }
          >
            <IconMarkdown />
            View as Markdown
          </DropdownMenuItem>

          {aiLinks.map((item) => (
            <DropdownMenuItem
              key={item.label}
              render={<a href={item.href} target="_blank" rel="noreferrer" />}
            >
              <IconExternalLink />
              {item.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  )
}
