import { DetailsHero } from "@/components/chat/details/details-hero"
import { MOCK_CONTACTS } from "@/data/mock-contacts"

const mockContact = MOCK_CONTACTS[1]

export default function DetailsHeroExample() {
  return (
    <div className="w-full max-w-xs overflow-hidden rounded-xl border border-border/60 shadow-xs">
      <DetailsHero
        contact={mockContact}
        isMuted={false}
        onToggleMute={() => {}}
      />
    </div>
  )
}
