import {
  IconArrowLeft,
  IconSun,
  IconMoon,
  IconDeviceDesktop,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { toast } from "@/components/ui/toast"
import { useChatStore } from "@/stores/chat-store"
import { useTheme } from "@/components/theme-provider"
import { cn } from "cn"

export interface AppearanceSettingsViewProps {
  onBack: () => void
}

export function AppearanceSettingsView({
  onBack,
}: AppearanceSettingsViewProps) {
  const enterIsSend = useChatStore((s) => s.enterIsSend)
  const setEnterIsSend = useChatStore((s) => s.setEnterIsSend)
  const { theme, setTheme } = useTheme()

  const handleThemeChange = (newTheme: "light" | "dark" | "system") => {
    setTheme(newTheme)
    toast.add({
      title: "Theme Changed",
      description: `Switched to ${newTheme.toUpperCase()} theme`,
      type: "info",
    })
  }

  return (
    <div className="flex h-full flex-col bg-background text-foreground select-none">
      {/* Header */}
      <div className="flex h-14 shrink-0 items-center gap-2 border-b border-border/60 bg-muted/20 px-4">
        <Button
          variant="ghost"
          size="icon-xs"
          onClick={onBack}
          className="cursor-pointer rounded-lg text-muted-foreground hover:text-foreground"
          title="Back to Settings"
        >
          <IconArrowLeft className="size-4" />
        </Button>
        <h3 className="text-sm font-semibold tracking-wider text-muted-foreground">
          Chats & Appearance
        </h3>
      </div>

      {/* Content */}
      <div className="min-h-0 flex-1 [scrollbar-width:thin] space-y-5 overflow-y-auto p-4">
        {/* Theme Section */}
        <div>
          <span className="mb-2 block text-sm font-semibold tracking-wider text-muted-foreground">
            Theme Mode
          </span>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleThemeChange("light")}
              className={cn(
                "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border p-3 text-center transition-all",
                theme === "light"
                  ? "border-primary bg-primary/10 font-medium text-primary shadow-2xs"
                  : "border-border/60 bg-card text-muted-foreground hover:bg-muted/50 hover:text-foreground"
              )}
            >
              <IconSun className="size-5" />
              <span className="text-sm">Light</span>
            </button>

            <button
              type="button"
              onClick={() => handleThemeChange("dark")}
              className={cn(
                "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border p-3 text-center transition-all",
                theme === "dark"
                  ? "border-primary bg-primary/10 font-medium text-primary shadow-2xs"
                  : "border-border/60 bg-card text-muted-foreground hover:bg-muted/50 hover:text-foreground"
              )}
            >
              <IconMoon className="size-5" />
              <span className="text-sm">Dark</span>
            </button>

            <button
              type="button"
              onClick={() => handleThemeChange("system")}
              className={cn(
                "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border p-3 text-center transition-all",
                theme === "system"
                  ? "border-primary bg-primary/10 font-medium text-primary shadow-2xs"
                  : "border-border/60 bg-card text-muted-foreground hover:bg-muted/50 hover:text-foreground"
              )}
            >
              <IconDeviceDesktop className="size-5" />
              <span className="text-sm">System</span>
            </button>
          </div>
        </div>

        {/* Enter to Send Toggle (Functional) */}
        <div className="space-y-3 rounded-xl border border-border/60 bg-card p-3 shadow-2xs">
          <div className="flex items-center justify-between gap-3">
            <label
              htmlFor="enter-is-send"
              className="min-w-0 flex-1 cursor-pointer"
            >
              <span className="block text-sm font-medium text-foreground">
                Enter is send
              </span>
              <span className="mt-0.5 block text-sm text-muted-foreground">
                {enterIsSend
                  ? "Press Enter to send message, Shift + Enter for a new line"
                  : "Press Enter for a new line, Ctrl + Enter to send message"}
              </span>
            </label>
            <Switch
              id="enter-is-send"
              checked={enterIsSend}
              onCheckedChange={(checked) => {
                setEnterIsSend(checked)
                toast.add({
                  title: checked
                    ? "Enter to Send Enabled"
                    : "Enter to Send Disabled",
                  description: checked
                    ? "Enter sends message"
                    : "Enter creates a new line, Ctrl+Enter sends",
                  type: "info",
                })
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default AppearanceSettingsView
