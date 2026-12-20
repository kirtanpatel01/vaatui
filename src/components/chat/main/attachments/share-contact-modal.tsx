import * as React from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { IconUserPlus, IconSearch, IconCheck } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { type UserProfile } from "@/data/mock-contacts"
import { cn } from "cn"

export const ShareContactModalTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof Button>
>(({ className, ...props }, ref) => (
  <Button
    ref={ref}
    type="button"
    variant="secondary"
    size="icon"
    className={cn("shrink-0", className)}
    aria-label="Share contact"
    {...props}
  >
    <IconUserPlus className="size-4" />
  </Button>
))
ShareContactModalTrigger.displayName = "ShareContactModalTrigger"

export const ShareContactModalMenuItem = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, children, ...props }, ref) => (
  <button
    ref={ref}
    type="button"
    className={cn(
      "flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-left text-foreground transition-colors select-none hover:bg-muted",
      className
    )}
    {...props}
  >
    <IconUserPlus className="size-4 text-muted-foreground" />
    <span>{children ?? "Contact"}</span>
  </button>
))
ShareContactModalMenuItem.displayName = "ShareContactModalMenuItem"

export interface ShareContactModalProps {
  contacts: UserProfile[]
  open: boolean
  onOpenChange: (open: boolean) => void
  onShareContact: (contact: UserProfile) => void
}

export function ShareContactModal({
  contacts,
  open,
  onOpenChange,
  onShareContact,
}: ShareContactModalProps) {
  const [query, setQuery] = React.useState("")
  const [selectedContact, setSelectedContact] =
    React.useState<UserProfile | null>(null)

  React.useEffect(() => {
    if (open) {
      setQuery("")
      setSelectedContact(null)
    }
  }, [open])

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return contacts.filter((c) => c.type === "direct")
    return contacts.filter(
      (c) =>
        c.type === "direct" &&
        (c.name.toLowerCase().includes(q) || c.phone?.toLowerCase().includes(q))
    )
  }, [contacts, query])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[75vh] flex-col gap-0 overflow-hidden p-0 sm:max-w-sm">
        {/* Header */}
        <DialogHeader className="border-b p-4">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <IconUserPlus className="size-4" />
            </div>
            <DialogTitle className="text-sm font-semibold text-foreground">
              Share Contact
            </DialogTitle>
          </div>
        </DialogHeader>

        {/* Search Bar */}
        <div className="border-b p-3">
          <div className="relative">
            <IconSearch className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search contacts..."
              className="h-8 w-full rounded-xl border border-border/80 bg-muted/30 pr-3 pl-8 text-sm text-foreground transition-colors placeholder:text-muted-foreground focus:border-primary/80 focus:outline-hidden"
            />
          </div>
        </div>

        {/* Contact list */}
        <div className="no-scrollbar flex-1 space-y-1 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-sm text-muted-foreground">
              No contacts found
            </div>
          ) : (
            filtered.map((c) => {
              const isSelected = selectedContact?.id === c.id

              return (
                <div
                  key={c.id}
                  onClick={() => setSelectedContact(c)}
                  className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl p-2.5 transition-colors select-none hover:bg-muted/60"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold text-foreground">
                      {c.name[0]}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {c.name}
                      </p>
                      <p className="truncate text-sm text-muted-foreground">
                        {c.phone || "+91 98250 11223"}
                      </p>
                    </div>
                  </div>

                  <div className="flex size-5 shrink-0 items-center justify-center rounded-full border border-border">
                    {isSelected && (
                      <div className="flex size-3 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <IconCheck className="size-2 stroke-[3]" />
                      </div>
                    )}
                  </div>
                </div>
              )
            })
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 border-t bg-muted/30 p-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onOpenChange(false)}
            className="cursor-pointer"
          >
            Cancel
          </Button>
          <Button
            size="sm"
            disabled={!selectedContact}
            onClick={() => {
              if (selectedContact) {
                onShareContact(selectedContact)
                onOpenChange(false)
              }
            }}
            className="cursor-pointer bg-primary text-primary-foreground"
          >
            Share
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default ShareContactModal
