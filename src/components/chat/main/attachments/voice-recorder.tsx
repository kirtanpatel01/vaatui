import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  IconPlayerPauseFilled,
  IconPlayerPlayFilled,
  IconTrash,
  IconSend,
} from "@tabler/icons-react"
import { cn } from "cn"

export interface VoiceRecorderProps extends React.HTMLAttributes<HTMLDivElement> {
  isRecording: boolean
  isPaused: boolean
  recordingSeconds: number
  liveFrequencies: number[]
  onPause: () => void
  onResume: () => void
  onCancel: () => void
  onSend: () => void
}

export function VoiceRecorder({
  isRecording,
  isPaused,
  recordingSeconds,
  liveFrequencies,
  onPause,
  onResume,
  onCancel,
  onSend,
  className,
  ...props
}: VoiceRecorderProps) {
  if (!isRecording) return null

  const minutes = Math.floor(recordingSeconds / 60)
  const seconds = recordingSeconds % 60
  const formattedSeconds = seconds < 10 ? `0${seconds}` : seconds

  return (
    <div
      className={cn(
        "flex w-full animate-in items-center gap-3 rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-2.5 duration-150 fade-in-0 dark:bg-destructive/20",
        className
      )}
      {...props}
    >
      {/* Pulsing recording indicator */}
      <div className="flex shrink-0 items-center gap-2">
        <span className="relative flex size-3">
          {!isPaused && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-destructive opacity-75" />
          )}
          <span
            className={cn(
              "relative inline-flex size-3 rounded-full",
              isPaused ? "bg-starred" : "bg-destructive"
            )}
          />
        </span>
        <span className="min-w-[36px] text-sm font-semibold text-destructive tabular-nums">
          {minutes}:{formattedSeconds}
        </span>
        {isPaused && (
          <span className="rounded-sm bg-starred/15 px-1.5 py-0.5 text-sm font-semibold tracking-wider text-starred">
            Paused
          </span>
        )}
      </div>

      {/* Real-time audio waveform reacting dynamically to user's mic voice */}
      <div className="flex h-6 flex-1 items-center justify-center gap-1 overflow-hidden px-2">
        {liveFrequencies.map((pct, i) => (
          <span
            key={i}
            style={{
              height: `${isPaused ? 8 : pct}%`,
            }}
            className={cn(
              "w-1 rounded-full transition-all duration-75",
              isPaused
                ? "bg-muted-foreground/30"
                : "bg-destructive/75 hover:bg-destructive"
            )}
          />
        ))}
      </div>

      {/* Pause / Resume button */}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={isPaused ? onResume : onPause}
        className="size-8 shrink-0 cursor-pointer rounded-full text-foreground hover:bg-destructive/15"
        title={isPaused ? "Resume recording" : "Pause recording"}
      >
        {isPaused ? (
          <IconPlayerPlayFilled className="size-4 text-online" />
        ) : (
          <IconPlayerPauseFilled className="size-4 text-destructive" />
        )}
      </Button>

      {/* Cancel recording button */}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={onCancel}
        className="size-8 shrink-0 cursor-pointer rounded-full text-muted-foreground hover:bg-destructive/15 hover:text-destructive"
        title="Cancel recording"
      >
        <IconTrash className="size-4" />
      </Button>

      {/* Send / Stop recording button */}
      <Button
        type="button"
        variant="destructive"
        size="icon"
        onClick={onSend}
        className="shrink-0"
        title="Send voice note"
      >
        <IconSend className="size-4" />
      </Button>
    </div>
  )
}

export default VoiceRecorder
