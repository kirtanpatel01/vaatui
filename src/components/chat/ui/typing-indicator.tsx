import * as React from "react"
import { cn } from "cn"

export interface TypingIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "dots" | "text" | "full"
  text?: string
}

export function TypingIndicator({
  variant = "text",
  text = "Typing",
  className,
  ...props
}: TypingIndicatorProps) {
  if (variant === "dots") {
    return (
      <div
        role="status"
        aria-label={text}
        className={cn(
          "inline-flex items-center gap-1 rounded-2xl rounded-tl-xs bg-secondary px-3 py-2.5",
          className
        )}
        {...props}
      >
        <span className="size-1.5 rounded-full bg-muted-foreground/70 animate-bounce [animation-delay:-0.3s]" />
        <span className="size-1.5 rounded-full bg-muted-foreground/70 animate-bounce [animation-delay:-0.15s]" />
        <span className="size-1.5 rounded-full bg-muted-foreground/70 animate-bounce" />
      </div>
    )
  }

  return (
    <span
      role="status"
      aria-label={text}
      className={cn("text-xs text-online font-medium", className)}
      {...props}
    >
      {text}
    </span>
  )
}

export default TypingIndicator
