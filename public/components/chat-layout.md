# Chat Layout

Full responsive 3-panel chat application layout with resizable sidebar, main feed, and details drawer.

## Installation

### CLI

```bash
npx shadcn@latest add kirtanpatel01/vaatui/chat-layout
```

### Manual

1. Install the following dependencies:

```bash
npm install motion cn
```

Copy `components/chat/chat-layout.tsx` into your project:

```tsx
import { AnimatePresence, motion } from "motion/react"
import { cn } from "cn"
import ChatSidebar from "./sidebar/chat-sidebar"
import ChatMain from "./chat-main"
import ChatDetails from "./chat-details"
import { useChatStore } from "@/stores/chat-store"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"

export interface ChatLayoutProps {
  className?: string
}

export function ChatLayout({ className }: ChatLayoutProps) {
  const chatDetailsOpen = useChatStore((s) => s.chatDetailsOpen)

  return (
    <div className={cn("flex h-full min-h-0 w-full", className)}>
      <ResizablePanelGroup orientation="horizontal" className="h-full w-full">
        <ResizablePanel
          defaultSize="20%"
          minSize="12%"
          maxSize="35%"
          className="min-h-0 min-w-0"
        >
          <ChatSidebar />
        </ResizablePanel>

        <ResizableHandle className="bg-transparent" />

        <ResizablePanel defaultSize="80%" className="min-h-0 min-w-0">
          <div className="flex h-full min-h-0 w-full min-w-0 gap-3 pl-3">
            <div className="min-h-0 min-w-0 flex-1">
              <ChatMain />
            </div>

            <AnimatePresence>
              {chatDetailsOpen && (
                <motion.div
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="min-h-0 w-[320px] 2xl:w-[350px] shrink-0"
                >
                  <ChatDetails />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}

export default ChatLayout
```

## Usage

```tsx
import { ChatLayout } from "@/components/chat/chat-layout"

export default function ChatLayoutExample() {
  return (
    <div className="w-full h-[580px] rounded-2xl border border-border/80 overflow-hidden shadow-sm">
            <ChatLayout />
          </div>
  )
}
```

## API Reference

### ChatLayout

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| undefined` | - | Optional className prop. |
