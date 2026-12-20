import { type PollData } from "@/data/mock-messages"
import { IconCheck } from "@tabler/icons-react"
import { cn } from "cn"

export interface PollBubbleProps {
  poll: PollData
  isSentByMe: boolean
  onVote?: (optionId: string) => void
}

export function PollBubble({ poll, isSentByMe, onVote }: PollBubbleProps) {
  const totalVotes = poll.options.reduce(
    (sum, opt) => sum + (opt.votes?.length || 0),
    0
  )

  return (
    <div className="flex max-w-[320px] min-w-[260px] flex-col gap-2 select-none">
      <div className="flex items-center justify-between gap-2">
        <h3
          className={cn(
            "text-sm leading-snug font-semibold",
            isSentByMe ? "text-chat-bubble-sent-foreground" : "text-foreground"
          )}
        >
          {poll.question}
        </h3>
      </div>

      <p
        className={cn(
          "text-xs",
          isSentByMe
            ? "text-chat-bubble-sent-foreground/75"
            : "text-muted-foreground"
        )}
      >
        {poll.allowMultiple ? "Select one or more" : "Select one"} •{" "}
        {totalVotes} {totalVotes === 1 ? "vote" : "votes"}
      </p>

      {/* Options */}
      <div className="mt-0.5 space-y-1.5">
        {poll.options.map((option) => {
          const voteCount = option.votes?.length || 0
          const percentage =
            totalVotes > 0 ? Math.round((voteCount / totalVotes) * 100) : 0
          const hasVoted = Boolean(option.votes?.includes("curr_user"))

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onVote?.(option.id)}
              className={cn(
                "group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-xl border p-2.5 text-left transition-all",
                hasVoted
                  ? isSentByMe
                    ? "border-chat-bubble-sent-foreground/40 bg-chat-bubble-sent-foreground/25 shadow-xs"
                    : "border-primary/80 bg-primary/10 shadow-xs"
                  : isSentByMe
                    ? "border-chat-bubble-sent-foreground/20 bg-chat-bubble-sent-foreground/10 hover:border-chat-bubble-sent-foreground/30 hover:bg-chat-bubble-sent-foreground/15"
                    : "border-border/70 bg-muted/40 hover:border-border hover:bg-muted/70"
              )}
            >
              {/* Animated Progress Bar fill */}
              <div
                className={cn(
                  "pointer-events-none absolute inset-y-0 left-0 transition-all duration-300",
                  hasVoted
                    ? isSentByMe
                      ? "bg-chat-bubble-sent-foreground/30"
                      : "bg-primary/20"
                    : isSentByMe
                      ? "bg-chat-bubble-sent-foreground/15"
                      : "bg-muted-foreground/10"
                )}
                style={{ width: `${percentage}%` }}
              />

              <div className="relative z-10 flex items-center justify-between text-xs font-medium">
                <div className="flex min-w-0 items-center gap-2">
                  <div
                    className={cn(
                      "flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors",
                      hasVoted
                        ? "border-primary bg-primary text-primary-foreground"
                        : isSentByMe
                          ? "border-chat-bubble-sent-foreground/40 group-hover:border-chat-bubble-sent-foreground"
                          : "border-muted-foreground/40 group-hover:border-foreground"
                    )}
                  >
                    {hasVoted && <IconCheck className="size-2.5 stroke-[3]" />}
                  </div>
                  <span
                    className={cn(
                      "truncate",
                      isSentByMe
                        ? "text-chat-bubble-sent-foreground"
                        : "text-foreground"
                    )}
                  >
                    {option.text}
                  </span>
                </div>

                <span
                  className={cn(
                    "ml-2 shrink-0 text-xs font-medium tabular-nums",
                    isSentByMe
                      ? "text-chat-bubble-sent-foreground/80"
                      : "text-muted-foreground"
                  )}
                >
                  {percentage}%
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default PollBubble
