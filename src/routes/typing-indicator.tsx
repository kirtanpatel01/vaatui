import * as React from "react"
import { createFileRoute } from "@tanstack/react-router"
import {
  IconBrandReact,
  IconBrandTypescript,
  IconFileText,
} from "@tabler/icons-react"
import { Container } from "@/components/ui/container"
import {
  CodeBlockCommand,
  convertNpmCommand,
} from "@/components/code-block-command"
import { CodeFileBlock } from "@/components/code-file-block"
import { CodePreview } from "@/components/code-preview"
import { CopyPageButton } from "@/components/copy-page-button"
import { Step, Steps } from "@/components/steps"
import {
  Tabs,
  TabsContent,
  TabsIndicator,
  TabsList,
  TabsTrigger,
} from "@/components/tabs"
import { TypingIndicator } from "@/components/chat/ui/typing-indicator"
import { SidebarMainItem } from "@/components/chat/sidebar/sidebar-main-item"
import { TextBubble } from "@/components/chat/main/message-feed/text-bubble"
import { TOCMinimap, type TOCItemType } from "@/components/toc-minimap"
import { PropsTable, type PropItem } from "@/components/props-table"
import {
  TYPING_INDICATOR_MARKDOWN,
  TYPING_INDICATOR_SOURCE,
  getTypingIndicatorPrompt,
} from "@/data/typing-indicator-doc"

export const Route = createFileRoute("/typing-indicator")({
  component: TypingIndicatorPage,
})

const DOTS_EXAMPLE_CODE = `import { TypingIndicator } from "@/components/chat/ui/typing-indicator"
import { TextBubble } from "@/components/chat/main/message-feed/text-bubble"

export function TypingIndicatorDots() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="self-start rounded-2xl rounded-tl-xs bg-secondary px-3.5 py-2 text-secondary-foreground">
        <TextBubble text="Hey, are you free to review the PR?" />
      </div>
      <div className="self-end rounded-2xl rounded-tr-xs bg-primary px-3.5 py-2 text-primary-foreground">
        <TextBubble text="Yeah, looking at it right now!" isSentByMe />
      </div>
      <TypingIndicator variant="dots" />
    </div>
  )
}`

const TEXT_EXAMPLE_CODE = `import { SidebarMainItem } from "@/components/chat/sidebar/sidebar-main-item"

export function TypingIndicatorText() {
  return (
    <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-2">
      <SidebarMainItem
        contact={{
          id: "1",
          name: "Alex Kim",
          type: "direct",
          avatar: "",
          isOnline: true,
          tabs: [],
          lastMessage: {
            text: "Yeah, looking at it right now!",
            time: "10:42 AM",
            isSentByMe: false,
            status: "read",
            isTyping: true,
          },
        }}
      />
    </div>
  )
}`

const USAGE_CODE = `import { TypingIndicator } from "@/components/chat/ui/typing-indicator"

export function ChatFeed() {
  return (
    <div className="flex flex-col gap-3">
      <TypingIndicator variant="dots" />
    </div>
  )
}`

const TOC_ITEMS: TOCItemType[] = [
  { title: "Installation", url: "#installation", depth: 2 },
  { title: "Usage", url: "#usage", depth: 2 },
  { title: "Examples", url: "#examples", depth: 2 },
  { title: "Dots", url: "#dots", depth: 3 },
  { title: "Text", url: "#text", depth: 3 },
  { title: "API reference", url: "#api-reference", depth: 2 },
]

const TYPING_INDICATOR_PROPS: PropItem[] = [
  {
    name: "variant",
    type: '"dots" | "text"',
    typeDetail: '"dots" | "text" | undefined',
    defaultValue: '"text"',
    description:
      'Controls the visual style. "dots" renders three staggered-wave dots inside a chat bubble; "text" renders a pulsing text label.',
  },
  {
    name: "text",
    type: "string",
    typeDetail: "string | undefined",
    defaultValue: '"Typing"',
    description:
      'Text displayed when variant is "text", and used as the aria-label for screen readers in both variants.',
  },
  {
    name: "className",
    type: "string",
    typeDetail: "string | undefined",
    description: "Optional additional CSS classes merged onto the root element.",
  },
]

