import {
  IconArrowLeft,
  IconUserCheck,
  IconShieldCheck,
  IconLock,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import { useChatStore } from "@/stores/chat-store"

export interface PrivacySettingsViewProps {
  onBack: () => void
}

export function PrivacySettingsView({ onBack }: PrivacySettingsViewProps) {
  const contacts = useChatStore((s) => s.contacts)
  const blockedContactIds = useChatStore((s) => s.blockedContactIds)
  const unblockContact = useChatStore((s) => s.unblockContact)

  const blockedContactsList = contacts.filter((c) =>
    blockedContactIds.has(c.id)
  )

  const handleUnblock = (contactId: string, name: string) => {
    unblockContact(contactId)
    toast.add({
      title: "Contact Unblocked",
      description: `${name} has been unblocked.`,
      type: "success",
    })
  }

  return (
    <div className="flex h-full flex-col bg-background text-foreground select-none">
      {/* Header */}
      <div className="flex h-14 shrink-0 items-center gap-2 border-b border-border/60 bg-muted/20 px-4">
        <Button
          variant="ghost"
          size="icon-xs"
          onClick={onBack}
          className="cursor-pointer rounded-lg text-muted-foreground hover:text-foreground"
          title="Back to Settings"
        >
          <IconArrowLeft className="size-4" />
        </Button>
        <h3 className="text-sm font-semibold tracking-wider text-muted-foreground">
          Privacy
        </h3>
      </div>

      {/* Content */}
      <div className="min-h-0 flex-1 [scrollbar-width:thin] space-y-5 overflow-y-auto p-4">
        {/* Blocked Contacts Card */}
        <div className="space-y-3 rounded-xl border border-border/60 bg-card p-3 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-sm font-semibold tracking-wider text-muted-foreground">
              <IconLock className="size-3 text-primary" />
              Blocked Contacts
            </span>
            <span className="py-0.2 rounded-full bg-muted px-1.5 text-sm font-bold text-muted-foreground">
              {blockedContactsList.length}
            </span>
          </div>

          {blockedContactsList.length > 0 ? (
            <div className="space-y-2 divide-y divide-border/40">
              {blockedContactsList.map((contact) => (
                <div
                  key={contact.id}
                  className="flex items-center justify-between gap-2 pt-2 first:pt-0"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-muted text-sm font-semibold">
                      {contact.avatar ? (
                        <img
                          src={contact.avatar}
                          alt={contact.name}
                          className="size-full object-cover"
                        />
                      ) : (
                        <span>{contact.name.charAt(0)}</span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <span className="block truncate text-sm font-medium text-foreground">
                        {contact.name}
                      </span>
                      <span className="block truncate text-sm text-muted-foreground">
                        {contact.phone || contact.username || "Contact"}
                      </span>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleUnblock(contact.id, contact.name)}
                    className="h-7 cursor-pointer gap-1 text-sm text-primary hover:text-primary"
                  >
                    <IconUserCheck className="size-3.5" />
                    <span>Unblock</span>
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-1 text-sm text-muted-foreground/80">
              You haven't blocked any contacts yet.
            </p>
          )}
        </div>

        {/* End-to-End Encryption Note */}
        <div className="flex items-start gap-2.5 rounded-xl border border-border/40 bg-muted/40 p-3 text-sm text-muted-foreground">
          <IconShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
          <p className="text-sm leading-relaxed">
            Your personal messages and calls in VaatUI are secured with
            client-side state privacy.
          </p>
        </div>
      </div>
    </div>
  )
}

export default PrivacySettingsView
