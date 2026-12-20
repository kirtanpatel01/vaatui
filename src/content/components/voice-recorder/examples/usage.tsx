import { VoiceRecorder } from "@/components/chat/main/attachments/voice-recorder"

export default function VoiceRecorderExample() {
  return (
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
  )
}
