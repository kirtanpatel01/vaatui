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
