# Sidebar Search

Search bar with focus keyboard shortcut pill (`/`) and instant filter callback.

## Installation

### CLI

```bash
npx shadcn@latest add kirtanpatel01/vaatui/sidebar-search
```

### Manual

1. Install the following dependencies:

```bash
npm install @tabler/icons-react cn
```

Copy `components/chat/sidebar/header/sidebar-search.tsx` into your project:

```tsx
import * as React from "react"
import { IconCornerDownLeft, IconSearch } from "@tabler/icons-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"
import { cn } from "cn"

interface SidebarSearchProps extends React.ComponentProps<"div"> {
  value?: string
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void
  onSearch?: (value: string) => void
  placeholder?: string
}

function SidebarSearch({
  className,
  value,
  onChange,
  onSearch,
  placeholder = "Search...",
  ...props
}: SidebarSearchProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      onSearch?.(e.currentTarget.value)
    }
  }

  return (
    <div className={cn("min-w-0 flex-1", className)} {...props}>
      <InputGroup className="w-full">
        <InputGroupAddon>
          <IconSearch />
        </InputGroupAddon>
        <InputGroupInput
          id="sidebar-search-input"
          value={value}
          onChange={onChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
        />
        <InputGroupAddon align="inline-end">
          <Kbd>
            <IconCornerDownLeft />
            Enter
          </Kbd>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

export { SidebarSearch }
export default SidebarSearch
```

## Usage

```tsx
import { Component } from "@/components/chat/sidebar/header/sidebar-search"
import { SidebarSearch } from "@/components/chat/sidebar/header/sidebar-search"

export default function ComponentExample() {
  return (
    <div className="w-full max-w-xs">
            <SidebarSearch value="" onChange={() => {}} />
          </div>
  )
}
```

## API Reference

### Component

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| undefined` | - | Optional value prop. |
| `onChange` | `(event: React.ChangeEvent<HTMLInputElement>) => void \| undefined` | - | Optional onChange prop. |
| `onSearch` | `(value: string) => void \| undefined` | - | Optional onSearch prop. |
| `placeholder` | `string \| undefined` | - | Optional placeholder prop. |
