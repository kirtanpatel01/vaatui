import * as React from "react"
import { IconChevronDown, IconChevronUp } from "@tabler/icons-react"
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import { Button } from "@/components/ui/button"
import { CopyButton } from "@/components/copy-button"
import { useHighlightedCode } from "@/hooks/use-highlighted-code"

export interface CodeFileBlockProps {
  filename: string
  code: string
  language?: string
  icon?: React.ReactNode
  collapsible?: boolean
  highlightLines?: number[]
  wrap?: boolean
}

export function CodeFileBlock({
  filename,
  code,
  language = "tsx",
  icon,
  collapsible = false,
  highlightLines,
  wrap = false,
}: CodeFileBlockProps) {
  const lines = useHighlightedCode(code, language)
  const [expanded, setExpanded] = React.useState(!collapsible)
  const highlightedSet = React.useMemo(
    () => new Set(highlightLines),
    [highlightLines]
  )

  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>
          {icon}
          <span className="font-mono">{filename}</span>
        </CodeBlockTitle>
        <div className="ms-auto">
          <CopyButton variant="ghost" size="icon-sm" text={code} />
        </div>
      </CodeBlockHeader>

      <div
        className={expanded ? "relative" : "relative max-h-64 overflow-hidden"}
      >
        <CodeBlockContent wrap={wrap}>
          {lines.map((line, index) => (
            <CodeBlockLine
              key={index}
              variant={
                highlightedSet.has(index + 1) ? "highlighted" : "default"
              }
            >
              {line}
            </CodeBlockLine>
          ))}
        </CodeBlockContent>

        {collapsible && !expanded ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-24 items-end justify-center bg-gradient-to-t from-muted via-muted/85 to-transparent pb-3">
            <div className="pointer-events-auto">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setExpanded(true)}
              >
                Expand
                <IconChevronDown data-icon="inline-end" />
              </Button>
            </div>
          </div>
        ) : null}
      </div>

      {collapsible && expanded ? (
        <div className="flex justify-center border-t border-border/60 py-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setExpanded(false)}
          >
            Collapse
            <IconChevronUp data-icon="inline-end" />
          </Button>
        </div>
      ) : null}
    </CodeBlock>
  )
}
