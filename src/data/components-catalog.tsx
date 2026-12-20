import * as React from "react"
import { MOCK_CONTACTS } from "./mock-contacts"
import { MOCK_MESSAGES } from "./mock-messages"
import { Button } from "@/components/ui/button"

// Chat & UI components
import { ChatLayout } from "@/components/chat/chat-layout"
import { ChatSidebar } from "@/components/chat/sidebar/chat-sidebar"
import { ChatMain } from "@/components/chat/chat-main"
import { ChatDetails } from "@/components/chat/chat-details"
import { ChatHeader } from "@/components/chat/main/chat-header"
import { ChatHeaderOptionsMenu } from "@/components/chat/main/chat-header-options-menu"
import { ChatHeaderSearch } from "@/components/chat/main/chat-header-search"
import { ChatInputBar } from "@/components/chat/main/chat-input-bar"
import { MessageReplyBar } from "@/components/chat/main/message-reply-bar"
import { PinnedMessageBar } from "@/components/chat/main/pinned-message-bar"
import { ForwardMessageDialog } from "@/components/chat/main/forward-message-dialog"
import { SavedMessagesSheet } from "@/components/chat/main/saved-messages-sheet"

// Message Feed components
import { MessageFeed } from "@/components/chat/main/message-feed/message-feed"
import { MessageItem } from "@/components/chat/main/message-feed/message-item"
import { TextBubble } from "@/components/chat/main/message-feed/text-bubble"
import { PhotoAttachmentBubble } from "@/components/chat/main/message-feed/photo-attachment-bubble"
import { FileAttachmentBubble } from "@/components/chat/main/message-feed/file-attachment-bubble"
import { VoiceNoteBubble } from "@/components/chat/main/message-feed/voice-note-bubble"
import { PollBubble } from "@/components/chat/main/message-feed/poll-bubble"
import { ContactBubble } from "@/components/chat/main/message-feed/contact-bubble"
import { LinkAttachmentBubble } from "@/components/chat/main/message-feed/link-attachment-bubble"
import { MessageReactions } from "@/components/chat/main/message-feed/message-reactions"
import { MessageReplyPreview } from "@/components/chat/main/message-feed/message-reply-preview"
import { DeliveryStatusIcon } from "@/components/chat/main/message-feed/delivery-status-icon"
import { MessageDateSeparator } from "@/components/chat/main/message-feed/message-date-separator"
import { ScrollToBottomButton } from "@/components/chat/main/message-feed/scroll-to-bottom-button"
import { UnreadDivider } from "@/components/chat/main/message-feed/unread-divider"
import { DropzoneOverlay } from "@/components/chat/main/attachments/dropzone-overlay"
import { CallModal } from "@/components/chat/main/call-modal"
import { DetailsHeader } from "@/components/chat/details/details-header"
import { MediaPreviewCard } from "@/components/chat/details/media-preview-card"
import { FilesTabContent } from "@/components/chat/details/tabs/files-tab-content"
import { LinksTabContent } from "@/components/chat/details/tabs/links-tab-content"
import { MediaTabContent } from "@/components/chat/details/tabs/media-tab-content"
import { MentionAutocomplete } from "@/components/chat/main/attachments/mention-autocomplete"
import { MessageActionsPopover } from "@/components/chat/main/message-feed/message-actions-popover"
import { SidebarItemContextMenu } from "@/components/chat/sidebar/sidebar-item-context-menu"
import { CreateTabSheet } from "@/components/chat/sidebar/header/create-tab-sheet"
import { AppearanceSettingsView } from "@/components/chat/sidebar/settings/appearance-settings-view"
import { PrivacySettingsView } from "@/components/chat/sidebar/settings/privacy-settings-view"
import { ProfileSettingsView } from "@/components/chat/sidebar/settings/profile-settings-view"
import { Popover, PopoverTrigger } from "@/components/ui/popover"

// Attachments & Modals
import { VoiceRecorder } from "@/components/chat/main/attachments/voice-recorder"
import { EmojiPicker } from "@/components/chat/main/attachments/emoji-picker"
import { AttachmentMenu } from "@/components/chat/main/attachments/attachment-menu"
import { PendingAttachmentPreview } from "@/components/chat/main/attachments/pending-attachment-preview"
import { CameraModal } from "@/components/chat/main/attachments/camera-modal"
import { CreatePollModal } from "@/components/chat/main/attachments/create-poll-modal"
import { ShareContactModal } from "@/components/chat/main/attachments/share-contact-modal"
import { GifPicker } from "@/components/chat/main/attachments/gif-picker"

// Sidebar & Primitives
import { SidebarHeader } from "@/components/chat/sidebar/header/sidebar-header"
import { QuickCompose } from "@/components/chat/sidebar/header/quick-compose"
import { SidebarSearch } from "@/components/chat/sidebar/header/sidebar-search"
import { FilterTabs } from "@/components/chat/sidebar/header/filter-tabs"
import { DEFAULT_FILTER_TABS } from "@/components/chat/sidebar/header/filter-tabs"
import { SidebarMainItem } from "@/components/chat/sidebar/sidebar-main-item"
import { SidebarFooter } from "@/components/chat/sidebar/sidebar-footer"
import { UserSettingsSheet } from "@/components/chat/sidebar/settings/user-settings-sheet"
import { ArchivedChatsSheet } from "@/components/chat/sidebar/archived-chats-sheet"
import { ChatAvatar } from "@/components/chat/ui/chat-avatar"
import { TypingIndicator } from "@/components/chat/ui/typing-indicator"

