import { ProfileSettingsView } from "@/components/chat/sidebar/settings/profile-settings-view"

export default function ProfileSettingsViewExample() {
  return (
    <div className="w-full max-w-sm rounded-xl border border-border/60 bg-background p-4">
      <ProfileSettingsView onBack={() => {}} />
    </div>
  )
}
