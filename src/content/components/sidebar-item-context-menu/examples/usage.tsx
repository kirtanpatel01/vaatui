import { SidebarItemContextMenu } from "@/components/chat/sidebar/sidebar-item-context-menu"
import { Button } from "@/components/ui/button"
import { Popover, PopoverTrigger } from "@/components/ui/popover"
import { MOCK_CONTACTS } from "@/data/mock-contacts"

export default function SidebarItemContextMenuExample() {
  return (
    <Popover defaultOpen>
      <PopoverTrigger
        render={<Button variant="secondary">Open Chat Menu</Button>}
      />
      <SidebarItemContextMenu
        contact={MOCK_CONTACTS[0]}
        onTogglePin={() => {}}
        onToggleMute={() => {}}
        onToggleUnread={() => {}}
        onToggleArchive={() => {}}
        onDelete={() => {}}
      />
    </Popover>
  )
}
