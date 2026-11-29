import { cn } from "cn"

export interface UnreadDividerProps {
  count?: number
  className?: string
}

export function UnreadDivider({ count = 1, className }: UnreadDividerProps) {
  return (
    <div className={cn("flex items-center gap-3 my-3 select-none", className)}>
      <div className="h-px flex-1 bg-primary/30" />
      <span className="rounded-full bg-primary/10 px-3 py-0.5 text-xs font-medium text-primary">
        {count} unread {count === 1 ? "message" : "messages"}
      </span>
      <div className="h-px flex-1 bg-primary/30" />
    </div>
  )
}

export default UnreadDivider
