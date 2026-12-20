import { ContactBubble } from "@/components/chat/main/message-feed/contact-bubble"

export default function ContactBubbleExample() {
  return (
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
  )
}
