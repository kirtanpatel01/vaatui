import { useChatStore } from "@/stores/chat-store"
import { cn } from "cn"

export interface SidebarFooterProps {
  className?: string
  onOpenSettings?: () => void
}

export function SidebarFooter({
  className,
  onOpenSettings,
}: SidebarFooterProps) {
  const currentUser = useChatStore((s) => s.currentUser)

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-between gap-2 border-t border-border/40 bg-background/80 p-2 backdrop-blur-xs select-none",
        className
      )}
    >
      {/* Clickable Profile Card */}
      <button
        type="button"
        onClick={onOpenSettings}
        className="group flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 rounded-lg p-1 text-left transition-colors hover:bg-muted/60"
        title="Open Settings & Profile"
      >
        {/* User Avatar */}
        <div className="relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary text-xs font-semibold text-primary-foreground">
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
          <span className="absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full bg-online ring-2 ring-background" />
        </div>

        {/* User Info */}
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs leading-tight font-semibold text-foreground transition-colors group-hover:text-primary">
            {currentUser.name}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {currentUser.thought || currentUser.phone || currentUser.username}
          </p>
        </div>
      </button>
    </div>
  )
}

export default SidebarFooter