// Details components
import { DetailsHero } from "@/components/chat/details/details-hero"
import { ContactInfoCard } from "@/components/chat/details/contact-info-card"
import { GroupInfoCard } from "@/components/chat/details/group-info-card"
import { AnnouncementInfoCard } from "@/components/chat/details/announcement-info-card"
import { DetailsTabs } from "@/components/chat/details/tabs/details-tabs"
import { MediaLightboxModal } from "@/components/chat/details/tabs/media-lightbox-modal"

export interface ComponentEntry {
  id: string
  name: string
  category:
    | "Inputs & Attachments"
    | "Message Feed"
    | "Sidebar & Navigation"
    | "Header & Details"
    | "Layouts"
  description: string
  render: () => React.ReactNode
}

function ModalPreviewTrigger({
  label,
  children,
}: {
  label: string
  children: (open: boolean, setOpen: (o: boolean) => void) => React.ReactNode
}) {
  const [open, setOpen] = React.useState(false)
  return (
    <div className="flex flex-col items-center gap-3">
      <Button type="button" onClick={() => setOpen(true)}>
        {label}
      </Button>
      {children(open, setOpen)}
    </div>
  )
}

const mockContact = MOCK_CONTACTS[1] // Shreya Solanki
const mockMessages = MOCK_MESSAGES["chat_2"] ?? []

