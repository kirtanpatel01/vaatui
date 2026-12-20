import * as React from "react"
import {
  FilterTabs,
  DEFAULT_FILTER_TABS,
} from "@/components/chat/sidebar/header/filter-tabs"

export default function FilterTabsExample() {
  const [activeTab, setActiveTab] = React.useState("all")
  return (
    <div className="w-full max-w-sm rounded-xl border border-border/60 bg-background p-3">
      <FilterTabs
        tabs={DEFAULT_FILTER_TABS}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onAddTab={() => {}}
      />
    </div>
  )
}
