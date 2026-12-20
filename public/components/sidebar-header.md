# Sidebar Header

Top sidebar header with search input, compose new chat button, and filter tabs.

## Installation

### CLI

```bash
npx shadcn@latest add kirtanpatel01/vaatui/sidebar-header
```

### Manual

1. Install the following dependencies:

```bash
npm install cn
```

Copy `components/chat/sidebar/header/sidebar-header.tsx` into your project:

```tsx
import * as React from "react"
import SidebarSearch from "./sidebar-search"
import QuickCompose from "./quick-compose"
import FilterTabs, { type FilterTabItem } from "./filter-tabs"
import { cn } from "cn"

interface SidebarHeaderProps extends React.ComponentProps<"div"> {
  searchValue?: string
  onSearchChange?: (event: React.ChangeEvent<HTMLInputElement>) => void
  onSearch?: (value: string) => void
  onNewChat?: () => void
  onSelectContact?: (contact: { name: string; phone: string }) => void
  tabs?: FilterTabItem[]
  activeTab?: string
  onTabChange?: (tabId: string) => void
  onAddTab?: () => void
}

function SidebarHeader({
  className,
  searchValue,
  onSearchChange,
  onSearch,
  onNewChat,
  onSelectContact,
  tabs,
  activeTab,
  onTabChange,
  onAddTab,
  ...props
}: SidebarHeaderProps) {
  return (
    <div className={cn("space-y-2 p-2 min-w-0 shrink-0", className)} {...props}>
      <div className="flex gap-2 min-w-0">
        <SidebarSearch
          value={searchValue}
          onChange={onSearchChange}
          onSearch={onSearch}
        />
        <QuickCompose onOpen={onNewChat} onSelectContact={onSelectContact} />
      </div>

      <FilterTabs
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={onTabChange}
        onAddTab={onAddTab}
      />
    </div>
  )
}

export { SidebarHeader }
export default SidebarHeader
```

## Usage

```tsx
import * as React from "react"
import { Component } from "@/components/chat/sidebar/header/sidebar-header"
import { SidebarHeader } from "@/components/chat/sidebar/header/sidebar-header"
import { DEFAULT_FILTER_TABS } from "@/components/chat/sidebar/header/filter-tabs"

export default function ComponentExample() {
  const [activeTab, setActiveTab] = React.useState("all")
        return (
          <div className="w-full max-w-sm rounded-xl border border-border/60 bg-background overflow-hidden">
            <SidebarHeader
              tabs={DEFAULT_FILTER_TABS}
              activeTab={activeTab}
              onTabChange={setActiveTab}
              onAddTab={() => {}}
            />
          </div>
        )
}
```

## API Reference

### Component

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `searchValue` | `string \| undefined` | - | Optional searchValue prop. |
| `onSearchChange` | `(event: React.ChangeEvent<HTMLInputElement>) => void \| undefined` | - | Optional onSearchChange prop. |
| `onSearch` | `(value: string) => void \| undefined` | - | Optional onSearch prop. |
| `onNewChat` | `() => void \| undefined` | - | Optional onNewChat prop. |
| `onSelectContact` | `(contact: { name: string; phone: string }) => void \| undefined` | - | Optional onSelectContact prop. |
| `tabs` | `FilterTabItem[] \| undefined` | - | Optional tabs prop. |
| `activeTab` | `string \| undefined` | - | Optional activeTab prop. |
| `onTabChange` | `(tabId: string) => void \| undefined` | - | Optional onTabChange prop. |
| `onAddTab` | `() => void \| undefined` | - | Optional onAddTab prop. |
