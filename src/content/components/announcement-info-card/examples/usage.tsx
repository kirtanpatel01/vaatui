import { AnnouncementInfoCard } from "@/components/chat/details/announcement-info-card"
import { MOCK_CONTACTS } from "@/data/mock-contacts"

export default function AnnouncementInfoCardExample() {
  return (
    <div className="w-full max-w-xs overflow-hidden rounded-xl border border-border/60 shadow-xs">
      <AnnouncementInfoCard contact={MOCK_CONTACTS[6]} />
    </div>
  )
}
