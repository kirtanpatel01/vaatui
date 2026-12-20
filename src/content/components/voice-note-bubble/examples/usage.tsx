import { VoiceNoteBubble } from "@/components/chat/main/message-feed/voice-note-bubble"

export default function VoiceNoteBubbleExample() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <VoiceNoteBubble
        duration="0:42"
        waveform={[
          25, 40, 75, 90, 60, 45, 80, 65, 40, 70, 95, 55, 35, 85, 40, 60, 75,
          90, 50, 30,
        ]}
        isSentByMe={false}
      />
      <VoiceNoteBubble
        duration="1:15"
        waveform={[
          30, 55, 80, 95, 70, 50, 85, 60, 45, 75, 90, 60, 40, 90, 50, 70, 85,
          95, 60, 40,
        ]}
        isSentByMe={true}
      />
    </div>
  )
}
