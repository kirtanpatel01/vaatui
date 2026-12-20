import { MentionAutocomplete } from "@/components/chat/main/attachments/mention-autocomplete"
import { MOCK_CONTACTS } from "@/data/mock-contacts"

export default function MentionAutocompleteExample() {
  return (
    <div className="relative flex h-64 w-full max-w-sm items-end justify-center">
      <MentionAutocomplete
        open={true}
        members={MOCK_CONTACTS[3].members ?? []}
        onSelectMember={() => {}}
        onClose={() => {}}
      />
    </div>
  )
}
