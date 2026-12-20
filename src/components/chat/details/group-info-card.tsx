import { useState, useMemo } from "react"
import { IconSearch, IconLogout } from "@tabler/icons-react"
import { Separator } from "@/components/ui/separator"
import { toast } from "@/components/ui/toast"
import { type UserProfile } from "@/data/mock-contacts"
import { cn } from "cn"

export interface GroupInfoCardProps {
  contact: UserProfile
  contacts: UserProfile[]
  onSelectContact: (contact: UserProfile) => void
}

export function GroupInfoCard({
  contact,
  contacts,
  onSelectContact,
}: GroupInfoCardProps) {
  const [memberSearchQuery, setMemberSearchQuery] = useState("")

  const filteredMembers = useMemo(() => {
    if (!contact.members) return []
    if (!memberSearchQuery.trim()) return contact.members
    const query = memberSearchQuery.toLowerCase()
    return contact.members.filter((m) => m.name.toLowerCase().includes(query))
  }, [contact.members, memberSearchQuery])

  const handleLeaveGroup = () => {
    toast.add({
      title: "Left Group",
      description: `You have left ${contact.name}`,
      type: "info",
    })
  }

  return (
    <div className="space-y-4 p-4 text-sm">
      {/* Description & Creation info */}
      <div>
        <span className="mb-1 block text-sm font-semibold tracking-wider text-muted-foreground">
          Group Description
        </span>
        <p className="leading-relaxed text-foreground">
          {contact.description ||
            "Welcome to the group! Keep conversations polite and productive."}
        </p>
        {contact.createdAt && (
          <p className="mt-1.5 flex items-center gap-1 text-xs text-muted-foreground">
            <span>
              Created by {contact.createdBy || "Admin"} on {contact.createdAt}
            </span>
          </p>
        )}
      </div>

      <Separator />

      {/* Group Members List */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-semibold tracking-wider text-muted-foreground">
            Members ({contact.members?.length || 0})
          </span>
          <span className="text-sm font-medium text-online">
            {contact.members?.filter((m) => m.isOnline).length || 1} online
          </span>
        </div>

        {/* Member Search filter */}
        <div className="relative mb-2">
          <IconSearch className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search members..."
            value={memberSearchQuery}
            onChange={(e) => setMemberSearchQuery(e.target.value)}
            className="w-full rounded-md border border-border/60 bg-muted/30 py-1 pr-2.5 pl-8 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-hidden"
          />
        </div>

        {/* Members Scroll List */}
        <div className="max-h-48 [scrollbar-width:thin] space-y-1 overflow-y-auto pr-1">
          {filteredMembers.map((member) => {
            const isCurrentUser =
              member.id === "curr_user" || member.name.includes("Kirtan")
            return (
              <div
                key={member.id}
                onClick={() => {
                  if (!isCurrentUser) {
                    const direct = contacts.find(
                      (c) => c.name.toLowerCase() === member.name.toLowerCase()
                    )
                    if (direct) onSelectContact(direct)
                    else {
                      toast.add({
                        title: member.name,
                        description:
                          member.role === "admin"
                            ? "Group Administrator"
                            : "Group Member",
                        type: "info",
                      })
                    }
                  }
                }}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-lg p-1.5 transition-colors",
                  !isCurrentUser && "cursor-pointer hover:bg-muted/60"
                )}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <div className="relative flex size-6.5 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold">
                    {member.name.charAt(0)}
                    {member.isOnline && (
                      <span className="absolute right-0 bottom-0 size-2 rounded-full bg-online ring-1 ring-background" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <span className="block truncate text-sm font-medium text-foreground">
                      {member.name}{" "}
                      {isCurrentUser && (
                        <span className="text-xs font-normal text-muted-foreground">
                          (You)
                        </span>
                      )}
                    </span>
                  </div>
                </div>

                {member.role === "admin" && (
                  <span className="py-0.2 shrink-0 rounded-md bg-primary/10 px-1.5 text-sm font-semibold text-primary">
                    Admin
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Group Exit Action */}
      <Separator />
      <button
        type="button"
        onClick={handleLeaveGroup}
        className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
      >
        <IconLogout className="size-4" />
        <span>Exit Group</span>
      </button>
    </div>
  )
}

export default GroupInfoCard
