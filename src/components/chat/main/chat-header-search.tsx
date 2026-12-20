import * as React from "react"
import { motion } from "motion/react"
import {
  IconSearch,
  IconX,
  IconChevronUp,
  IconChevronDown,
} from "@tabler/icons-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { cn } from "cn"

export interface ChatHeaderSearchProps {
  isSearchOpen: boolean
  onToggleSearch?: (open: boolean) => void
  searchQuery: string
  onSearchQueryChange?: (query: string) => void
  searchMatchCount?: number
  searchMatchIndex?: number
  onNextMatch?: () => void
  onPrevMatch?: () => void
  className?: string
}

export function ChatHeaderSearch({
  isSearchOpen,
  onToggleSearch,
  searchQuery,
  onSearchQueryChange,
  searchMatchCount = 0,
  searchMatchIndex = 0,
  onNextMatch,
  onPrevMatch,
  className,
}: ChatHeaderSearchProps) {
  const searchInputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    if (isSearchOpen) {
      const timer = setTimeout(() => {
        searchInputRef.current?.focus()
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [isSearchOpen])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      onToggleSearch?.(false)
      onSearchQueryChange?.("")
    } else if (e.key === "Enter") {
      if (e.shiftKey) {
        onPrevMatch?.()
      } else {
        onNextMatch?.()
      }
    }
  }

  return (
    <motion.div
      initial={false}
      animate={{
        width: isSearchOpen ? 240 : 36,
      }}
      transition={{ type: "spring", stiffness: 450, damping: 30 }}
      className={cn(
        "relative flex h-9 items-center overflow-hidden rounded-full border transition-colors",
        isSearchOpen
          ? "border-border bg-secondary/80 shadow-xs"
          : "border-transparent bg-transparent hover:bg-muted/60",
        className
      )}
    >
      {/* Search trigger icon button */}
      <button
        type="button"
        onClick={() => {
          if (!isSearchOpen) {
            onToggleSearch?.(true)
          }
        }}
        className="flex size-9 shrink-0 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
        aria-label="Search conversation messages"
      >
        <IconSearch className="size-4.5" />
      </button>

      {/* Search input field visible only when open */}
      <InputGroup
        className={cn(
          "h-9 min-w-0 flex-1 border-0 bg-transparent pr-1.5 shadow-none transition-opacity duration-150 has-[[data-slot=input-group-control]:focus-visible]:border-transparent has-[[data-slot=input-group-control]:focus-visible]:ring-0",
          isSearchOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <InputGroupInput
          ref={searchInputRef}
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchQueryChange?.(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search messages..."
          tabIndex={isSearchOpen ? 0 : -1}
          className="h-9 px-0 text-sm"
        />

        {/* Match Counter & Next/Prev when there are results */}
        {searchQuery.trim().length > 0 && (
          <InputGroupAddon
            align="inline-end"
            className="gap-0.5 pr-0.5 text-sm font-medium select-none"
          >
            {searchMatchCount > 0 ? (
              <>
                <span className="mr-0.5 tabular-nums">
                  {searchMatchIndex + 1}/{searchMatchCount}
                </span>
                <button
                  type="button"
                  onClick={onPrevMatch}
                  className="cursor-pointer rounded-sm p-0.5 transition-colors hover:text-foreground"
                  title="Previous match (Shift+Enter)"
                >
                  <IconChevronUp className="size-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onNextMatch}
                  className="cursor-pointer rounded-sm p-0.5 transition-colors hover:text-foreground"
                  title="Next match (Enter)"
                >
                  <IconChevronDown className="size-3.5" />
                </button>
              </>
            ) : (
              <span className="text-muted-foreground/80">0</span>
            )}
          </InputGroupAddon>
        )}

        {/* Close / Clear Search Button */}
        <button
          type="button"
          onClick={() => {
            if (searchQuery) {
              onSearchQueryChange?.("")
            } else {
              onToggleSearch?.(false)
            }
          }}
          className="shrink-0 cursor-pointer rounded-sm p-0.5 text-muted-foreground transition-colors hover:text-foreground"
          title={searchQuery ? "Clear search" : "Close search"}
        >
          <IconX className="size-3.5" />
        </button>
      </InputGroup>
    </motion.div>
  )
}

export default ChatHeaderSearch
