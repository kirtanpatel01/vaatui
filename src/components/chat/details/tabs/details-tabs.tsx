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
    <div className={cn("flex min-h-0 flex-1 flex-col p-3", className)}>
      {!hideSectionHeader && (
        <span className="mb-2 block px-1 text-sm font-semibold tracking-wider text-muted-foreground">
          Shared Media & Docs
        </span>
      )}

      <Tabs
        defaultValue={defaultTab}
        className="flex min-h-0 w-full flex-1 flex-col"
      >
        <TabsList className="grid shrink-0 grid-cols-3">
          <TabsTrigger
            value="photos"
            className="flex items-center justify-center gap-1"
            title="Photos and Videos"
          >
            <IconPhoto className="size-3.5 shrink-0" />
            <span className="truncate">Media</span>
            <span className="text-sm tabular-nums opacity-75">
              ({mediaMessages.length})
            </span>
          </TabsTrigger>

          <TabsTrigger
            value="files"
            className="flex items-center justify-center gap-1"
            title="Files"
          >
            <IconFile className="size-3.5 shrink-0" />
            <span className="truncate">Files</span>
            <span className="text-sm tabular-nums opacity-75">
              ({fileMessages.length})
            </span>
          </TabsTrigger>

          <TabsTrigger
            value="links"
            className="flex items-center justify-center gap-1"
            title="Links"
          >
            <IconLink className="size-3.5 shrink-0" />
            <span className="truncate">Links</span>
            <span className="text-sm tabular-nums opacity-75">
              ({links.length})
            </span>
          </TabsTrigger>
        </TabsList>

        <div className="min-h-0 flex-1 [scrollbar-width:thin] overflow-y-auto pt-3">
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
