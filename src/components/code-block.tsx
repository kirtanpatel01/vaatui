import * as React from "react"
import { codeToHtml } from "shiki"
import { IconCheck, IconCopy } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "@/components/theme-provider"

export interface CodeBlockProps {
  code: string
  language?: string
}

export function CodeBlock({
  code,
  language = "bash",
}: CodeBlockProps) {
  const { theme } = useTheme()
  const [highlightedHtml, setHighlightedHtml] = React.useState<string>("")
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    let active = true
    const shikiTheme = theme === "dark" ? "github-dark" : "github-light"

    codeToHtml(code, {
      lang: language,
      theme: shikiTheme,
    })
      .then((html) => {
        if (active) {
          setHighlightedHtml(html)
        }
      })
      .catch(() => {
        if (active) {
          setHighlightedHtml("")
        }
      })

    return () => {
      active = false
    }
  }, [code, language, theme])

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-border bg-muted/40 pl-4 pr-2 py-1">
      {highlightedHtml ? (
        <div
          className="min-w-0 flex-1 overflow-x-auto text-sm [&_pre]:m-0 [&_pre]:bg-transparent! [&_pre]:p-0 [&_code]:font-mono"
          dangerouslySetInnerHTML={{ __html: highlightedHtml }}
        />
      ) : (
        <code className="truncate font-mono text-sm text-foreground">
          {code}
        </code>
      )}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={handleCopy}
      >
        {copied ? (
          <IconCheck data-icon="inline-start" />
        ) : (
          <IconCopy data-icon="inline-start" />
        )}
      </Button>
    </div>
  )
}
