import { IconShieldCheck } from "@tabler/icons-react"
import { type UserProfile } from "@/data/mock-contacts"

export interface AnnouncementInfoCardProps {
  contact: UserProfile
}

export function AnnouncementInfoCard({ contact }: AnnouncementInfoCardProps) {
  return (
    <div className="p-4 space-y-4 text-sm">
      <div>
        <span className="text-sm font-semibold tracking-wider text-muted-foreground block mb-1">
          Channel Description
        </span>
        <p className="text-foreground leading-relaxed">
          {contact.description ||
            "Official broadcast channel for announcements, product launches and changelogs."}
        </p>
      </div>

      <div className="p-3 rounded-lg bg-primary/5 border border-primary/20 text-sm">
        <div className="flex items-center gap-2 font-semibold text-primary mb-1">
          <IconShieldCheck className="size-4" />
          <span>Broadcast Only</span>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Only channel administrators are allowed to post updates to this channel.
        </p>
      </div>
    </div>
  )
}

export default AnnouncementInfoCard
