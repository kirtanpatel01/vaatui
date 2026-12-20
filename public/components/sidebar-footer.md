# Sidebar Footer

Bottom profile card with user avatar, status pill, and settings gear launcher.

## Installation

### CLI

```bash
npx shadcn@latest add kirtanpatel01/vaatui/sidebar-footer
```

### Manual

1. Install the following dependencies:

```bash
npm install cn
```

Copy `components/chat/sidebar/sidebar-footer.tsx` into your project:

```tsx
import { useChatStore } from "@/stores/chat-store"
import { cn } from "cn"

export interface SidebarFooterProps {
  className?: string
  onOpenSettings?: () => void
}

export function SidebarFooter({ className, onOpenSettings }: SidebarFooterProps) {
  const currentUser = useChatStore((s) => s.currentUser)

  return (
    <div
      className={cn(
        "p-2 border-t border-border/40 bg-background/80 backdrop-blur-xs flex items-center justify-between gap-2 shrink-0 select-none",
        className
      )}
    >
      {/* Clickable Profile Card */}
      <button
        type="button"
        onClick={onOpenSettings}
        className="flex items-center gap-2.5 min-w-0 flex-1 p-1 rounded-lg hover:bg-muted/60 transition-colors text-left cursor-pointer group"
        title="Open Settings & Profile"
      >
        {/* User Avatar */}
        <div className="relative flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold text-xs overflow-hidden">
          {currentUser.avatar ? (
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="size-full object-cover"
            />
          ) : (
            <span>
              {currentUser.name
                .split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join("")}
            </span>
          )}
          <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full bg-online ring-2 ring-background" />
        </div>

        {/* User Info */}
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold leading-tight text-foreground truncate group-hover:text-primary transition-colors">
            {currentUser.name}
          </p>
          <p className="text-xs text-muted-foreground truncate">
            {currentUser.thought || currentUser.phone || currentUser.username}
          </p>
        </div>
      </button>

    </div>
  )
}

export default SidebarFooter
```

## Usage

```tsx
import { SidebarFooter } from "@/components/chat/sidebar/sidebar-footer"

export default function SidebarFooterExample() {
  return (
    <div className="w-full max-w-xs rounded-xl border border-border/60 overflow-hidden">
            <SidebarFooter onOpenSettings={() => {}} />
          </div>
  )
}
```

## API Reference

### SidebarFooter

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| undefined` | - | Optional className prop. |
| `onOpenSettings` | `() => void \| undefined` | - | Optional onOpenSettings prop. |
