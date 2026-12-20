import { SidebarFooter } from "@/components/chat/sidebar/sidebar-footer"

export default function SidebarFooterExample() {
  return (
    <div className="w-full max-w-xs overflow-hidden rounded-xl border border-border/60">
      <SidebarFooter onOpenSettings={() => {}} />
    </div>
  )
}
