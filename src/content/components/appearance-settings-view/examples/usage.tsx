import { AppearanceSettingsView } from "@/components/chat/sidebar/settings/appearance-settings-view"

export default function AppearanceSettingsViewExample() {
  return (
    <div className="w-full max-w-sm rounded-xl border border-border/60 bg-background p-4">
      <AppearanceSettingsView onBack={() => {}} />
    </div>
  )
}
