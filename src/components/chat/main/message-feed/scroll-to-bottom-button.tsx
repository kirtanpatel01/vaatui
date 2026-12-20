import { IconChevronDown } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { cn } from "cn"

export interface ScrollToBottomButtonProps {
  visible?: boolean
  unreadCount?: number
  onClick?: () => void
  className?: string
}

export function ScrollToBottomButton({
  visible = true,
  unreadCount = 0,
  onClick,
  className,
}: ScrollToBottomButtonProps) {
  if (!visible) return null

  return (
    <Button
      type="button"
      variant="secondary"
      size="icon"
      onClick={onClick}
      aria-label="Scroll to bottom"
      className={cn(
        "relative cursor-pointer rounded-full border border-border/60 bg-background shadow-md transition-all duration-100 hover:bg-accent active:scale-[0.97]",
        className
      )}
    >
      <IconChevronDown className="size-4" />
      {unreadCount > 0 && (
        <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] leading-none font-bold text-primary-foreground">
          {unreadCount > 99 ? "99+" : unreadCount}
        </span>
      )}
    </Button>
  )
}

export default ScrollToBottomButton
