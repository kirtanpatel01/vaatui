import * as React from "react"
import { SidebarHeader } from "@/components/chat/sidebar/header/sidebar-header"
import { DEFAULT_FILTER_TABS } from "@/components/chat/sidebar/header/filter-tabs"

export default function SidebarHeaderExample() {
  const [activeTab, setActiveTab] = React.useState("all")
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-xl border border-border/60 bg-background">
      <SidebarHeader
        tabs={DEFAULT_FILTER_TABS}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onAddTab={() => {}}
      />
    </div>
  )
}
