import * as React from "react"
import { type UserProfile, type MessageContentType } from "@/data/mock-contacts"
import { formatChatTimestamp } from "@/lib/format-date"
import { Popover, PopoverTrigger } from "@/components/ui/popover"
import {
  IconAt,
  IconBellOff,
  IconEdit,
  IconFileText,
  IconMicrophone,
  IconPhoto,
  IconPin,
  IconVideo,
} from "@tabler/icons-react"
import { cva, type VariantProps } from "class-variance-authority"
import { DeliveryStatusIcon } from "@/components/chat/main/message-feed/delivery-status-icon"
import { ChatAvatar } from "@/components/chat/ui/chat-avatar"
import { TypingIndicator } from "@/components/chat/ui/typing-indicator"
import { SidebarItemContextMenu } from "./sidebar-item-context-menu"
import { cn } from "cn"

export const sidebarMainItemVariants = cva(
  "group relative flex w-full items-center gap-3 rounded-2xl p-2.5 text-left transition-colors outline-none select-none focus-visible:ring-2 focus-visible:ring-ring",
  {
    variants: {
      variant: {
        default: "hover:bg-muted/60 active:bg-muted",
        active: "bg-secondary",
        ghost: "hover:bg-transparent",
      },
      size: {
        default: "gap-3 p-2.5",
        compact: "gap-2.5 p-2",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface SidebarMainItemProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof sidebarMainItemVariants> {
  contact: UserProfile
  isActive?: boolean
  isMenuOpen?: boolean
  onMenuOpenChange?: (open: boolean) => void
  onUpdateContact?: (updated: UserProfile) => void
  onDeleteChat?: (contactId: string) => void
}

function MediaIcon({ type }: { type?: MessageContentType }) {
  if (!type || type === "text") return null

  switch (type) {
    case "photo":
      return <IconPhoto className="size-3.5 shrink-0 text-muted-foreground" />
    case "video":
      return <IconVideo className="size-3.5 shrink-0 text-muted-foreground" />
    case "audio":
      return (
        <IconMicrophone className="size-3.5 shrink-0 text-muted-foreground" />
      )
    case "file":
      return (
        <IconFileText className="size-3.5 shrink-0 text-muted-foreground" />
      )
    default:
      return null
  }
}

export function SidebarMainItem({
  contact,
  isActive = false,
  isMenuOpen: controlledMenuOpen,
  onMenuOpenChange,
  variant,
  size,
  className,
  onClick,
  onUpdateContact,
  onDeleteChat,
  ...props
}: SidebarMainItemProps) {
  const { lastMessage } = contact
  const effectiveVariant = isActive ? "active" : (variant ?? "default")
  const [internalPopoverOpen, setInternalPopoverOpen] = React.useState(false)

  const isMenuOpen =
    controlledMenuOpen !== undefined ? controlledMenuOpen : internalPopoverOpen
  const setMenuOpen = (open: boolean, eventDetails?: any) => {
    // PopoverTrigger internally triggers on normal left-click ('trigger-press')
    // We strictly block opening via standard click! It must ONLY open via context-menu (right click / two-finger tap) or long-press.
    if (open && eventDetails?.reason === "trigger-press") {
      return
    }

    if (controlledMenuOpen === undefined) {
      setInternalPopoverOpen(open)
    }
    onMenuOpenChange?.(open)
  }

  // Long press detection for mobile devices (500ms hold)
  const longPressTimerRef = React.useRef<NodeJS.Timeout | null>(null)
  const isLongPressRef = React.useRef(false)

  const handleTouchStart = () => {
    isLongPressRef.current = false
    longPressTimerRef.current = setTimeout(() => {
      isLongPressRef.current = true
      setMenuOpen(true)
    }, 500)
  }

  const handleTouchEnd = () => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current)
      longPressTimerRef.current = null
    }
  }

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setMenuOpen(true)
  }

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // If long press just triggered, suppress standard click
    if (isLongPressRef.current) {
      isLongPressRef.current = false
      return
    }
    onClick?.(e)
  }

  // Action handlers
  const handleTogglePin = (e?: React.MouseEvent) => {
    e?.stopPropagation()
    setMenuOpen(false)
    onUpdateContact?.({
      ...contact,
      isPinned: !contact.isPinned,
    })
  }

  const handleToggleMute = (e?: React.MouseEvent) => {
    e?.stopPropagation()
    setMenuOpen(false)
    onUpdateContact?.({
      ...contact,
      isMuted: !contact.isMuted,
    })
  }

  const handleToggleUnread = (e?: React.MouseEvent) => {
    e?.stopPropagation()
    setMenuOpen(false)
    const isCurrentlyUnread = Boolean(
      contact.unreadCount && contact.unreadCount > 0
    )
    onUpdateContact?.({
      ...contact,
      unreadCount: isCurrentlyUnread ? 0 : 1,
    })
  }

  const handleToggleArchive = (e?: React.MouseEvent) => {
    e?.stopPropagation()
    setMenuOpen(false)
    const isArchived = contact.tabs.includes("archived")
    const newTabs = isArchived
      ? contact.tabs.filter((t) => t !== "archived")
      : [...contact.tabs, "archived"]
    onUpdateContact?.({
      ...contact,
      tabs: newTabs,
    })
  }

  const handleDelete = (e?: React.MouseEvent) => {
    e?.stopPropagation()
    setMenuOpen(false)
    onDeleteChat?.(contact.id)
  }

  const isArchived = contact.tabs.includes("archived")
  const isUnread = Boolean(contact.unreadCount && contact.unreadCount > 0)

  return (
    <Popover open={isMenuOpen} onOpenChange={setMenuOpen}>
      <PopoverTrigger
        nativeButton={true}
        render={
          <button
            type="button"
            className={cn(
              sidebarMainItemVariants({
                variant: effectiveVariant,
                size,
                className,
              })
            )}
            onClick={handleClick}
            onContextMenu={handleContextMenu}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
            {...props}
          />
        }
      >
        {/* Avatar Container */}
        <ChatAvatar
          contact={contact}
          size={size === "compact" ? "sm" : "default"}
          showStatus
        />

        {/* Main Details */}
        <div className="min-w-0 flex-1">
          {/* Row 1: Contact Name + Timestamp */}
          <div className="flex items-center justify-between gap-1">
            <h4 className="truncate text-sm leading-tight font-semibold text-foreground">
              {contact.name}
            </h4>
            <span
              className={cn(
                "shrink-0 text-xs font-normal",
                contact.unreadCount && contact.unreadCount > 0
                  ? "font-medium text-primary"
                  : "text-muted-foreground"
              )}
            >
              {formatChatTimestamp(lastMessage.time)}
            </span>
          </div>

          {/* Row 2: Message preview + Badges / Pin / Mute */}
          <div className="mt-1 flex items-center justify-between gap-1.5">
            <SidebarItemPreview lastMessage={lastMessage} />
            <SidebarItemBadges contact={contact} />
          </div>
        </div>
      </PopoverTrigger>

      {/* Popover Menu with Quick Actions */}
      <SidebarItemContextMenu
        contact={contact}
        onTogglePin={handleTogglePin}
        onToggleMute={handleToggleMute}
        onToggleUnread={handleToggleUnread}
        onToggleArchive={handleToggleArchive}
        onDelete={handleDelete}
      />
    </Popover>
  )
}

