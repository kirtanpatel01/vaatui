import { IconShieldCheck } from "@tabler/icons-react"
import { type UserProfile } from "@/data/mock-contacts"

export interface AnnouncementInfoCardProps {
  contact: UserProfile
}

export function AnnouncementInfoCard({ contact }: AnnouncementInfoCardProps) {
  return (
    <div className="space-y-4 p-4 text-sm">
      <div>
        <span className="mb-1 block text-sm font-semibold tracking-wider text-muted-foreground">
          Channel Description
        </span>
        <p className="leading-relaxed text-foreground">
          {contact.description ||
            "Official broadcast channel for announcements, product launches and changelogs."}
        </p>
      </div>

      <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-sm">
        <div className="mb-1 flex items-center gap-2 font-semibold text-primary">
          <IconShieldCheck className="size-4" />
          <span>Broadcast Only</span>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Only channel administrators are allowed to post updates to this
          channel.
        </p>
      </div>
    </div>
  )
}

export default AnnouncementInfoCard
