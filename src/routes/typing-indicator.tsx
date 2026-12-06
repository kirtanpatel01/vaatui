import { createFileRoute } from "@tanstack/react-router"
import { Container } from "@/components/ui/container"
import { CodeBlockCommand } from "@/components/code-block-command"
import { CodePreview } from "@/components/code-preview"
import { TypingIndicator } from "@/components/chat/ui/typing-indicator"
import { SidebarMainItem } from "@/components/chat/sidebar/sidebar-main-item"
import { TextBubble } from "@/components/chat/main/message-feed/text-bubble"
import { TOCMinimap, type TOCItemType } from "@/components/toc-minimap"

export const Route = createFileRoute("/typing-indicator")({
  component: TypingIndicatorPage,
})

const TYPING_INDICATOR_SOURCE = `import * as React from "react"
import { motion, useReducedMotion } from "motion/react"
import { cn } from "cn"

export interface TypingIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "dots" | "text"
  text?: string
}

function AnimatedDots({ shouldReduceMotion }: { shouldReduceMotion: boolean | null }) {
  return (
    <span className="inline-flex items-center gap-1" aria-hidden="true">
      {[0, 1, 2].map((index) => (
        <motion.span
          key={index}
          className="size-1.5 rounded-full bg-muted-foreground/70"
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: [0, -4, 0],
                  opacity: [0.4, 1, 0.4],
                }
          }
          transition={{
            duration: 0.9,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.15,
          }}
        />
      ))}
    </span>
  )
}

export function TypingIndicator({
  variant = "text",
  text = "Typing",
  className,
  ...props
}: TypingIndicatorProps) {
  const shouldReduceMotion = useReducedMotion()

  if (variant === "dots") {
    return (
      <div
        role="status"
        aria-label={text}
        className={cn(
          "inline-flex w-fit items-center rounded-2xl rounded-tl-xs bg-secondary px-3 py-2.5",
          className
        )}
        {...props}
      >
        <AnimatedDots shouldReduceMotion={shouldReduceMotion} />
      </div>
    )
  }

  return (
    <span
      role="status"
      aria-label={text}
      className={cn("inline-flex text-sm font-medium text-online", className)}
      {...props}
    >
      <motion.span
        animate={shouldReduceMotion ? undefined : { opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        {text}
      </motion.span>
    </span>
  )
}

export default TypingIndicator`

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
          avatar: "",
          isOnline: true,
          tabs: [],
          lastMessage: {
            text: "Yeah, looking at it right now!",
            timestamp: "10:42 AM",
            isSentByMe: false,
            status: "read",
            unreadCount: 0,
            isTyping: true,
          },
        }}
      />
    </div>
  )
}`

const TOC_ITEMS: TOCItemType[] = [
  { title: "Installation", url: "#installation", depth: 2 },
  { title: "Examples", url: "#examples", depth: 2 },
  { title: "Dots", url: "#dots", depth: 3 },
  { title: "Text", url: "#text", depth: 3 },
]

function TypingIndicatorPage() {
  return (
    <Container className="py-10">
      <TOCMinimap
        items={TOC_ITEMS}
        className="fixed right-6 top-1/2 hidden -translate-y-1/2 xl:block"
      />
      <div className="typeset typeset-docs">
        <h1>Typing Indicator</h1>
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
          <CodeBlockCommand
            pnpm="pnpm dlx shadcn@latest add kirtanpatel01/vaatui/typing-indicator"
            npm="npx shadcn@latest add kirtanpatel01/vaatui/typing-indicator"
            yarn="yarn dlx shadcn@latest add kirtanpatel01/vaatui/typing-indicator"
            bun="bunx --bun shadcn@latest add kirtanpatel01/vaatui/typing-indicator"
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
          headers. <code>SidebarMainItem</code> renders{" "}
          <code>TypingIndicator</code> automatically when{" "}
          <code>lastMessage.isTyping</code> is true.
        </p>
        <div className="not-typeset my-4">
          <CodePreview code={TEXT_EXAMPLE_CODE} language="tsx">
            <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-2">
              <SidebarMainItem
                contact={{
                  id: "1",
                  name: "Alex Kim",
                  avatar: "",
                  isOnline: true,
                  tabs: [],
                  lastMessage: {
                    text: "Yeah, looking at it right now!",
                    timestamp: "10:42 AM",
                    isSentByMe: false,
                    status: "read",
                    unreadCount: 0,
                    isTyping: true,
                  },
                }}
              />
            </div>
          </CodePreview>
        </div>
      </div>
    </Container>
  )
}
