# Sidebar

Conversation sidebar with search, dynamic filter tabs, archived drawer, and context menu actions.

## Installation

### CLI

```bash
npx shadcn@latest add kirtanpatel01/vaatui/chat-sidebar
```

### Manual

1. Install the following dependencies:

```bash
npm install cn
```

Copy `components/chat/sidebar/chat-sidebar.tsx` into your project:

```tsx
import * as React from "react"
import { cn } from "cn"
import SidebarHeader from "./header/sidebar-header"
import SidebarMain from "./sidebar-main"
import SidebarFooter from "./sidebar-footer"
import CreateTabSheet from "./header/create-tab-sheet"
import ArchivedChatsSheet from "./archived-chats-sheet"
import UserSettingsSheet from "./settings/user-settings-sheet"
import { useChatStore, useActiveContact } from "@/stores/chat-store"
import { type FilterTabItem, DEFAULT_FILTER_TABS } from "./header/filter-tabs"
import { type UserProfile } from "@/data/mock-contacts"

export interface ChatSidebarProps {
  className?: string
  showScrollbar?: boolean
  onSelectContact?: (contact: UserProfile) => void
}

export function ChatSidebar({
  className,
  showScrollbar = false,
  onSelectContact,
}: ChatSidebarProps) {
  const contacts = useChatStore((s) => s.contacts)
  const setContacts = useChatStore((s) => s.setContacts)
  const updateContact = useChatStore((s) => s.updateContact)
  const deleteChat = useChatStore((s) => s.deleteChat)
  const startNewChat = useChatStore((s) => s.startNewChat)
  const setActiveContact = useChatStore((s) => s.setActiveContact)
  const activeContact = useActiveContact()

  const [tabs, setTabs] = React.useState<FilterTabItem[]>(DEFAULT_FILTER_TABS)
  const [activeTab, setActiveTab] = React.useState<string>("all")
  const [searchQuery, setSearchQuery] = React.useState("")
  const [isSheetOpen, setIsSheetOpen] = React.useState(false)
  const [isArchivedOpen, setIsArchivedOpen] = React.useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = React.useState(false)

  // Press "/" to focus search input
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement as HTMLElement | null
      const isInput =
        activeEl?.tagName === "INPUT" ||
        activeEl?.tagName === "TEXTAREA" ||
        activeEl?.isContentEditable
      if (e.key === "/" && !isInput) {
        e.preventDefault()
        document.getElementById("sidebar-search-input")?.focus()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  const handleCreateTab = (name: string, selectedContactIds: string[]) => {
    const newId = name.toLowerCase().replace(/\s+/g, "-")
    const newTab: FilterTabItem = { id: newId, label: name }

    setTabs((prev) => [...prev, newTab])

    if (selectedContactIds.length > 0) {
      setContacts((prev) =>
        prev.map((c) =>
          selectedContactIds.includes(c.id)
            ? { ...c, tabs: [...c.tabs, newId] }
            : c
        )
      )
    }

    setActiveTab(newId)
  }

  const filteredContacts = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return contacts
    return contacts.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.phone?.toLowerCase().includes(q) ||
        c.lastMessage?.text?.toLowerCase().includes(q)
    )
  }, [contacts, searchQuery])

  return (
    <aside
      className={cn(
        "relative h-full w-full min-w-0 rounded-xl border flex flex-col overflow-hidden",
        className
      )}
    >
      <SidebarHeader
        searchValue={searchQuery}
        onSearchChange={(e) => setSearchQuery(e.target.value)}
        onSearch={setSearchQuery}
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onAddTab={() => setIsSheetOpen(true)}
        onSelectContact={startNewChat}
      />

      <SidebarMain
        contacts={filteredContacts}
        activeTab={activeTab}
        activeChatId={activeContact?.id}
        showScrollbar={showScrollbar}
        onOpenArchived={() => setIsArchivedOpen(true)}
        onSelectContact={(c) => {
          onSelectContact?.(c)
          setActiveContact(c)
        }}
        onUpdateContact={updateContact}
        onDeleteChat={deleteChat}
      />

      <SidebarFooter onOpenSettings={() => setIsSettingsOpen(true)} />

      <CreateTabSheet
        open={isSheetOpen}
        onOpenChange={setIsSheetOpen}
        contacts={contacts}
        onCreateTab={handleCreateTab}
      />

      <ArchivedChatsSheet
        open={isArchivedOpen}
        onOpenChange={setIsArchivedOpen}
        contacts={contacts}
        showScrollbar={showScrollbar}
        onSelectContact={(c) => {
          onSelectContact?.(c)
          setActiveContact(c)
        }}
        onUpdateContact={updateContact}
        onDeleteChat={deleteChat}
      />

      <UserSettingsSheet
        open={isSettingsOpen}
        onOpenChange={setIsSettingsOpen}
      />
    </aside>
  )
}

export default ChatSidebar
```

## Usage

```tsx
import { ChatSidebar } from "@/components/chat/sidebar/chat-sidebar"

export default function ChatSidebarExample() {
  return (
    <div className="w-[360px] h-[540px] rounded-2xl border border-border/80 overflow-hidden shadow-sm">
            <ChatSidebar />
          </div>
  )
}
```

## API Reference

### ChatSidebar

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| undefined` | - | Optional className prop. |
| `showScrollbar` | `boolean \| undefined` | `false` | Optional showScrollbar prop. |
| `onSelectContact` | `(contact: UserProfile) => void \| undefined` | - | Optional onSelectContact prop. |
