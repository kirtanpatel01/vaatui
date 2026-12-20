import * as React from "react"
import { type GroupMember } from "@/data/mock-contacts"
import { IconAt } from "@tabler/icons-react"
import { cn } from "cn"

export interface MentionAutocompleteProps {
  open: boolean
  members: GroupMember[]
  filterText?: string
  onSelectMember: (member: GroupMember) => void
  onClose: () => void
}

export function MentionAutocomplete({
  open,
  members,
  filterText = "",
  onSelectMember,
  onClose,
}: MentionAutocompleteProps) {
  const [selectedIndex, setSelectedIndex] = React.useState(0)
  const containerRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (!open) return
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        onClose()
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [open, onClose])

  const filteredMembers = React.useMemo(() => {
    const q = filterText.toLowerCase().trim()
    const allOption: GroupMember = { id: "all", name: "all" }
    const base = !q || "all".includes(q) ? [allOption, ...members] : members
    if (!q) return base
    return base.filter((m) => m.name.toLowerCase().includes(q))
  }, [members, filterText])

  React.useEffect(() => {
    setSelectedIndex(0)
  }, [filterText, open])

  // Handle keyboard up/down/enter
  React.useEffect(() => {
    if (!open) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (filteredMembers.length === 0) return

      if (e.key === "ArrowDown") {
        e.preventDefault()
        setSelectedIndex((prev) => (prev + 1) % filteredMembers.length)
      } else if (e.key === "ArrowUp") {
        e.preventDefault()
        setSelectedIndex(
          (prev) => (prev - 1 + filteredMembers.length) % filteredMembers.length
        )
      } else if (e.key === "Enter" || e.key === "Tab") {
        e.preventDefault()
        if (filteredMembers[selectedIndex]) {
          onSelectMember(filteredMembers[selectedIndex])
        }
      } else if (e.key === "Escape") {
        e.preventDefault()
        onClose()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [open, filteredMembers, selectedIndex, onSelectMember, onClose])

  if (!open || filteredMembers.length === 0) return null

  return (
    <div
      ref={containerRef}
      className="absolute bottom-full left-12 z-50 mb-2 w-64 rounded-2xl border border-border/80 bg-popover p-1.5 shadow-xl"
    >
      <div className="mb-1 flex items-center gap-1 border-b border-border/40 px-2 py-1 text-sm font-semibold tracking-wider text-muted-foreground">
        <IconAt className="size-3 text-primary" />
        <span>Mention member</span>
      </div>

      <div className="no-scrollbar max-h-48 space-y-0.5 overflow-y-auto">
        {filteredMembers.map((member, idx) => {
          const isSelected = idx === selectedIndex

          return (
            <button
              key={member.id}
              type="button"
              onClick={() => onSelectMember(member)}
              onMouseEnter={() => setSelectedIndex(idx)}
              className={cn(
                "flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-left text-sm transition-colors select-none",
                isSelected
                  ? "bg-accent font-medium text-accent-foreground"
                  : "text-foreground hover:bg-muted/60"
              )}
            >
              <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                {member.name[0]}
              </div>

              <span className="flex-1 truncate">{member.name}</span>

              {member.role === "admin" && (
                <span className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-sm text-muted-foreground">
                  admin
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default MentionAutocomplete
