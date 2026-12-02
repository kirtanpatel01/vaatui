import { createFileRoute } from "@tanstack/react-router"
import { Container } from "@/components/ui/container"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { CodeBlock } from "@/components/code-block"
import { CodePreview } from "@/components/code-preview"
import { TypingIndicator } from "@/components/chat/ui/typing-indicator"

export const Route = createFileRoute("/typing-indicator")({
  component: TypingIndicatorPage,
})

const INSTALL_COMMAND =
  "npx shadcn@latest add kirtanpatel01/vaatui/typing-indicator"

const TYPING_INDICATOR_SOURCE = `import * as React from "react"
import { cn } from "cn"

export interface TypingIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "dots" | "text" | "full"
  text?: string
}

export function TypingIndicator({
  variant = "text",
  text = "Typing",
  className,
  ...props
}: TypingIndicatorProps) {
  if (variant === "dots") {
    return (
      <div
        role="status"
        aria-label={text}
        className={cn(
          "inline-flex items-center gap-1 rounded-2xl rounded-tl-xs bg-secondary px-3 py-2.5",
          className
        )}
        {...props}
      >
        <span className="size-1.5 rounded-full bg-muted-foreground/70 animate-bounce [animation-delay:-0.3s]" />
        <span className="size-1.5 rounded-full bg-muted-foreground/70 animate-bounce [animation-delay:-0.15s]" />
        <span className="size-1.5 rounded-full bg-muted-foreground/70 animate-bounce" />
      </div>
    )
  }

  return (
    <span
      role="status"
      aria-label={text}
      className={cn("text-xs text-online font-medium", className)}
      {...props}
    >
      {text}
    </span>
  )
}

export default TypingIndicator`

function TypingIndicatorPage() {
  return (
    <Container className="flex flex-col gap-8 py-10">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
            Typing Indicator
          </h1>
          <span className="inline-flex items-center rounded-md border border-border bg-secondary px-2 py-0.5 text-sm font-medium text-secondary-foreground">
            Registry
          </span>
        </div>
        <p className="text-base text-muted-foreground">
          Animated typing indicator with dots and text variants for chat interfaces.
        </p>
      </div>

      <CodePreview code={TYPING_INDICATOR_SOURCE} language="tsx">
        <div className="flex flex-wrap items-center gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-muted-foreground">
              Dots variant
            </span>
            <TypingIndicator variant="dots" />
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-muted-foreground">
              Text variant
            </span>
            <TypingIndicator variant="text" text="Typing..." />
          </div>
        </div>
      </CodePreview>

      <Card>
        <CardHeader>
          <CardTitle>Installation</CardTitle>
          <CardDescription>
            Install this component directly from the VaatUI registry using the shadcn CLI.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeBlock code={INSTALL_COMMAND} language="bash" />
        </CardContent>
      </Card>
    </Container>
  )
}