export function SidebarItemPreview({
  lastMessage,
}: {
  lastMessage: UserProfile["lastMessage"]
}) {
  return (
    <div className="flex min-w-0 items-center gap-1 text-xs">
      {lastMessage.isSentByMe && (
        <DeliveryStatusIcon status={lastMessage.status ?? "sent"} />
      )}

      {lastMessage.isTyping ? (
        <TypingIndicator variant="text" />
      ) : lastMessage.isDraft ? (
        <span className="truncate font-medium text-starred">
          Draft:{" "}
          <span className="font-normal text-muted-foreground">
            {lastMessage.text}
          </span>
        </span>
      ) : (
        <span className="flex items-center gap-1 truncate text-muted-foreground">
          <MediaIcon type={lastMessage.contentType} />
          {lastMessage.emoji ? `${lastMessage.emoji} ` : ""}
          {lastMessage.authorPrefix ? (
            <span className="font-normal text-muted-foreground">
              {lastMessage.authorPrefix}
            </span>
          ) : null}
          <span className="truncate">{lastMessage.text}</span>
        </span>
      )}
    </div>
  )
}

export function SidebarItemBadges({ contact }: { contact: UserProfile }) {
  return (
    <div className="flex shrink-0 items-center gap-1">
      {contact.hasMention && (
        <span
          title="Mentioned"
          className="flex size-4 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary"
        >
          <IconAt className="size-2.5 stroke-[3]" />
        </span>
      )}

      {contact.isMuted && (
        <IconBellOff className="size-3.5 text-muted-foreground/70" />
      )}

      {contact.isPinned && (
        <IconPin className="size-3.5 rotate-45 text-muted-foreground/80" />
      )}

      {contact.unreadCount && contact.unreadCount > 0 ? (
        <span
          className={cn(
            "flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-xs leading-none font-bold select-none",
            contact.isMuted
              ? "bg-muted-foreground/30 text-muted-foreground"
              : "bg-primary text-primary-foreground"
          )}
        >
          {contact.unreadCount > 99 ? "99+" : contact.unreadCount}
        </span>
      ) : null}
    </div>
  )
}

export default SidebarMainItem
