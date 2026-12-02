import * as React from "react"
import { codeToHtml } from "shiki"
import { IconCheck, IconCopy } from "@tabler/icons-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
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
    <Tabs defaultValue="preview">
      <div className="w-fit">
        <TabsList>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="preview">
        <div className="h-120 rounded-lg border border-border bg-card">
          <div className="flex size-full [scrollbar-width:none] items-center justify-center overflow-auto p-6 [&::-webkit-scrollbar]:hidden">
            {children}
          </div>
        </div>
      </TabsContent>

      <TabsContent value="code">
        <div className="relative flex h-120 flex-col overflow-hidden rounded-lg border border-border bg-card">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleCopy}
            className={"absolute top-2 right-2 z-100"}
          >
            {copied ? (
              <IconCheck data-icon="inline-start" />
            ) : (
              <IconCopy data-icon="inline-start" />
            )}
          </Button>
          <div className="min-h-0 flex-1">
            <ScrollArea className="size-full">
              {highlightedHtml ? (
                <div
                  className="p-4 text-sm [&_code]:font-mono [&_pre]:m-0 [&_pre]:bg-transparent! [&_pre]:p-0"
                  dangerouslySetInnerHTML={{ __html: highlightedHtml }}
                />
              ) : (
                <pre className="p-4 font-mono text-sm text-foreground">
                  <code>{code}</code>
                </pre>
              )}
            </ScrollArea>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  )
}
