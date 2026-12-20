import * as React from "react"
import { motion } from "motion/react"
import { type ChatMessage } from "@/data/mock-messages"
import { type UserProfile } from "@/data/mock-contacts"
import { VoiceNoteBubble } from "./voice-note-bubble"
import { PhotoAttachmentBubble } from "./photo-attachment-bubble"
import { FileAttachmentBubble } from "./file-attachment-bubble"
import { LinkAttachmentBubble } from "./link-attachment-bubble"
import { PollBubble } from "./poll-bubble"
import { ContactBubble } from "./contact-bubble"
import { TextBubble } from "./text-bubble"
import { MessageReplyPreview } from "./message-reply-preview"
import { MessageReactions } from "./message-reactions"
import { MessageActionButtons } from "./message-actions-popover"
import { DeliveryStatusIcon } from "./delivery-status-icon"
import { ChatAvatar } from "@/components/chat/ui/chat-avatar"
import { IconArrowForwardUp, IconStar, IconPin } from "@tabler/icons-react"
import { toast } from "@/components/ui/toast"
import { cn } from "cn"

export interface MessageItemProps {
  message: ChatMessage
  contact?: UserProfile
  searchQuery?: string
  isSearchActiveMatch?: boolean
  onReply?: (message: ChatMessage) => void
  onCopy?: (text: string) => void
  onForward?: (message: ChatMessage) => void
  onStar?: (message: ChatMessage) => void
  onPin?: (message: ChatMessage) => void
  onDeleteMessage?: (messageId: string) => void
  onReact?: (messageId: string, emoji: string) => void
  onVotePoll?: (messageId: string, optionId: string) => void
}

