# Share Contact

Modal dialog to select and share a contact profile card with direct search.

## Installation

### CLI

```bash
npx shadcn@latest add kirtanpatel01/vaatui/share-contact-modal
```

### Manual

1. Install the following dependencies:

```bash
npm install @tabler/icons-react cn
```

Copy `components/chat/main/attachments/share-contact-modal.tsx` into your project:

```tsx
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
      "flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-foreground hover:bg-muted transition-colors cursor-pointer select-none",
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
  const [selectedContact, setSelectedContact] = React.useState<UserProfile | null>(null)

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
      <DialogContent className="p-0 overflow-hidden sm:max-w-sm gap-0 flex flex-col max-h-[75vh]">
        {/* Header */}
        <DialogHeader className="p-4 border-b">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <IconUserPlus className="size-4" />
            </div>
            <DialogTitle className="text-sm font-semibold text-foreground">Share Contact</DialogTitle>
          </div>
        </DialogHeader>

        {/* Search Bar */}
        <div className="p-3 border-b">
          <div className="relative">
            <IconSearch className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search contacts..."
              className="w-full h-8 pl-8 pr-3 rounded-xl bg-muted/30 border border-border/80 text-sm text-foreground placeholder:text-muted-foreground focus:outline-hidden focus:border-primary/80 transition-colors"
            />
          </div>
        </div>

        {/* Contact list */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1 no-scrollbar">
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
                  className="flex items-center justify-between gap-3 p-2.5 rounded-2xl hover:bg-muted/60 transition-colors cursor-pointer select-none"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted font-semibold text-sm text-foreground">
                      {c.name[0]}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground truncate">{c.name}</p>
                      <p className="text-sm text-muted-foreground truncate">{c.phone || "+91 98250 11223"}</p>
                    </div>
                  </div>

                  <div className="flex size-5 shrink-0 items-center justify-center rounded-full border border-border">
                    {isSelected && (
                      <div className="size-3 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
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
        <div className="flex items-center justify-end gap-2 p-3 bg-muted/30 border-t">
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
            className="bg-primary text-primary-foreground cursor-pointer"
          >
            Share
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default ShareContactModal
```

## Usage

```tsx
import * as React from "react"
import { ShareContactModal } from "@/components/chat/main/attachments/share-contact-modal"
import { Button } from "@/components/ui/button"
import { MOCK_CONTACTS } from "@/data/mock-contacts"

function ModalPreviewTrigger({
  label,
  children,
}: {
  label: string
  children: (open: boolean, setOpen: (o: boolean) => void) => React.ReactNode
}) {
  const [open, setOpen] = React.useState(false)
  return (
    <div className="flex flex-col items-center gap-3">
      <Button type="button" onClick={() => setOpen(true)}>
        {label}
      </Button>
      {children(open, setOpen)}
    </div>
  )
}

export default function ShareContactModalExample() {
  return (
    <ModalPreviewTrigger label="Open Share Contact Modal">
            {(open, setOpen) => (
              <ShareContactModal
                contacts={MOCK_CONTACTS}
                open={open}
                onOpenChange={setOpen}
                onShareContact={() => setOpen(false)}
              />
            )}
          </ModalPreviewTrigger>
  )
}
```

## API Reference

### ShareContactModal

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `contacts` | `UserProfile[]` | - | Required contacts prop. |
| `open` | `boolean` | - | Required open prop. |
| `onOpenChange` | `(open: boolean) => void` | - | Required onOpenChange prop. |
| `onShareContact` | `(contact: UserProfile) => void` | - | Required onShareContact prop. |
