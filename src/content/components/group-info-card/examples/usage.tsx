import { GroupInfoCard } from "@/components/chat/details/group-info-card"
import { MOCK_CONTACTS } from "@/data/mock-contacts"

export default function GroupInfoCardExample() {
  return (
    <div className="w-full max-w-xs overflow-hidden rounded-xl border border-border/60 shadow-xs">
      <GroupInfoCard
        contact={MOCK_CONTACTS[3]}
        contacts={MOCK_CONTACTS}
        onSelectContact={() => {}}
      />
    </div>
  )
}
