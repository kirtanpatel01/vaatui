import { ContactInfoCard } from "@/components/chat/details/contact-info-card"
import { MOCK_CONTACTS } from "@/data/mock-contacts"

const mockContact = MOCK_CONTACTS[1]

export default function ContactInfoCardExample() {
  return (
    <div className="w-full max-w-xs overflow-hidden rounded-xl border border-border/60 shadow-xs">
      <ContactInfoCard
        contact={mockContact}
        mutualGroups={[MOCK_CONTACTS[3], MOCK_CONTACTS[4]]}
        isBlocked={false}
        onToggleBlock={() => {}}
        onClearMessages={() => {}}
        onSelectGroup={() => {}}
      />
    </div>
  )
}
