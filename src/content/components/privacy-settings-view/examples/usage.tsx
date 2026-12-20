import { PrivacySettingsView } from "@/components/chat/sidebar/settings/privacy-settings-view"

export default function PrivacySettingsViewExample() {
  return (
    <div className="w-full max-w-sm rounded-xl border border-border/60 bg-background p-4">
      <PrivacySettingsView onBack={() => {}} />
    </div>
  )
}
