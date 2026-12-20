import * as React from "react"
import { type UserProfile } from "@/data/mock-contacts"
import { ScrollArea } from "@/components/ui/scroll-area"
import SidebarMainItem from "./sidebar-main-item"
import { ArchivedChatsTrigger } from "./archived-chats-sheet"
import { cn } from "cn"

interface SidebarMainProps {
  contacts?: UserProfile[]
  activeTab?: string
  activeChatId?: string
  className?: string
  showScrollbar?: boolean
  onOpenArchived?: () => void
  onSelectContact?: (contact: UserProfile) => void
  onUpdateContact?: (updated: UserProfile) => void
  onDeleteChat?: (contactId: string) => void
}

function SidebarMain({
  contacts = [],
  activeTab = "all",
  activeChatId = "chat_2",
  className,
  showScrollbar = false,
  onOpenArchived,
  onSelectContact,
  onUpdateContact,
  onDeleteChat,
}: SidebarMainProps) {
  const [activeMenuContactId, setActiveMenuContactId] = React.useState<
    string | null
  >(null)
  const containerRef = React.useRef<HTMLDivElement>(null)
  const [canScrollDown, setCanScrollDown] = React.useState(false)

  // Count how many chats are archived
  const archivedCount = contacts.filter((c) =>
    c.tabs.includes("archived")
  ).length

  // Filter regular contacts based on active tab:
  // - In all tabs: exclude archived chats from regular view
  // - In "unread": strictly conversations where someone sent a message to the current user and it is unread
  const filteredContacts = contacts.filter((c) => {
    // Exclude archived chats from the regular list
    if (c.tabs.includes("archived")) return false

    if (activeTab === "all") return true
    if (activeTab === "unread") {
      return (
        !c.lastMessage.isSentByMe &&
        typeof c.unreadCount === "number" &&
        c.unreadCount > 0
      )
    }
    return c.tabs.includes(activeTab)
  })

  // Check scroll position to dynamically show/hide the bottom fade-out blur
  const checkScroll = React.useCallback(() => {
    const el = containerRef.current
    if (!el) return
    const hasMoreBelow = el.scrollHeight - el.scrollTop - el.clientHeight > 8
    setCanScrollDown(hasMoreBelow)
  }, [])

  React.useEffect(() => {
    checkScroll()
    const el = containerRef.current
    if (!el) return

    const observer = new ResizeObserver(() => {
      checkScroll()
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [filteredContacts, checkScroll])

  const handleSelect = (contact: UserProfile) => {
    onSelectContact?.(contact)
  }

  return (
    <div className={cn("relative flex min-h-0 flex-1 flex-col", className)}>
      {showScrollbar ? (
        <ScrollArea className="min-h-0 flex-1">
          <div className="space-y-0.5 divide-y divide-border/20 px-2 py-1">
            <ArchivedChatsTrigger
              count={archivedCount}
              onClick={onOpenArchived}
            />

            {filteredContacts.length === 0 ? (
              <div className="flex h-32 items-center justify-center px-4 text-center text-xs text-muted-foreground">
                No conversations in this tab
              </div>
            ) : (
              filteredContacts.map((contact) => (
                <SidebarMainItem
                  key={contact.id}
                  contact={contact}
                  isActive={activeChatId === contact.id}
                  isMenuOpen={activeMenuContactId === contact.id}
                  onMenuOpenChange={(open) =>
                    setActiveMenuContactId(open ? contact.id : null)
                  }
                  onClick={() => handleSelect(contact)}
                  onUpdateContact={onUpdateContact}
                  onDeleteChat={onDeleteChat}
                />
              ))
            )}
          </div>
        </ScrollArea>
      ) : (
        <>
          <div
            ref={containerRef}
            onScroll={checkScroll}
            className="no-scrollbar min-h-0 flex-1 overflow-y-auto scroll-smooth"
          >
            <div className="space-y-0.5 divide-y divide-border/20 px-2 py-1">
              <ArchivedChatsTrigger
                count={archivedCount}
                onClick={onOpenArchived}
              />

              {filteredContacts.length === 0 ? (
                <div className="flex h-32 items-center justify-center px-4 text-center text-xs text-muted-foreground">
                  No conversations in this tab
                </div>
              ) : (
                filteredContacts.map((contact) => (
                  <SidebarMainItem
                    key={contact.id}
                    contact={contact}
                    isActive={activeChatId === contact.id}
                    isMenuOpen={activeMenuContactId === contact.id}
                    onMenuOpenChange={(open) =>
                      setActiveMenuContactId(open ? contact.id : null)
                    }
                    onClick={() => handleSelect(contact)}
                    onUpdateContact={onUpdateContact}
                    onDeleteChat={onDeleteChat}
                  />
                ))
              )}
            </div>
          </div>

          {/* Bottom progressive blur fade-out overlay when more contacts exist below */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute right-0 bottom-0 left-0 h-12 transition-opacity duration-300",
              canScrollDown ? "opacity-100" : "opacity-0"
            )}
          >
            {/* Layer 1: soft blur */}
            <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent_0%,black_35%)] backdrop-blur-[2px] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_35%)]" />
            {/* Layer 2: deep blur towards bottom */}
            <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent_30%,black_100%)] backdrop-blur-[6px] [-webkit-mask-image:linear-gradient(to_bottom,transparent_30%,black_100%)]" />
            {/* Layer 3: subtle background fade to blend seamlessly into footer */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/30 to-background/85" />
          </div>
        </>
      )}
    </div>
  )
}

export default SidebarMain