export function MessageItem({
  message,
  contact,
  searchQuery = "",
  isSearchActiveMatch = false,
  onReply,
  onCopy,
  onForward,
  onStar,
  onPin,
  onDeleteMessage,
  onReact,
  onVotePoll,
}: MessageItemProps) {
  if ((message as ChatMessage & { isSystem?: boolean }).isSystem) {
    return (
      <div className="my-2 flex justify-center">
        <span className="rounded-full bg-muted/80 px-3 py-1 text-xs font-medium text-muted-foreground select-none">
          {message.text}
        </span>
      </div>
    )
  }

  const isMe = message.isSentByMe
  const isGroup = contact?.type === "group"

  const senderInitials = message.senderName
    ? message.senderName
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "?"

  const contentType = message.attachment?.type ?? "text"

  const handleCopy = async () => {
    if (contentType === "text" && message.text) {
      if (onCopy) onCopy(message.text)
      else await navigator.clipboard?.writeText(message.text)
      toast.add({
        title: "Text copied",
        description: "Message text copied to clipboard",
        type: "success",
      })
    } else if (contentType === "photo" && message.attachment?.thumbnailUrl) {
      try {
        const response = await fetch(message.attachment.thumbnailUrl)
        const blob = await response.blob()
        await navigator.clipboard?.write([
          new ClipboardItem({ [blob.type]: blob }),
        ])
        toast.add({
          title: "Image copied",
          description: "Image copied to clipboard",
          type: "success",
        })
      } catch (err) {
        // Fallback to copying URL if clipboard write of binary image is restricted
        await navigator.clipboard?.writeText(message.attachment.thumbnailUrl)
        toast.add({
          title: "Image link copied",
          description: "Image URL copied to clipboard",
          type: "success",
        })
      }
    }
  }

  const handleRowDoubleClick = (e: React.MouseEvent) => {
    // Prevent triggering reply when double-clicking interactive buttons or popover content
    const target = e.target as HTMLElement
    if (target.closest("button") || target.closest("[role='dialog']")) return
    onReply?.(message)
  }

  return (
    <div
      id={`message-${message.id}`}
      onDoubleClick={handleRowDoubleClick}
      className={cn(
        "group relative flex w-full items-center gap-1.5 py-0.5 transition-all duration-150 select-none",
        message.reactions && message.reactions.length > 0 && "mb-2.5",
        isMe ? "justify-end" : "justify-start"
      )}
    >
      {/* Received Avatar in Group chats */}
      {!isMe && isGroup && (
        <ChatAvatar
          size="xs"
          src={message.senderAvatar}
          name={message.senderName}
          className="self-end"
        />
      )}

      {/* External Action Controls (Outside the Bubble) */}
      <MessageActionButtons
        isSentByMe={isMe}
        isStarred={message.isStarred}
        isPinned={message.isPinned}
        contentType={contentType}
        onReply={() => onReply?.(message)}
        onCopy={handleCopy}
        onForward={() => onForward?.(message)}
        onStar={() => onStar?.(message)}
        onPin={() => onPin?.(message)}
        onDelete={() => onDeleteMessage?.(message.id)}
        onQuickReaction={(emoji) => onReact?.(message.id, emoji)}
      />

      {/* Message Card Container */}
      <div
        className={cn(
          "relative flex max-w-[85%] flex-col sm:max-w-[70%]",
          isMe ? "items-end" : "items-start"
        )}
      >
        {/* Sender Name in group chats */}
        {!isMe && isGroup && (
          <span className="mb-1 ml-2 text-xs font-semibold text-primary/90 select-none">
            {message.senderName}
          </span>
        )}

        {/* Forwarded Header Indicator */}
        {message.isForwarded && (
          <div
            className={cn(
              "mb-1 flex items-center gap-1 px-1 text-xs font-medium italic select-none",
              isMe
                ? "justify-end text-chat-bubble-sent-foreground/75"
                : "justify-start text-muted-foreground"
            )}
          >
            <IconArrowForwardUp className="size-3.5" />
            <span>Forwarded</span>
          </div>
        )}

        {/* Media Attachments or Card Bubble */}
        {message.attachment?.type === "audio" ? (
          <div className="flex flex-col gap-1">
            <VoiceNoteBubble
              duration={message.attachment.duration}
              url={message.attachment.url}
              waveform={message.attachment.waveform}
              isSentByMe={isMe}
            />
            <div
              className={cn(
                "flex items-center gap-1 px-1.5 text-xs text-muted-foreground select-none",
                isMe ? "justify-end" : "justify-start"
              )}
            >
              <span>{message.timestamp}</span>
              {isMe && (
                <DeliveryStatusIcon
                  status={message.status}
                  className="size-3"
                />
              )}
            </div>
          </div>
        ) : message.attachment?.type === "photo" ||
          message.attachment?.type === "video" ? (
          <div className="relative">
            <PhotoAttachmentBubble
              thumbnailUrl={message.attachment.thumbnailUrl}
              fileName={message.attachment.fileName}
              fileSize={message.attachment.fileSize}
              timestamp={message.timestamp}
              caption={message.text}
              status={message.status}
              isSentByMe={isMe}
            />
            <MessageReactions
              reactions={message.reactions}
              isSentByMe={isMe}
              contact={contact}
              onReactionClick={(emoji) => onReact?.(message.id, emoji)}
            />
          </div>
        ) : (
          <motion.div
            drag="x"
            dragConstraints={
              isMe ? { left: -64, right: 0 } : { left: 0, right: 64 }
            }
            dragElastic={0.2}
            dragSnapToOrigin
            style={{ touchAction: "pan-y" }}
            onDragEnd={(_, info) => {
              if (Math.abs(info.offset.x) >= 48) {
                onReply?.(message)
              }
            }}
            className="flex flex-col gap-1"
          >
            {message.attachment?.type === "link" && (
              <LinkAttachmentBubble
                link={message.attachment.link}
                url={message.attachment.url}
                isSentByMe={isMe}
              />
            )}

            {/* Standard Precision Bubble Card */}
            <div
              className={cn(
                "relative rounded-2xl px-3.5 py-2 text-sm leading-relaxed transition-all duration-200 select-text",
                isSearchActiveMatch &&
                  "shadow-md ring-2 ring-primary ring-offset-2 ring-offset-background",
                isMe
                  ? "rounded-tr-xs border border-border/80 bg-chat-bubble-sent text-chat-bubble-sent-foreground shadow-sm"
                  : "rounded-tl-xs border border-border/60 bg-chat-bubble-received text-chat-bubble-received-foreground shadow-xs hover:border-border"
              )}
            >
              {/* Quoted Reply Preview */}
              {message.replyTo && (
                <div className="mb-1.5">
                  <MessageReplyPreview
                    replyTo={message.replyTo}
                    isSentByMe={isMe}
                  />
                </div>
              )}

              {/* Special Attachment Bubbles: Poll, Contact, File */}
              {message.attachment?.type === "poll" &&
                message.attachment.poll && (
                  <div className="mb-1.5">
                    <PollBubble
                      poll={message.attachment.poll}
                      isSentByMe={isMe}
                      onVote={(optId) => onVotePoll?.(message.id, optId)}
                    />
                  </div>
                )}

              {message.attachment?.type === "contact" &&
                message.attachment.contact && (
                  <div className="mb-1.5">
                    <ContactBubble
                      contact={message.attachment.contact}
                      isSentByMe={isMe}
                    />
                  </div>
                )}

              {message.attachment?.type === "file" && (
                <div className="mb-1.5">
                  <FileAttachmentBubble
                    fileName={message.attachment.fileName}
                    fileSize={message.attachment.fileSize}
                    url={message.attachment.url}
                    isSentByMe={isMe}
                  />
                </div>
              )}

              {/* Bubble Content & Inline Footer */}
              <div className="flex flex-wrap items-end gap-x-2 gap-y-0.5">
                {message.text && (
                  <TextBubble
                    text={message.text}
                    searchQuery={searchQuery}
                    isSearchActiveMatch={isSearchActiveMatch}
                    isSentByMe={isMe}
                  />
                )}

                {/* Integrated Inline Timestamp & Status Indicator */}
                <div
                  className={cn(
                    "ml-auto inline-flex shrink-0 items-center gap-1 pb-0.5 select-none",
                    isMe
                      ? "text-chat-bubble-sent-foreground/75"
                      : "text-muted-foreground"
                  )}
                >
                  {message.isStarred && (
                    <IconStar className="size-3 shrink-0 fill-starred text-starred" />
                  )}
                  {message.isPinned && (
                    <IconPin className="size-3 shrink-0 text-primary" />
                  )}
                  <span className="text-xs leading-none tracking-tight tabular-nums">
                    {message.timestamp}
                  </span>
                  {isMe && (
                    <DeliveryStatusIcon
                      status={message.status}
                      className="size-3"
                    />
                  )}
                </div>
              </div>

              {/* Emoji Reactions Badge */}
              <MessageReactions
                reactions={message.reactions}
                isSentByMe={isMe}
                contact={contact}
                onReactionClick={(emoji) => onReact?.(message.id, emoji)}
              />
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default MessageItem
