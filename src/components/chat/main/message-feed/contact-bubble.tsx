import { type SharedContactData } from "@/data/mock-messages"
import { IconMessage, IconPhone } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"

export interface ContactBubbleProps {
  contact: SharedContactData
  isSentByMe?: boolean
  onMessageClick?: () => void
}

export function ContactBubble({ contact, onMessageClick }: ContactBubbleProps) {
  return (
    <div className="flex max-w-[280px] min-w-[220px] flex-col gap-2.5">
      <div className="flex items-center gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-bold text-foreground ring-1 ring-border">
          {contact.avatar ? (
            <img
              src={contact.avatar}
              alt={contact.name}
              className="size-full rounded-full object-cover"
            />
          ) : (
            <span>{contact.name[0]}</span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h4 className="truncate text-sm leading-tight font-semibold text-foreground">
            {contact.name}
          </h4>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">
            {contact.phone || "+91 98250 11223"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-1.5 border-t border-border/40 pt-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onMessageClick}
          className="h-7 cursor-pointer gap-1 text-xs"
        >
          <IconMessage className="size-3.5" />
          <span>Message</span>
        </Button>
        <Button
          variant="secondary"
          size="sm"
          className="h-7 cursor-pointer gap-1 text-xs"
        >
          <IconPhone className="size-3.5" />
          <span>Call</span>
        </Button>
      </div>
    </div>
  )
}

export default ContactBubble
