# Poll Bubble

Interactive poll bubble with voting, option percentages, and voter count indicators.

## Installation

### CLI

```bash
npx shadcn@latest add kirtanpatel01/vaatui/poll-bubble
```

### Manual

1. Install the following dependencies:

```bash
npm install @tabler/icons-react cn
```

Copy `components/chat/main/message-feed/poll-bubble.tsx` into your project:

```tsx
import { type PollData } from "@/data/mock-messages"
import { IconCheck } from "@tabler/icons-react"
import { cn } from "cn"

export interface PollBubbleProps {
  poll: PollData
  isSentByMe: boolean
  onVote?: (optionId: string) => void
}

export function PollBubble({ poll, isSentByMe, onVote }: PollBubbleProps) {
  const totalVotes = poll.options.reduce((sum, opt) => sum + (opt.votes?.length || 0), 0)

  return (
    <div className="flex flex-col gap-2 min-w-[260px] max-w-[320px] select-none">
      <div className="flex items-center justify-between gap-2">
        <h3
          className={cn(
            "text-sm font-semibold leading-snug",
            isSentByMe ? "text-chat-bubble-sent-foreground" : "text-foreground"
          )}
        >
          {poll.question}
        </h3>
      </div>

      <p
        className={cn(
          "text-xs",
          isSentByMe ? "text-chat-bubble-sent-foreground/75" : "text-muted-foreground"
        )}
      >
        {poll.allowMultiple ? "Select one or more" : "Select one"} • {totalVotes} {totalVotes === 1 ? "vote" : "votes"}
      </p>

      {/* Options */}
      <div className="space-y-1.5 mt-0.5">
        {poll.options.map((option) => {
          const voteCount = option.votes?.length || 0
          const percentage = totalVotes > 0 ? Math.round((voteCount / totalVotes) * 100) : 0
          const hasVoted = Boolean(option.votes?.includes("curr_user"))

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onVote?.(option.id)}
              className={cn(
                "relative flex w-full flex-col overflow-hidden rounded-xl border p-2.5 text-left transition-all cursor-pointer group",
                hasVoted
                  ? isSentByMe
                    ? "border-chat-bubble-sent-foreground/40 bg-chat-bubble-sent-foreground/25 shadow-xs"
                    : "border-primary/80 bg-primary/10 shadow-xs"
                  : isSentByMe
                    ? "border-chat-bubble-sent-foreground/20 bg-chat-bubble-sent-foreground/10 hover:bg-chat-bubble-sent-foreground/15 hover:border-chat-bubble-sent-foreground/30"
                    : "border-border/70 bg-muted/40 hover:bg-muted/70 hover:border-border"
              )}
            >
              {/* Animated Progress Bar fill */}
              <div
                className={cn(
                  "absolute inset-y-0 left-0 transition-all duration-300 pointer-events-none",
                  hasVoted
                    ? isSentByMe ? "bg-chat-bubble-sent-foreground/30" : "bg-primary/20"
                    : isSentByMe ? "bg-chat-bubble-sent-foreground/15" : "bg-muted-foreground/10"
                )}
                style={{ width: `${percentage}%` }}
              />

              <div className="relative z-10 flex items-center justify-between text-xs font-medium">
                <div className="flex items-center gap-2 min-w-0">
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
                      isSentByMe ? "text-chat-bubble-sent-foreground" : "text-foreground"
                    )}
                  >
                    {option.text}
                  </span>
                </div>

                <span
                  className={cn(
                    "text-xs tabular-nums ml-2 shrink-0 font-medium",
                    isSentByMe ? "text-chat-bubble-sent-foreground/80" : "text-muted-foreground"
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
```

## Usage

```tsx
import * as React from "react"
import { PollBubble } from "@/components/chat/main/message-feed/poll-bubble"

export default function PollBubbleExample() {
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
}
```

## API Reference

### PollBubble

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `poll` | `PollData` | - | Required poll prop. |
| `isSentByMe` | `boolean` | - | Required isSentByMe prop. |
| `onVote` | `(optionId: string) => void \| undefined` | - | Optional onVote prop. |
