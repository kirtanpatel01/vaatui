import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  IconX,
  IconUsers,
  IconSpeakerphone,
  IconPlus,
} from "@tabler/icons-react"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { type UserProfile } from "@/data/mock-contacts"
import { cn } from "cn"

export const CreateTabButton = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof Button>
>(({ className, ...props }, ref) => {
  return (
    <Button
      ref={ref}
      variant="secondary"
      size="icon"
      className={cn("shrink-0", className)}
      aria-label="Add tab"
      {...props}
    >
      <IconPlus />
    </Button>
  )
})
CreateTabButton.displayName = "CreateTabButton"

export const CreateTabDropdownItem = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<typeof DropdownMenuItem>
>(({ className, children, ...props }, ref) => {
  return (
    <DropdownMenuItem ref={ref} className={className} {...props}>
      <IconPlus className="size-4" />
      {children ?? <span>Add tab</span>}
    </DropdownMenuItem>
  )
})
CreateTabDropdownItem.displayName = "CreateTabDropdownItem"

interface CreateTabSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  contacts: UserProfile[]
  onCreateTab: (name: string, selectedContactIds: string[]) => void
}

export function CreateTabSheet({
  open,
  onOpenChange,
  contacts,
  onCreateTab,
}: CreateTabSheetProps) {
  const [tabName, setTabName] = React.useState("")
  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(new Set())

  // Reset state when sheet opens
  React.useEffect(() => {
    if (open) {
      setTabName("")
      setSelectedIds(new Set())
    }
  }, [open])

  const toggleContact = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = tabName.trim()
    if (!trimmed) return
    onCreateTab(trimmed, Array.from(selectedIds))
    onOpenChange(false)
  }

  // Handle ESC key to close
  React.useEffect(() => {
    if (!open) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onOpenChange(false)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [open, onOpenChange])

  return (
    <div
      aria-hidden={!open}
      className={cn(
        "absolute inset-0 z-30 flex flex-col rounded-xl bg-popover text-popover-foreground shadow-xl transition-all duration-200 ease-in-out",
        open
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-4 opacity-0"
      )}
    >
      {/* Header */}
      <div className="relative flex shrink-0 items-center justify-between border-b p-4 pb-3">
        <div>
          <h3 className="font-heading text-base leading-none font-medium text-foreground">
            New Filter Tab
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Select conversations for this tab.
          </p>
        </div>

        <Button
          type="button"
          variant="secondary"
          size="icon-sm"
          className="shrink-0"
          onClick={() => onOpenChange(false)}
          aria-label="Close"
        >
          <IconX />
        </Button>
      </div>

      {/* Form Content */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-1 flex-col justify-between overflow-hidden"
      >
        <ScrollArea className="min-h-0 flex-1">
          <div className="space-y-4 p-4">
            <div className="space-y-1.5">
              <label
                htmlFor="tab-name-input"
                className="text-sm font-medium text-foreground"
              >
                Tab Name
              </label>
              <Input
                id="tab-name-input"
                value={tabName}
                onChange={(e) => setTabName(e.target.value)}
                placeholder="e.g. Work, Family, VIPs..."
                autoFocus={open}
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">
                  Include Conversations ({selectedIds.size})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIds(
                      selectedIds.size === contacts.length
                        ? new Set()
                        : new Set(contacts.map((c) => c.id))
                    )
                  }
                  className="cursor-pointer text-sm font-medium text-primary hover:underline"
                >
                  {selectedIds.size === contacts.length
                    ? "Deselect All"
                    : "Select All"}
                </button>
              </div>

              <div className="space-y-1">
                {contacts.map((contact) => {
                  const isSelected = selectedIds.has(contact.id)
                  return (
                    <button
                      key={contact.id}
                      type="button"
                      onClick={() => toggleContact(contact.id)}
                      className={cn(
                        "flex w-full cursor-pointer items-center gap-2.5 rounded-xl p-2 text-left transition-colors select-none",
                        isSelected
                          ? "bg-secondary"
                          : "text-muted-foreground hover:bg-muted/60"
                      )}
                    >
                      <Checkbox
                        checked={isSelected}
                        onCheckedChange={() => toggleContact(contact.id)}
                        onClick={(e) => e.stopPropagation()}
                      />

                      <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold">
                        {contact.type === "group" ? (
                          <IconUsers className="size-4 text-muted-foreground" />
                        ) : contact.type === "announcement" ? (
                          <IconSpeakerphone className="size-4 text-muted-foreground" />
                        ) : (
                          <span>{contact.name[0]}</span>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm text-foreground">
                          {contact.name}
                        </p>
                        <p className="truncate text-sm text-muted-foreground">
                          {contact.lastMessage.text}
                        </p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </ScrollArea>

        {/* Footer Actions */}
        <div className="flex shrink-0 justify-end gap-2 border-t bg-popover p-4">
          <Button
            type="button"
            variant="secondary"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={!tabName.trim()}>
            Create Tab
          </Button>
        </div>
      </form>
    </div>
  )
}

export default CreateTabSheet
