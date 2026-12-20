import { SidebarMainItem } from "@/components/chat/sidebar/sidebar-main-item"
import { MOCK_CONTACTS } from "@/data/mock-contacts"

export default function SidebarMainItemExample() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2 rounded-xl border border-border/60 bg-background p-2">
      <SidebarMainItem contact={MOCK_CONTACTS[0]} />
      <SidebarMainItem contact={MOCK_CONTACTS[1]} isActive />
      <SidebarMainItem contact={MOCK_CONTACTS[3]} />
    </div>
  )
}
