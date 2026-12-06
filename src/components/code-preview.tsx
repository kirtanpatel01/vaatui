import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { codeToHtml } from "shiki"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
} from "@/components/ui/code-block"
import { useTheme } from "@/components/theme-provider"

export interface CodePreviewProps {
  code: string
  language?: string
  children: React.ReactNode
}

export function CodePreview({
  code,
  language = "tsx",
  children,
}: CodePreviewProps) {
  const { theme } = useTheme()
  const [highlightedHtml, setHighlightedHtml] = React.useState<string>("")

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

  return (
    <div className="rounded-xl border border-border bg-muted/40 p-2 pt-0">
      <TabsPrimitive.Root defaultValue="preview" className="flex flex-col">
        <TabsPrimitive.List className="relative flex w-fit items-center gap-5 px-3">
          <TabsPrimitive.Tab
            value="preview"
            className="cursor-pointer py-2.5 text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground data-active:text-foreground"
          >
            Preview
          </TabsPrimitive.Tab>
          <TabsPrimitive.Tab
            value="code"
            className="cursor-pointer py-2.5 text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground data-active:text-foreground"
          >
            Code
          </TabsPrimitive.Tab>
          <TabsPrimitive.Indicator className="absolute bottom-0 left-0 h-0.5 w-(--active-tab-width) translate-x-(--active-tab-left) bg-foreground transition-[width,translate] duration-200 ease-in-out" />
        </TabsPrimitive.List>

        <TabsPrimitive.Panel value="preview" className="outline-none">
          <div className="h-96 rounded-lg border border-border bg-background">
            <div className="flex size-full items-center justify-center overflow-auto p-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {children}
            </div>
          </div>
        </TabsPrimitive.Panel>

        <TabsPrimitive.Panel value="code" className="outline-none">
          <CodeBlock className="h-96 rounded-lg border border-border bg-background ring-0">
            <CodeBlockActions>
              <CodeBlockCopyButton value={code} />
            </CodeBlockActions>
            <CodeBlockContent className="h-full overflow-auto">
              {highlightedHtml ? (
                <div
                  className="[&_pre]:m-0 [&_pre]:bg-transparent! [&_pre]:p-0 [&_code]:font-mono"
                  dangerouslySetInnerHTML={{ __html: highlightedHtml }}
                />
              ) : (
                <pre className="font-mono text-foreground">
                  <code>{code}</code>
                </pre>
              )}
            </CodeBlockContent>
          </CodeBlock>
        </TabsPrimitive.Panel>
      </TabsPrimitive.Root>
    </div>
  )
}
