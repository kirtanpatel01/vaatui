import { useState } from "react"
import {
  IconCopy,
  IconCheck,
  IconUsers,
  IconExternalLink,
  IconTrash,
  IconUserX,
  IconUserCheck,
} from "@tabler/icons-react"
import { Separator } from "@/components/ui/separator"
import { toast } from "@/components/ui/toast"
import { type UserProfile } from "@/data/mock-contacts"
import { cn } from "cn"

export interface ContactInfoCardProps {
  contact: UserProfile
  mutualGroups: UserProfile[]
  isBlocked: boolean
  onToggleBlock: () => void
  onClearMessages: () => void
  onSelectGroup: (group: UserProfile) => void
}

export function ContactInfoCard({
  contact,
  mutualGroups,
  isBlocked,
  onToggleBlock,
  onClearMessages,
  onSelectGroup,
}: ContactInfoCardProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const handleCopyText = (text: string, key: string, label: string) => {
    navigator.clipboard?.writeText(text)
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 2000)
    toast.add({
      title: `${label} copied`,
      description: text,
      type: "success",
    })
  }

  const handleClearChat = () => {
    onClearMessages()
    toast.add({
      title: "Chat Cleared",
      description: "All messages in this chat have been cleared.",
      type: "info",
    })
  }

  return (
    <div className="space-y-4 p-4 text-sm">
      {/* About / Bio */}
      <div>
        <span className="mb-1 block text-sm font-semibold tracking-wider text-muted-foreground">
          About
        </span>
        <p className="leading-relaxed text-foreground">
          {contact.bio || "Hey there! I am using VaatUI."}
        </p>
      </div>

      <Separator />

      {/* Phone & Username with One-Click Copy */}
      <div className="space-y-2.5">
        <span className="block text-sm font-semibold tracking-wider text-muted-foreground">
          Contact Info
        </span>

        {contact.phone && (
          <div className="flex items-center justify-between gap-2 rounded-lg border border-border/50 bg-muted/40 p-2">
            <div className="min-w-0">
              <span className="block text-xs leading-none text-muted-foreground">
                Phone
              </span>
              <span className="mt-0.5 block truncate text-sm font-medium text-foreground">
                {contact.phone}
              </span>
            </div>
            <button
              type="button"
              onClick={() =>
                handleCopyText(contact.phone!, "phone", "Phone number")
              }
              className="cursor-pointer rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              title="Copy phone"
            >
              {copiedKey === "phone" ? (
                <IconCheck className="size-3.5 text-online" />
              ) : (
                <IconCopy className="size-3.5" />
              )}
            </button>
          </div>
        )}

        {contact.username && (
          <div className="flex items-center justify-between gap-2 rounded-lg border border-border/50 bg-muted/40 p-2">
            <div className="min-w-0">
              <span className="block text-xs leading-none text-muted-foreground">
                Username
              </span>
              <span className="mt-0.5 block truncate text-sm font-medium text-foreground">
                {contact.username}
              </span>
            </div>
            <button
              type="button"
              onClick={() =>
                handleCopyText(contact.username!, "username", "Username")
              }
              className="cursor-pointer rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              title="Copy username"
            >
              {copiedKey === "username" ? (
                <IconCheck className="size-3.5 text-online" />
              ) : (
                <IconCopy className="size-3.5" />
              )}
            </button>
          </div>
        )}
      </div>

      {/* Groups in Common */}
      {mutualGroups.length > 0 && (
        <>
          <Separator />
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-semibold tracking-wider text-muted-foreground">
                Groups in Common
              </span>
              <span className="py-0.2 rounded-full bg-muted px-1.5 text-sm font-bold text-muted-foreground">
                {mutualGroups.length}
              </span>
            </div>

            <div className="space-y-1.5">
              {mutualGroups.map((group) => (
                <div
                  key={group.id}
                  onClick={() => onSelectGroup(group)}
                  className="flex cursor-pointer items-center justify-between gap-2.5 rounded-lg border border-transparent p-2 transition-colors hover:border-border/60 hover:bg-muted/60"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold text-muted-foreground">
                      <IconUsers className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block truncate text-sm font-medium text-foreground">
                        {group.name}
                      </span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {group.members?.length || 0} members
                      </span>
                    </div>
                  </div>
                  <IconExternalLink className="size-3.5 shrink-0 text-muted-foreground opacity-60" />
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Privacy & Danger Actions */}
      <Separator />
      <div className="space-y-1">
        <button
          type="button"
          onClick={onToggleBlock}
          className={cn(
            "flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
            isBlocked
              ? "text-primary hover:bg-primary/10"
              : "text-destructive hover:bg-destructive/10"
          )}
        >
          {isBlocked ? (
            <IconUserCheck className="size-4" />
          ) : (
            <IconUserX className="size-4" />
          )}
          <span>
            {isBlocked ? `Unblock ${contact.name}` : `Block ${contact.name}`}
          </span>
        </button>

        <button
          type="button"
          onClick={handleClearChat}
          className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
        >
          <IconTrash className="size-4" />
          <span>Clear Chat History</span>
        </button>
      </div>
    </div>
  )
}

export default ContactInfoCard
