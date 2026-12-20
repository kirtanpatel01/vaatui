import { useState, useRef } from "react"
import {
  IconArrowLeft,
  IconCamera,
  IconCheck,
  IconSparkles,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import { useChatStore } from "@/stores/chat-store"

export interface ProfileSettingsViewProps {
  onBack: () => void
}

const PRESET_THOUGHTS = [
  "Working on VaatUI 🚀",
  "In a meeting 🎧",
  "Coding... 💻",
  "Available to chat ✨",
  "Away from keyboard ☕",
]

export function ProfileSettingsView({ onBack }: ProfileSettingsViewProps) {
  const currentUser = useChatStore((s) => s.currentUser)
  const updateCurrentUser = useChatStore((s) => s.updateCurrentUser)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [name, setName] = useState(currentUser.name)
  const [username, setUsername] = useState(currentUser.username || "@kjpatel")
  const [bio, setBio] = useState(currentUser.bio || "")
  const [thought, setThought] = useState(currentUser.thought || "")
  const [isEditingThought, setIsEditingThought] = useState(false)

  const handleAvatarClick = () => {
    fileInputRef.current?.click()
  }

  const handleAvatarFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateCurrentUser({ avatar: reader.result })
        toast.add({
          title: "Avatar Updated",
          description: "Your profile picture has been updated.",
          type: "success",
        })
      }
    }
    reader.readAsDataURL(file)
  }

  const handleSave = () => {
    updateCurrentUser({
      name: name.trim() || currentUser.name,
      username: username.trim(),
      bio: bio.trim(),
      thought: thought.trim(),
    })
    toast.add({
      title: "Profile Updated",
      description: "Your profile details have been successfully saved.",
      type: "success",
    })
  }

  const handlePresetThought = (text: string) => {
    setThought(text)
    updateCurrentUser({ thought: text })
    setIsEditingThought(false)
    toast.add({
      title: "Thought Updated",
      description: `Status changed to: "${text}"`,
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
          Profile
        </h3>
      </div>

      {/* Content */}
      <div className="min-h-0 flex-1 [scrollbar-width:thin] space-y-5 overflow-y-auto p-4">
        {/* Avatar Section */}
        <div className="flex flex-col items-center">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleAvatarFileChange}
          />
          <div
            onClick={handleAvatarClick}
            className="group/avatar relative cursor-pointer"
          >
            <div className="flex size-24 items-center justify-center overflow-hidden rounded-full border-2 border-border bg-muted text-2xl font-bold text-foreground shadow-md">
              {currentUser.avatar ? (
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="size-full object-cover transition-transform duration-200"
                />
              ) : (
                <span>{currentUser.name.charAt(0)}</span>
              )}
            </div>

            {/* Change Avatar Overlay */}
            <div className="backdrop-blur-2xs absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-full bg-background/60 text-foreground opacity-0 transition-opacity group-hover/avatar:opacity-100">
              <IconCamera className="size-5" />
              <span className="text-sm font-medium">Change</span>
            </div>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Click avatar to change profile picture
          </p>
        </div>

        {/* Thought Status Pill */}
        <div className="rounded-xl border border-border/60 bg-card p-3 shadow-2xs">
          <div className="mb-2 flex items-center justify-between">
            <span className="flex items-center gap-1 text-sm font-semibold tracking-wider text-muted-foreground">
              <IconSparkles className="size-3 text-primary" />
              Status / Thought
            </span>
            <button
              type="button"
              onClick={() => setIsEditingThought(!isEditingThought)}
              className="cursor-pointer text-sm font-medium text-primary hover:underline"
            >
              {isEditingThought ? "Cancel" : "Change"}
            </button>
          </div>

          {isEditingThought ? (
            <div className="space-y-2">
              <Input
                value={thought}
                onChange={(e) => setThought(e.target.value)}
                placeholder="What's on your mind?"
                className="h-8 text-sm"
              />
              <div className="flex flex-wrap gap-1.5 pt-1">
                {PRESET_THOUGHTS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => handlePresetThought(t)}
                    className="cursor-pointer rounded-full border border-border/40 bg-muted px-2 py-0.5 text-sm text-muted-foreground transition-colors hover:bg-muted/80 hover:text-foreground"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-sm font-medium text-foreground italic">
              "{currentUser.thought || "No status set"}"
            </p>
          )}
        </div>

        {/* Display Name */}
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold tracking-wider text-muted-foreground">
            Your Name
          </label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="h-9 text-sm"
          />
        </div>

        {/* Username */}
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold tracking-wider text-muted-foreground">
            Username
          </label>
          <Input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="@username"
            className="h-9 text-sm"
          />
        </div>

        {/* About / Bio */}
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold tracking-wider text-muted-foreground">
            About
          </label>
          <Textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Write a few lines about yourself"
            rows={3}
            className="resize-none text-sm"
          />
        </div>

        {/* Save Button */}
        <Button
          onClick={handleSave}
          className="h-9 w-full cursor-pointer gap-1.5 text-sm"
        >
          <IconCheck className="size-4" />
          <span>Save Profile Changes</span>
        </Button>
      </div>
    </div>
  )
}

export default ProfileSettingsView