function TypingIndicatorPage() {
  const [origin, setOrigin] = React.useState("")

  React.useEffect(() => {
    setOrigin(window.location.origin)
  }, [])

  return (
    <Container className="py-10">
      <TOCMinimap
        items={TOC_ITEMS}
        className="fixed right-6 top-1/2 hidden -translate-y-1/2 xl:block"
      />
      <div className="typeset typeset-docs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1>Typing Indicator</h1>
          <div className="not-typeset">
            <CopyPageButton
              markdown={TYPING_INDICATOR_MARKDOWN}
              markdownPath="/typing-indicator.md"
            />
          </div>
        </div>
        <p>
          Animated typing indicator with dots and text variants for chat
          interfaces.
        </p>

        <div className="not-typeset my-8">
          <CodePreview code={TYPING_INDICATOR_SOURCE} language="tsx">
            <TypingIndicator variant="dots" />
          </CodePreview>
        </div>

        <h2 id="installation">Installation</h2>
        <div className="not-typeset my-4">
          <Tabs defaultValue="cli">
            <TabsList>
              <TabsTrigger value="cli">CLI</TabsTrigger>
              <TabsTrigger value="prompt">Prompt</TabsTrigger>
              <TabsTrigger value="manual">Manual</TabsTrigger>
              <TabsIndicator />
            </TabsList>

            <TabsContent value="cli">
              <CodeBlockCommand
                {...convertNpmCommand(
                  "npx shadcn@latest add kirtanpatel01/vaatui/typing-indicator"
                )}
              />
            </TabsContent>

            <TabsContent value="prompt">
              <CodeFileBlock
                filename="Prompt"
                language="md"
                icon={<IconFileText />}
                code={getTypingIndicatorPrompt(origin)}
                wrap
              />
            </TabsContent>

            <TabsContent value="manual">
              <div className="pt-4">
                <Steps>
                  <Step number={1} title="Install the following dependencies">
                    <CodeBlockCommand
                      {...convertNpmCommand("npm install motion cn")}
                    />
                  </Step>

                  <Step number={2} title="Add a cn helper">
                    <CodeFileBlock
                      filename="lib/utils.ts"
                      language="ts"
                      icon={<IconBrandTypescript />}
                      code={`export { cn } from "cn"`}
                    />
                  </Step>

                  <Step
                    number={3}
                    title="Copy and paste the following code into your project"
                  >
                    <CodeFileBlock
                      filename="components/chat/ui/typing-indicator.tsx"
                      language="tsx"
                      icon={<IconBrandReact />}
                      code={TYPING_INDICATOR_SOURCE}
                      collapsible
                    />
                  </Step>

                  <Step
                    number={4}
                    title="Update the import paths to match your project setup"
                  />
                </Steps>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <h2 id="usage">Usage</h2>
        <p>
          Import and render the <code>TypingIndicator</code> component in your
          chat interface:
        </p>
        <div className="not-typeset my-4">
          <CodeFileBlock
            filename="components/chat/message-feed.tsx"
            language="tsx"
            icon={<IconBrandReact />}
            code={USAGE_CODE}
            highlightLines={[1, 6]}
          />
        </div>

        <h2 id="examples">Examples</h2>

        <h3 id="dots">Dots</h3>
        <p>
          Use the dots variant inside a message feed to show an active reply in
          progress.
        </p>
        <div className="not-typeset my-4">
          <CodePreview code={DOTS_EXAMPLE_CODE} language="tsx">
            <div className="flex w-full max-w-sm flex-col gap-3">
              <div className="self-start rounded-2xl rounded-tl-xs bg-secondary px-3.5 py-2 text-secondary-foreground">
                <TextBubble text="Hey, are you free to review the PR?" />
              </div>
              <div className="self-end rounded-2xl rounded-tr-xs bg-primary px-3.5 py-2 text-primary-foreground">
                <TextBubble text="Yeah, looking at it right now!" isSentByMe />
              </div>
              <TypingIndicator variant="dots" />
            </div>
          </CodePreview>
        </div>

        <h3 id="text">Text</h3>
        <p>
          Use the text variant in compact surfaces like chat list items or
          headers.
        </p>
        <div className="not-typeset my-3 rounded-lg border border-border bg-muted/50 px-3.5 py-2.5 text-sm text-muted-foreground">
          <strong className="font-medium text-foreground">Note:</strong>{" "}
          <code className="font-mono text-xs text-foreground">
            SidebarMainItem
          </code>{" "}
          renders{" "}
          <code className="font-mono text-xs text-foreground">
            TypingIndicator
          </code>{" "}
          automatically when{" "}
          <code className="font-mono text-xs text-foreground">
            lastMessage.isTyping
          </code>{" "}
          is true.
        </div>
        <div className="not-typeset my-4">
          <CodePreview code={TEXT_EXAMPLE_CODE} language="tsx">
            <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-2">
              <SidebarMainItem
                contact={{
                  id: "1",
                  name: "Alex Kim",
                  type: "direct",
                  avatar: "",
                  isOnline: true,
                  tabs: [],
                  lastMessage: {
                    text: "Yeah, looking at it right now!",
                    time: "10:42 AM",
                    isSentByMe: false,
                    status: "read",
                    isTyping: true,
                  },
                }}
              />
            </div>
          </CodePreview>
        </div>

        <h2 id="api-reference">API reference</h2>
        <h3>TypingIndicator</h3>
        <PropsTable items={TYPING_INDICATOR_PROPS} className="my-4" />
      </div>
    </Container>
  )
}
