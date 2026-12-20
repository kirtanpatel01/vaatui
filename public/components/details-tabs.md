# Media Tabs

Categorized media browser tabs grouping Photos, Documents, and Extracted Links.

## Installation

### CLI

```bash
npx shadcn@latest add kirtanpatel01/vaatui/details-tabs
```

### Manual

1. Install the following dependencies:

```bash
npm install @tabler/icons-react motion cn
```

Copy `components/chat/details/tabs/details-tabs.tsx` into your project:

```tsx
import { IconPhoto, IconFile, IconLink } from "@tabler/icons-react"
import { motion } from "motion/react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { type ChatMessage } from "@/data/mock-messages"
import { MediaTabContent } from "./media-tab-content"
import { FilesTabContent } from "./files-tab-content"
import { LinksTabContent, type ExtractedLinkItem } from "./links-tab-content"
import { cn } from "cn"

export interface DetailsTabsProps {
  mediaMessages: ChatMessage[]
  fileMessages: ChatMessage[]
  links: ExtractedLinkItem[]
  onSelectMedia: (msg: ChatMessage) => void
  defaultTab?: "photos" | "files" | "links"
  hideSectionHeader?: boolean
  className?: string
}

export function DetailsTabs({
  mediaMessages,
  fileMessages,
  links,
  onSelectMedia,
  defaultTab = "photos",
  hideSectionHeader = false,
  className,
}: DetailsTabsProps) {
  return (
    <div className={cn("p-3 flex flex-col flex-1 min-h-0", className)}>
      {!hideSectionHeader && (
        <span className="text-sm font-semibold tracking-wider text-muted-foreground block px-1 mb-2">
          Shared Media & Docs
        </span>
      )}

      <Tabs defaultValue={defaultTab} className="w-full flex-1 flex flex-col min-h-0">
        <TabsList className="grid grid-cols-3 shrink-0">
          <TabsTrigger
            value="photos"
            className="flex items-center justify-center gap-1"
            title="Photos and Videos"
          >
            <IconPhoto className="size-3.5 shrink-0" />
            <span className="truncate">Media</span>
            <span className="text-sm opacity-75 tabular-nums">({mediaMessages.length})</span>
          </TabsTrigger>

          <TabsTrigger
            value="files"
            className="flex items-center justify-center gap-1"
            title="Files"
          >
            <IconFile className="size-3.5 shrink-0" />
            <span className="truncate">Files</span>
            <span className="text-sm opacity-75 tabular-nums">({fileMessages.length})</span>
          </TabsTrigger>

          <TabsTrigger
            value="links"
            className="flex items-center justify-center gap-1"
            title="Links"
          >
            <IconLink className="size-3.5 shrink-0" />
            <span className="truncate">Links</span>
            <span className="text-sm opacity-75 tabular-nums">({links.length})</span>
          </TabsTrigger>
        </TabsList>

        <div className="flex-1 overflow-y-auto min-h-0 pt-3 [scrollbar-width:thin]">
          <TabsContent value="photos" className="mt-0">
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.14, ease: "easeOut" }}
            >
              <MediaTabContent
                mediaMessages={mediaMessages}
                onSelectMedia={onSelectMedia}
              />
            </motion.div>
          </TabsContent>

          <TabsContent value="files" className="mt-0">
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.14, ease: "easeOut" }}
            >
              <FilesTabContent fileMessages={fileMessages} />
            </motion.div>
          </TabsContent>

          <TabsContent value="links" className="mt-0">
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.14, ease: "easeOut" }}
            >
              <LinksTabContent links={links} />
            </motion.div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  )
}

export default DetailsTabs
```

## Usage

```tsx
import { DetailsTabs } from "@/components/chat/details/tabs/details-tabs"
import { MOCK_MESSAGES } from "@/data/mock-messages"

const mockMessages = MOCK_MESSAGES["chat_2"] ?? []

export default function DetailsTabsExample() {
  return (
    <div className="w-[360px] h-[480px] rounded-xl border border-border/60 overflow-hidden shadow-xs">
            <DetailsTabs
              mediaMessages={mockMessages.filter((m) => m.attachment?.type === "photo")}
              fileMessages={mockMessages.filter((m) => m.attachment?.type === "file")}
              links={[]}
              onSelectMedia={() => {}}
            />
          </div>
  )
}
```

## API Reference

### DetailsTabs

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mediaMessages` | `ChatMessage[]` | - | Required mediaMessages prop. |
| `fileMessages` | `ChatMessage[]` | - | Required fileMessages prop. |
| `links` | `ExtractedLinkItem[]` | - | Required links prop. |
| `onSelectMedia` | `(msg: ChatMessage) => void` | - | Required onSelectMedia prop. |
| `defaultTab` | `"photos" \| "files" \| "links" \| undefined` | `"photos"` | Optional defaultTab prop. |
| `hideSectionHeader` | `boolean \| undefined` | `false` | Optional hideSectionHeader prop. |
| `className` | `string \| undefined` | - | Optional className prop. |