export const COMPONENTS_CATALOG: ComponentEntry[] = [
  // Layouts
  {
    id: "chat-layout",
    name: "Chat Layout",
    category: "Layouts",
    description:
      "Full responsive 3-panel chat application layout with resizable sidebar, main feed, and details drawer.",
    render: () => (
      <div className="h-[580px] w-full overflow-hidden rounded-2xl border border-border/80 shadow-sm">
        <ChatLayout />
      </div>
    ),
  },
  {
    id: "chat-sidebar",
    name: "Sidebar",
    category: "Sidebar & Navigation",
    description:
      "Conversation sidebar with search, dynamic filter tabs, archived drawer, and context menu actions.",
    render: () => (
      <div className="h-[540px] w-[360px] overflow-hidden rounded-2xl border border-border/80 shadow-sm">
        <ChatSidebar />
      </div>
    ),
  },
  {
    id: "chat-main",
    name: "Chat Panel",
    category: "Layouts",
    description:
      "Active chat panel combining header, search, pinned messages, feed, and input bar.",
    render: () => (
      <div className="h-[580px] w-full max-w-3xl overflow-hidden rounded-2xl border border-border/80 shadow-sm">
        <ChatMain />
      </div>
    ),
  },
  {
    id: "chat-details",
    name: "Chat Details",
    category: "Header & Details",
    description:
      "Side drawer displaying contact profile, media gallery, shared docs, links, and group members.",
    render: () => (
      <div className="h-[540px] w-[360px] overflow-hidden rounded-2xl border border-border/80 shadow-sm">
        <ChatDetails />
      </div>
    ),
  },

  // Inputs & Attachments
  {
    id: "chat-input-bar",
    name: "Input Bar",
    category: "Inputs & Attachments",
    description:
      "Composed chat input with attachment menu, voice note recorder, emoji picker, and send action.",
    render: () => (
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-border/80 shadow-sm">
        <ChatInputBar />
      </div>
    ),
  },
  {
    id: "voice-recorder",
    name: "Voice Recorder",
    category: "Inputs & Attachments",
    description:
      "Active voice recording overlay with real-time audio waveform frequencies, timer, and playback controls.",
    render: () => (
      <div className="w-full max-w-xl">
        <VoiceRecorder
          isRecording={true}
          isPaused={false}
          recordingSeconds={24}
          liveFrequencies={[
            20, 35, 60, 85, 45, 90, 75, 40, 65, 80, 95, 55, 30, 70, 85, 60, 40,
            75, 90, 65, 35, 50, 80, 95, 70, 45, 60, 85, 40, 70, 90, 55, 35, 65,
            80, 50,
          ]}
          onPause={() => {}}
          onResume={() => {}}
          onCancel={() => {}}
          onSend={() => {}}
        />
      </div>
    ),
  },
  {
    id: "attachment-menu",
    name: "Attachment Menu",
    category: "Inputs & Attachments",
    description:
      "Plus button popover menu for photo, file, camera, contact, and poll attachments.",
    render: () => {
      const [open, setOpen] = React.useState(true)
      return (
        <div className="flex items-center justify-center pt-32 pb-4">
          <AttachmentMenu
            open={open}
            onOpenChange={setOpen}
            onSelectOption={() => {}}
          />
        </div>
      )
    },
  },
  {
    id: "emoji-picker",
    name: "Emoji Picker",
    category: "Inputs & Attachments",
    description:
      "Emoji Mart popover picker with theme detection and cursor-accurate insertion.",
    render: () => {
      const [open, setOpen] = React.useState(true)
      return (
        <div className="flex items-center justify-center pt-80 pb-4">
          <EmojiPicker
            open={open}
            onOpenChange={setOpen}
            onSelectEmoji={() => {}}
          />
        </div>
      )
    },
  },
  {
    id: "message-reply-bar",
    name: "Reply Bar",
    category: "Inputs & Attachments",
    description:
      "Quoted message preview bar shown above the text input when replying.",
    render: () => (
      <div className="w-full max-w-lg">
        <MessageReplyBar
          replyingTo={{
            senderName: "Shreya Solanki",
            text: "Heyy Kirtan! Free che thodi vaar?",
          }}
          onCancel={() => {}}
        />
      </div>
    ),
  },
  {
    id: "pending-attachment-preview",
    name: "Attachment Preview",
    category: "Inputs & Attachments",
    description:
      "Compact chip preview of media or document attachments pending send.",
    render: () => (
      <div className="flex flex-col gap-3">
        <PendingAttachmentPreview
          attachment={{
            type: "file",
            fileName: "Chat_Details_Wireframe.pdf",
            fileSize: "4.8 MB",
          }}
          onRemove={() => {}}
        />
        <PendingAttachmentPreview
          attachment={{
            type: "photo",
            thumbnailUrl:
              "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&auto=format&fit=crop&q=80",
            fileName: "Preview.jpg",
            fileSize: "1.2 MB",
          }}
          onRemove={() => {}}
        />
      </div>
    ),
  },
  {
    id: "camera-modal",
    name: "Camera",
    category: "Inputs & Attachments",
    description:
      "Live camera capture modal with real-time video stream and snapshot shutter.",
    render: () => (
      <ModalPreviewTrigger label="Open Camera Modal">
        {(open, setOpen) => (
          <CameraModal
            open={open}
            onOpenChange={setOpen}
            onCapture={() => setOpen(false)}
          />
        )}
      </ModalPreviewTrigger>
    ),
  },
  {
    id: "create-poll-modal",
    name: "Create Poll",
    category: "Inputs & Attachments",
    description:
      "Interactive dialog for composing multi-choice polls with multiple vote toggling.",
    render: () => (
      <ModalPreviewTrigger label="Open Create Poll Modal">
        {(open, setOpen) => (
          <CreatePollModal
            open={open}
            onOpenChange={setOpen}
            onCreatePoll={() => setOpen(false)}
          />
        )}
      </ModalPreviewTrigger>
    ),
  },
  {
    id: "share-contact-modal",
    name: "Share Contact",
    category: "Inputs & Attachments",
    description:
      "Modal dialog to select and share a contact profile card with direct search.",
    render: () => (
      <ModalPreviewTrigger label="Open Share Contact Modal">
        {(open, setOpen) => (
          <ShareContactModal
            contacts={MOCK_CONTACTS}
            open={open}
            onOpenChange={setOpen}
            onShareContact={() => setOpen(false)}
          />
        )}
      </ModalPreviewTrigger>
    ),
  },
  {
    id: "gif-picker",
    name: "GIF Picker",
    category: "Inputs & Attachments",
    description: "Animated Tenor GIF search and picker popover.",
    render: () => {
      const [open, setOpen] = React.useState(false)
      return (
        <div className="flex flex-col items-center gap-3">
          <GifPicker
            open={open}
            onOpenChange={setOpen}
            onSelectGif={() => setOpen(false)}
          >
            <Button type="button" onClick={() => setOpen(true)}>
              Open GIF Picker
            </Button>
          </GifPicker>
        </div>
      )
    },
  },

  // Message Feed & Bubbles
  {
    id: "text-bubble",
    name: "Text Bubble",
    category: "Message Feed",
    description:
      "Rich text message bubble supporting links, mentions, and search keyword highlighting.",
    render: () => (
      <div className="flex w-full max-w-md flex-col gap-3">
        <div className="rounded-2xl border border-border/60 bg-chat-bubble-received p-3 text-chat-bubble-received-foreground shadow-xs">
          <TextBubble
            text="Heyy Kirtan! Free che thodi vaar? Check out https://github.com/kirtanpatel01/vaatui"
            isSentByMe={false}
          />
        </div>
        <div className="self-end rounded-2xl border border-border/80 bg-chat-bubble-sent p-3 text-chat-bubble-sent-foreground shadow-sm">
          <TextBubble
            text="Haa bol ne, su thayu? @Shreya Solanki"
            isSentByMe={true}
          />
        </div>
      </div>
    ),
  },
  {
    id: "voice-note-bubble",
    name: "Voice Note",
    category: "Message Feed",
    description:
      "Audio voice note player with scrubbing waveform bars, duration ticker, and play/pause controls.",
    render: () => (
      <div className="flex w-full max-w-sm flex-col gap-3">
        <VoiceNoteBubble
          duration="0:42"
          waveform={[
            25, 40, 75, 90, 60, 45, 80, 65, 40, 70, 95, 55, 35, 85, 40, 60, 75,
            90, 50, 30,
          ]}
          isSentByMe={false}
          status="read"
        />
        <VoiceNoteBubble
          duration="1:15"
          waveform={[
            30, 55, 80, 95, 70, 50, 85, 60, 45, 75, 90, 60, 40, 90, 50, 70, 85,
            95, 60, 40,
          ]}
          isSentByMe={true}
          status="read"
        />
      </div>
    ),
  },
  {
    id: "photo-attachment-bubble",
    name: "Photo Bubble",
    category: "Message Feed",
    description:
      "Photo and media bubble with thumbnail, image preview, timestamp overlay, and caption.",
    render: () => (
      <div className="w-full max-w-xs">
        <PhotoAttachmentBubble
          thumbnailUrl="/media/goku.png"
          fileName="goku.png"
          fileSize="1.8 MB"
          caption="Current UI development preview"
          timestamp="11:32 am"
          isSentByMe={true}
          status="read"
        />
      </div>
    ),
  },
  {
    id: "file-attachment-bubble",
    name: "File Bubble",
    category: "Message Feed",
    description:
      "Document and file attachment card with extension icon, file size, and download action.",
    render: () => (
      <div className="w-full max-w-sm">
        <FileAttachmentBubble
          fileName="Chat_Details_Wireframe_v2.pdf"
          fileSize="4.8 MB"
          isSentByMe={false}
        />
      </div>
    ),
  },
  {
    id: "poll-bubble",
    name: "Poll Bubble",
    category: "Message Feed",
    description:
      "Interactive poll bubble with voting, option percentages, and voter count indicators.",
    render: () => {
      const PollBubbleDemo = () => {
        const [options, setOptions] = React.useState([
          { id: "1", text: "Today 5:00 PM", votes: ["curr_user", "u1", "u2"] },
          { id: "2", text: "Tomorrow Morning 11:00 AM", votes: ["u3"] },
          { id: "3", text: "Friday Afternoon", votes: [] as string[] },
        ])
        const handleVote = (optionId: string) => {
          setOptions((prev) =>
            prev.map((opt) => {
              const hasVoted = opt.votes.includes("curr_user")
              if (opt.id === optionId) {
                return {
                  ...opt,
                  votes: hasVoted
                    ? opt.votes.filter((v) => v !== "curr_user")
                    : [...opt.votes, "curr_user"],
                }
              }
              return {
                ...opt,
                votes: opt.votes.filter((v) => v !== "curr_user"),
              }
            })
          )
        }
        return (
          <div className="w-full max-w-md">
            <PollBubble
              poll={{
                question: "When should we schedule the design review?",
                allowMultiple: false,
                options,
              }}
              isSentByMe={false}
              onVote={handleVote}
            />
          </div>
        )
      }
      return <PollBubbleDemo />
    },
  },
  {
    id: "contact-bubble",
    name: "Contact Bubble",
    category: "Message Feed",
    description:
      "VCard profile contact card with direct message shortcut button.",
    render: () => (
      <div className="w-full max-w-xs">
        <ContactBubble
          contact={{
            name: "Mohit Parmar",
            phone: "+91 98765 43210",
            avatar:
              "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80",
          }}
          isSentByMe={false}
        />
      </div>
    ),
  },
  {
    id: "link-attachment-bubble",
    name: "Link Bubble",
    category: "Message Feed",
    description:
      "Rich OpenGraph link card with image banner, domain badge, and preview text.",
    render: () => (
      <div className="w-full max-w-sm">
        <LinkAttachmentBubble
          link={{
            url: "https://react.dev/blog/2024/12/05/react-19",
            title: "React v19 – React Blog",
            description:
              "Actions, useActionState, useOptimistic, and new Server Components features.",
            domain: "react.dev",
          }}
          isSentByMe={false}
        />
      </div>
    ),
  },
  {
    id: "message-reactions",
    name: "Reactions",
    category: "Message Feed",
    description:
      "Interactive emoji reaction badges with count and active user reaction highlight.",
    render: () => {
      const MessageReactionsDemo = () => {
        const [reactions, setReactions] = React.useState([
          { emoji: "❤️", count: 4, hasReacted: true },
          { emoji: "🔥", count: 2, hasReacted: false },
          { emoji: "👍", count: 1, hasReacted: false },
        ])
        const toggle = (emoji: string) => {
          setReactions((prev) => {
            const exists = prev.find((r) => r.emoji === emoji)
            if (exists) {
              if (exists.hasReacted) {
                return exists.count <= 1
                  ? prev.filter((r) => r.emoji !== emoji)
                  : prev.map((r) =>
                      r.emoji === emoji
                        ? { ...r, count: r.count - 1, hasReacted: false }
                        : r
                    )
              }
              return prev.map((r) =>
                r.emoji === emoji
                  ? { ...r, count: r.count + 1, hasReacted: true }
                  : r
              )
            }
            return [...prev, { emoji, count: 1, hasReacted: true }]
          })
        }
        return (
          <div className="relative flex items-center justify-center p-8">
            <MessageReactions
              reactions={reactions}
              isSentByMe={false}
              contact={
                MOCK_CONTACTS.find((c) => c.type === "group") ??
                MOCK_CONTACTS[1]
              }
              className="static"
              onReactionClick={toggle}
            />
          </div>
        )
      }
      return <MessageReactionsDemo />
    },
  },
  {
    id: "message-reply-preview",
    name: "Reply Preview",
    category: "Message Feed",
    description:
      "Quoted parent message chip embedded inside a reply message bubble.",
    render: () => (
      <div className="w-full max-w-xs rounded-xl border border-border/50 bg-muted/70 p-2">
        <MessageReplyPreview
          replyTo={{
            id: "msg_1",
            senderName: "Shreya Solanki",
            text: "Pelo UI component library valo project start karyo ke baki?",
          }}
          isSentByMe={true}
        />
      </div>
    ),
  },
  {
    id: "delivery-status-icon",
    name: "Delivery Status",
    category: "Message Feed",
    description:
      "Visual message status indicator: sending (clock), sent, delivered, read (blue ticks), failed.",
    render: () => (
      <div className="flex items-center gap-6 rounded-xl border border-border/60 bg-muted/30 p-4">
        <div className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground">
          <DeliveryStatusIcon status="sending" />
          <span>Sending</span>
        </div>
        <div className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground">
          <DeliveryStatusIcon status="sent" />
          <span>Sent</span>
        </div>
        <div className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground">
          <DeliveryStatusIcon status="delivered" />
          <span>Delivered</span>
        </div>
        <div className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground">
          <DeliveryStatusIcon status="read" />
          <span className="font-medium text-read">Read</span>
        </div>
        <div className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground">
          <DeliveryStatusIcon status="failed" />
          <span className="text-destructive">Failed</span>
        </div>
      </div>
    ),
  },
  {
    id: "message-date-separator",
    name: "Date Separator",
    category: "Message Feed",
    description: "Sticky date divider pill grouping messages by day.",
    render: () => (
      <div className="w-full max-w-md">
        <MessageDateSeparator date="10 Nov 2026" />
      </div>
    ),
  },

  // Sidebar & Navigation
  {
    id: "chat-avatar",
    name: "Avatar",
    category: "Sidebar & Navigation",
    description:
      "Universal avatar with size variants, online status dot, and fallback badges.",
    render: () => (
      <div className="flex items-center gap-5 rounded-xl border border-border/60 bg-muted/20 p-4">
        <div className="flex flex-col items-center gap-1 text-xs">
          <ChatAvatar name="Mohit Parmar" size="xs" />
          <span>xs</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-xs">
          <ChatAvatar name="Shreya Solanki" size="sm" showStatus isOnline />
          <span>sm</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-xs">
          <ChatAvatar name="Design Team" type="group" size="default" />
          <span>default</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-xs">
          <ChatAvatar name="Kirtan Patel" size="lg" showStatus isOnline />
          <span>lg</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-xs">
          <ChatAvatar name="Shreya Solanki" size="xl" showStatus isOnline />
          <span>xl</span>
        </div>
      </div>
    ),
  },
  {
    id: "typing-indicator",
    name: "Typing Indicator",
    category: "Sidebar & Navigation",
    description:
      "Animated 3-dot typing wave or text indicator for chat feeds and sidebar rows.",
    render: () => (
      <div className="flex flex-col gap-4 rounded-xl border border-border/60 bg-muted/20 p-5">
        <div className="flex items-center gap-3">
          <span className="min-w-[60px] text-xs text-muted-foreground">
            Dots:
          </span>
          <TypingIndicator variant="dots" />
        </div>
        <div className="flex items-center gap-3">
          <span className="min-w-[60px] text-xs text-muted-foreground">
            Text:
          </span>
          <TypingIndicator variant="text" />
        </div>
        <div className="flex items-center gap-3">
          <span className="min-w-[60px] text-xs text-muted-foreground">
            Full:
          </span>
          <TypingIndicator variant="full" />
        </div>
      </div>
    ),
  },
  {
    id: "sidebar-main-item",
    name: "Chat Item",
    category: "Sidebar & Navigation",
    description:
      "Conversation row with avatar, last message preview, unread count badge, and context menu.",
    render: () => (
      <div className="flex w-full max-w-sm flex-col gap-2 rounded-xl border border-border/60 bg-background p-2">
        <SidebarMainItem contact={MOCK_CONTACTS[0]} />
        <SidebarMainItem contact={MOCK_CONTACTS[1]} isActive />
        <SidebarMainItem contact={MOCK_CONTACTS[3]} />
      </div>
    ),
  },
  {
    id: "sidebar-header",
    name: "Sidebar Header",
    category: "Sidebar & Navigation",
    description:
      "Top sidebar header with search input, compose new chat button, and filter tabs.",
    render: () => {
      const [activeTab, setActiveTab] = React.useState("all")
      return (
        <div className="w-full max-w-sm overflow-hidden rounded-xl border border-border/60 bg-background">
          <SidebarHeader
            tabs={DEFAULT_FILTER_TABS}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onAddTab={() => {}}
          />
        </div>
      )
    },
  },
  {
    id: "filter-tabs",
    name: "Filter Tabs",
    category: "Sidebar & Navigation",
    description:
      "Horizontal scrollable filter tabs (All, Unread, Favorites, Groups) with add tab button.",
    render: () => {
      const [activeTab, setActiveTab] = React.useState("all")
      return (
        <div className="w-full max-w-sm rounded-xl border border-border/60 bg-background p-3">
          <FilterTabs
            tabs={DEFAULT_FILTER_TABS}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onAddTab={() => {}}
          />
        </div>
      )
    },
  },
  {
    id: "sidebar-search",
    name: "Sidebar Search",
    category: "Sidebar & Navigation",
    description:
      "Search bar with focus keyboard shortcut pill (`/`) and instant filter callback.",
    render: () => (
      <div className="w-full max-w-xs">
        <SidebarSearch value="" onChange={() => {}} />
      </div>
    ),
  },
  {
    id: "sidebar-footer",
    name: "Sidebar Footer",
    category: "Sidebar & Navigation",
    description:
      "Bottom profile card with user avatar, status pill, and settings gear launcher.",
    render: () => (
      <div className="w-full max-w-xs overflow-hidden rounded-xl border border-border/60">
        <SidebarFooter onOpenSettings={() => {}} />
      </div>
    ),
  },
  {
    id: "user-settings-sheet",
    name: "User Settings",
    category: "Sidebar & Navigation",
    description:
      "Comprehensive settings sheet covering Profile, Appearance (Dark/Light mode), and Privacy.",
    render: () => (
      <div className="relative flex h-[580px] w-full max-w-[420px] items-center justify-center overflow-hidden rounded-xl border border-border/60 bg-background">
        <ModalPreviewTrigger label="Open User Settings Sheet">
          {(open, setOpen) => (
            <UserSettingsSheet open={open} onOpenChange={setOpen} />
          )}
        </ModalPreviewTrigger>
      </div>
    ),
  },
  {
    id: "archived-chats-sheet",
    name: "Archived Chats",
    category: "Sidebar & Navigation",
    description:
      "Slide-out sheet listing archived conversations with quick restore and delete actions.",
    render: () => (
      <div className="relative flex h-[580px] w-full max-w-[420px] items-center justify-center overflow-hidden rounded-xl border border-border/60 bg-background">
        <ModalPreviewTrigger label="Open Archived Chats Sheet">
          {(open, setOpen) => (
            <ArchivedChatsSheet
              open={open}
              onOpenChange={setOpen}
              contacts={MOCK_CONTACTS}
            />
          )}
        </ModalPreviewTrigger>
      </div>
    ),
  },

  // Header & Details
  {
    id: "chat-header",
    name: "Chat Header",
    category: "Header & Details",
    description:
      "Active conversation top bar with participant avatar, online status, search bar, and options menu.",
    render: () => (
      <div className="w-full max-w-2xl overflow-hidden rounded-xl border border-border/60 shadow-xs">
        <ChatHeader contact={mockContact} messages={mockMessages} />
      </div>
    ),
  },
  {
    id: "chat-header-search",
    name: "Header Search",
    category: "Header & Details",
    description:
      "Animated expanding search bar with match counter (`x/y`) and previous/next navigation.",
    render: () => {
      const ChatHeaderSearchDemo = () => {
        const [isOpen, setIsOpen] = React.useState(true)
        const [query, setQuery] = React.useState("he")
        const [matchIndex, setMatchIndex] = React.useState(0)
        const contact = MOCK_CONTACTS[0]
        const messages = mockMessages
        const matchingIds = React.useMemo(() => {
          const q = query.trim().toLowerCase()
          if (!q) return []
          return messages
            .filter((m) => m.text?.toLowerCase().includes(q))
            .map((m) => m.id)
        }, [query, messages])
        const safeIndex =
          matchingIds.length > 0 ? matchIndex % matchingIds.length : 0

        return (
          <div className="flex h-[480px] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-border/60 bg-background">
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border/40 px-4 py-2.5">
              <div className="flex min-w-0 items-center gap-3">
                <ChatAvatar contact={contact} size="sm" />
                <div className="min-w-0">
                  <p className="truncate text-sm leading-tight font-semibold">
                    {contact.name}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    Last seen recently
                  </p>
                </div>
              </div>
              <ChatHeaderSearch
                isSearchOpen={isOpen}
                onToggleSearch={setIsOpen}
                searchQuery={query}
                onSearchQueryChange={(q) => {
                  setQuery(q)
                  setMatchIndex(0)
                }}
                searchMatchCount={matchingIds.length}
                searchMatchIndex={safeIndex}
                onNextMatch={() =>
                  setMatchIndex((i) =>
                    matchingIds.length ? (i + 1) % matchingIds.length : 0
                  )
                }
                onPrevMatch={() =>
                  setMatchIndex((i) =>
                    matchingIds.length
                      ? (i - 1 + matchingIds.length) % matchingIds.length
                      : 0
                  )
                }
              />
            </div>
            <MessageFeed
              contact={contact}
              messages={messages}
              searchQuery={query}
              activeSearchMessageId={matchingIds[safeIndex]}
            />
          </div>
        )
      }
      return <ChatHeaderSearchDemo />
    },
  },
  {
    id: "chat-header-options-menu",
    name: "Header Menu",
    category: "Header & Details",
    description:
      "Dropdown menu for muting notifications, viewing starred/pinned messages, exporting, clearing, or blocking.",
    render: () => (
      <div className="flex items-center justify-center p-4">
        <ChatHeaderOptionsMenu
          contact={MOCK_CONTACTS[0]}
          messages={mockMessages}
          isMuted={false}
          isBlocked={false}
          starredCount={2}
          pinnedCount={1}
          onToggleMute={() => {}}
          onToggleBlock={() => {}}
          onClearMessages={() => {}}
          onOpenStarredModal={() => {}}
          onOpenPinnedModal={() => {}}
        />
      </div>
    ),
  },
  {
    id: "pinned-message-bar",
    name: "Pinned Bar",
    category: "Header & Details",
    description:
      "Header notification strip for pinned messages with jump-to-message navigation.",
    render: () => (
      <div className="w-full max-w-xl">
        <PinnedMessageBar
          pinnedMessages={[
            {
              id: "pin_1",
              chatId: "chat_2",
              senderId: "u2",
              senderName: "Shreya Solanki",
              text: "Pelo UI component library valo project start karyo ke baki?",
              timestamp: "11:20 am",
              date: "Today",
              isSentByMe: false,
              isPinned: true,
            },
          ]}
          onJumpToMessage={() => {}}
          onUnpin={() => {}}
        />
      </div>
    ),
  },
  {
    id: "forward-message-dialog",
    name: "Forward Dialog",
    category: "Header & Details",
    description:
      "Multi-select modal dialog to forward messages to multiple direct or group chats.",
    render: () => (
      <ModalPreviewTrigger label="Open Forward Dialog">
        {(open, setOpen) => (
          <ForwardMessageDialog
            message={mockMessages[0]}
            open={open}
            onOpenChange={setOpen}
            onForwardConfirm={() => setOpen(false)}
          />
        )}
      </ModalPreviewTrigger>
    ),
  },
  {
    id: "saved-messages-sheet",
    name: "Saved Messages",
    category: "Header & Details",
    description:
      "Slide-out browser for all starred and pinned messages with bulk unpin and delete.",
    render: () => (
      <ModalPreviewTrigger label="Open Starred / Pinned Sheet">
        {(open, setOpen) => (
          <SavedMessagesSheet
            type="starred"
            open={open}
            onOpenChange={setOpen}
            messages={mockMessages.filter((m) => m.isStarred || m.isPinned)}
          />
        )}
      </ModalPreviewTrigger>
    ),
  },
  {
    id: "details-hero",
    name: "Details Hero",
    category: "Header & Details",
    description:
      "Prominent contact profile hero banner with avatar, status text, and quick call/mute actions.",
    render: () => (
      <div className="w-full max-w-xs overflow-hidden rounded-xl border border-border/60 shadow-xs">
        <DetailsHero
          contact={mockContact}
          isMuted={false}
          onToggleMute={() => {}}
        />
      </div>
    ),
  },
  {
    id: "contact-info-card",
    name: "Contact Info",
    category: "Header & Details",
    description:
      "Direct contact info card with mutual groups, block button, and clear chat actions.",
    render: () => (
      <div className="w-full max-w-xs overflow-hidden rounded-xl border border-border/60 shadow-xs">
        <ContactInfoCard
          contact={mockContact}
          mutualGroups={[MOCK_CONTACTS[3], MOCK_CONTACTS[4]]}
          isBlocked={false}
          onToggleBlock={() => {}}
          onClearMessages={() => {}}
        />
      </div>
    ),
  },
  {
    id: "group-info-card",
    name: "Group Info",
    category: "Header & Details",
    description:
      "Group profile card showing members list, admin badges, and online indicators.",
    render: () => (
      <div className="w-full max-w-xs overflow-hidden rounded-xl border border-border/60 shadow-xs">
        <GroupInfoCard contact={MOCK_CONTACTS[3]} contacts={MOCK_CONTACTS} />
      </div>
    ),
  },
  {
    id: "announcement-info-card",
    name: "Announcement Info",
    category: "Header & Details",
    description:
      "Broadcast channel card with subscriber count, channel description, and mute toggle.",
    render: () => (
      <div className="w-full max-w-xs overflow-hidden rounded-xl border border-border/60 shadow-xs">
        <AnnouncementInfoCard contact={MOCK_CONTACTS[6]} />
      </div>
    ),
  },
  {
    id: "details-tabs",
    name: "Media Tabs",
    category: "Header & Details",
    description:
      "Categorized media browser tabs grouping Photos, Documents, and Extracted Links.",
    render: () => (
      <div className="h-[480px] w-[360px] overflow-hidden rounded-xl border border-border/60 shadow-xs">
        <DetailsTabs
          mediaMessages={mockMessages.filter(
            (m) => m.attachment?.type === "photo"
          )}
          fileMessages={mockMessages.filter(
            (m) => m.attachment?.type === "file"
          )}
          links={[]}
          onSelectMedia={() => {}}
        />
      </div>
    ),
  },
  {
    id: "media-lightbox-modal",
    name: "Media Lightbox",
    category: "Header & Details",
    description:
      "Full-screen media lightbox modal with zoom, rotation, forwarding, and download tools.",
    render: () => (
      <ModalPreviewTrigger label="Open Media Lightbox">
        {(open, setOpen) => (
          <MediaLightboxModal
            media={
              open
                ? (mockMessages.find((m) => m.attachment?.type === "photo") ??
                  null)
                : null
            }
            allMedia={mockMessages.filter(
              (m) => m.attachment?.type === "photo"
            )}
            onClose={() => setOpen(false)}
          />
        )}
      </ModalPreviewTrigger>
    ),
  },
  {
    id: "quick-compose",
    name: "Quick Compose",
    category: "Sidebar & Navigation",
    description:
      "Circular plus icon button that opens a contact search and new chat dialog.",
    render: () => <QuickCompose />,
  },
  {
    id: "scroll-to-bottom",
    name: "Scroll Bottom",
    category: "Message Feed",
    description:
      "Floating button to jump back to the latest message with an optional unread count badge.",
    render: () => <ScrollToBottomButton visible={true} unreadCount={3} />,
  },
  {
    id: "unread-divider",
    name: "Unread Divider",
    category: "Message Feed",
    description:
      "Horizontal divider marking where unread messages begin in a conversation.",
    render: () => (
      <div className="w-full max-w-md">
        <UnreadDivider count={4} />
      </div>
    ),
  },
  {
    id: "dropzone-overlay",
    name: "Dropzone Overlay",
    category: "Inputs & Attachments",
    description:
      "Drag-and-drop overlay shown over the chat panel when dragging files to send.",
    render: () => (
      <div className="relative h-64 w-full max-w-md overflow-hidden rounded-xl border border-border/60 bg-background">
        <DropzoneOverlay visible={true} />
      </div>
    ),
  },
  {
    id: "call-modal",
    name: "Call Modal",
    category: "Header & Details",
    description:
      "Voice and video call dialog with mute, camera, speaker, and end-call controls.",
    render: () => (
      <ModalPreviewTrigger label="Open Call Modal">
        {(open, setOpen) => (
          <CallModal
            open={open}
            onOpenChange={setOpen}
            contact={MOCK_CONTACTS[1]}
            mode="video"
          />
        )}
      </ModalPreviewTrigger>
    ),
  },
  {
    id: "details-header",
    name: "Details Header",
    category: "Header & Details",
    description: "Top header bar for the chat details panel with close action.",
    render: () => (
      <div className="w-full max-w-sm overflow-hidden rounded-xl border border-border/60 bg-background">
        <DetailsHeader contact={MOCK_CONTACTS[0]} onClose={() => {}} />
      </div>
    ),
  },
  {
    id: "media-preview-card",
    name: "Media Preview",
    category: "Header & Details",
    description: "Compact media thumbnail grid preview in the details panel.",
    render: () => (
      <div className="w-full max-w-sm">
        <MediaPreviewCard
          mediaMessages={mockMessages.filter(
            (m) => m.attachment?.type === "photo"
          )}
          onOpenAll={() => {}}
          onSelectMedia={() => {}}
        />
      </div>
    ),
  },
  {
    id: "media-tab-content",
    name: "Media Grid",
    category: "Header & Details",
    description:
      "Grid of shared photos and videos inside the details media tab.",
    render: () => (
      <div className="h-72 w-full max-w-sm overflow-y-auto rounded-xl border border-border/60 bg-background p-3">
        <MediaTabContent
          mediaMessages={mockMessages.filter(
            (m) => m.attachment?.type === "photo"
          )}
          onSelectMedia={() => {}}
        />
      </div>
    ),
  },
  {
    id: "files-tab-content",
    name: "Files List",
    category: "Header & Details",
    description:
      "List of shared documents and files inside the details files tab.",
    render: () => (
      <div className="h-72 w-full max-w-sm overflow-y-auto rounded-xl border border-border/60 bg-background p-3">
        <FilesTabContent
          fileMessages={mockMessages.filter(
            (m) => m.attachment?.type === "file"
          )}
        />
      </div>
    ),
  },
  {
    id: "links-tab-content",
    name: "Links List",
    category: "Header & Details",
    description:
      "List of shared URLs and link previews inside the details links tab.",
    render: () => (
      <div className="h-72 w-full max-w-sm overflow-y-auto rounded-xl border border-border/60 bg-background p-3">
        <LinksTabContent
          links={[
            {
              id: "link_1",
              url: "https://react.dev/blog/2024/12/05/react-19",
              title: "React v19 – React Blog",
              domain: "react.dev",
              senderName: "Shreya Solanki",
              timestamp: "11:30 am",
            },
          ]}
        />
      </div>
    ),
  },
  {
    id: "mention-autocomplete",
    name: "Mention Menu",
    category: "Inputs & Attachments",
    description:
      "Floating autocomplete menu for mentioning group members or @all.",
    render: () => (
      <div className="relative flex h-64 w-full max-w-sm items-end justify-center">
        <MentionAutocomplete
          open={true}
          members={MOCK_CONTACTS[3].members ?? []}
          onSelectMember={() => {}}
          onClose={() => {}}
        />
      </div>
    ),
  },
  {
    id: "message-actions-popover",
    name: "Message Actions",
    category: "Message Feed",
    description:
      "Quick reaction and action popover (reply, copy, forward, star, pin, delete).",
    render: () => (
      <div className="flex items-center justify-center p-4">
        <MessageActionsPopover
          isSentByMe={false}
          isStarred={false}
          isPinned={false}
          onQuickReaction={() => {}}
          onReply={() => {}}
          onCopy={() => {}}
          onForward={() => {}}
          onStar={() => {}}
          onPin={() => {}}
          onDelete={() => {}}
        />
      </div>
    ),
  },
  {
    id: "sidebar-item-context-menu",
    name: "Chat Context Menu",
    category: "Sidebar & Navigation",
    description:
      "Context menu for pinning, muting, marking unread, archiving, or deleting a chat.",
    render: () => (
      <Popover defaultOpen>
        <PopoverTrigger
          render={<Button variant="secondary">Open Chat Menu</Button>}
        />
        <SidebarItemContextMenu
          contact={MOCK_CONTACTS[0]}
          onTogglePin={() => {}}
          onToggleMute={() => {}}
          onToggleUnread={() => {}}
          onToggleArchive={() => {}}
          onDelete={() => {}}
        />
      </Popover>
    ),
  },
  {
    id: "create-tab-sheet",
    name: "Create Tab",
    category: "Sidebar & Navigation",
    description:
      "Slide-out sheet to create custom filter tabs with selected conversations.",
    render: () => (
      <div className="relative flex h-[580px] w-full max-w-[420px] items-center justify-center overflow-hidden rounded-xl border border-border/60 bg-background">
        <ModalPreviewTrigger label="Open Create Tab">
          {(open, setOpen) => (
            <CreateTabSheet
              open={open}
              onOpenChange={setOpen}
              contacts={MOCK_CONTACTS}
              onCreateTab={() => {}}
            />
          )}
        </ModalPreviewTrigger>
      </div>
    ),
  },
  {
    id: "profile-settings-view",
    name: "Profile Settings",
    category: "Sidebar & Navigation",
    description:
      "Profile editor view for name, username, about bio, and avatar.",
    render: () => (
      <div className="w-full max-w-sm rounded-xl border border-border/60 bg-background p-4">
        <ProfileSettingsView onBack={() => {}} />
      </div>
    ),
  },
  {
    id: "appearance-settings-view",
    name: "Appearance Settings",
    category: "Sidebar & Navigation",
    description: "Theme mode and Enter-to-send preference controls.",
    render: () => (
      <div className="w-full max-w-sm rounded-xl border border-border/60 bg-background p-4">
        <AppearanceSettingsView onBack={() => {}} />
      </div>
    ),
  },
  {
    id: "privacy-settings-view",
    name: "Privacy Settings",
    category: "Sidebar & Navigation",
    description: "Blocked contacts management view.",
    render: () => (
      <div className="w-full max-w-sm rounded-xl border border-border/60 bg-background p-4">
        <PrivacySettingsView onBack={() => {}} />
      </div>
    ),
  },
]

export function getComponentById(id: string): ComponentEntry | undefined {
  return COMPONENTS_CATALOG.find((c) => c.id === id)
}
