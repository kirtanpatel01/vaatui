export const TYPING_INDICATOR_SOURCE = `import * as React from "react"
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

export function getTypingIndicatorPrompt(origin = "") {
  const docUrl = `${origin}/typing-indicator.md`
  return `Install Typing Indicator from the VaatUI shadcn registry into this project.

1. Check the project setup:
   - components.json must exist at the project root. If it doesn't, stop and ask me before running \`shadcn init\`.
   - The project must use Tailwind CSS v4. If it uses v3, stop and tell me.

2. Run this with the project's package manager (npx, pnpm dlx, yarn dlx or bunx):
   shadcn@latest add kirtanpatel01/vaatui/typing-indicator
   If the CLI asks to overwrite a file, answer no and tell me which file.

3. Confirm the CLI added (paths are relative to the aliases in components.json):
   - components/chat/ui/typing-indicator.tsx
   - npm packages: motion, cn

4. Run the project's type check and fix only errors in the files above.

5. Read ${docUrl} for usage and props, then tell me what was installed.`
}

export const TYPING_INDICATOR_MARKDOWN = `# Typing Indicator

Animated typing indicator with dots and text variants for chat interfaces.

## Installation

### CLI

\`\`\`bash
npx shadcn@latest add kirtanpatel01/vaatui/typing-indicator
\`\`\`

### Manual

1. Install the following dependencies:

\`\`\`bash
npm install motion cn
\`\`\`

2. Add a \`cn\` helper (\`lib/utils.ts\`):

\`\`\`ts
export { cn } from "cn"
\`\`\`

3. Copy and paste \`components/chat/ui/typing-indicator.tsx\` into your project:

\`\`\`tsx
${TYPING_INDICATOR_SOURCE}
\`\`\`

4. Update the import paths to match your project setup.

## Usage

\`\`\`tsx
import { TypingIndicator } from "@/components/chat/ui/typing-indicator"

export function ChatFeed() {
  return (
    <div className="flex flex-col gap-3">
      <TypingIndicator variant="dots" />
    </div>
  )
}
\`\`\`

## Examples

### Dots

\`\`\`tsx
import { TypingIndicator } from "@/components/chat/ui/typing-indicator"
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
}
\`\`\`

### Text

\`\`\`tsx
import { SidebarMainItem } from "@/components/chat/sidebar/sidebar-main-item"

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
}
\`\`\`

## API Reference

### TypingIndicator

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| \`variant\` | \`"dots" \\| "text"\` | \`"text"\` | Controls the visual style. \`"dots"\` renders three staggered-wave dots inside a chat bubble; \`"text"\` renders a pulsing text label. |
| \`text\` | \`string\` | \`"Typing"\` | Text displayed when \`variant\` is \`"text"\`, and used as the \`aria-label\` for screen readers in both variants. |
| \`className\` | \`string\` | \`-\` | Optional additional CSS classes merged onto the root element. |
`
