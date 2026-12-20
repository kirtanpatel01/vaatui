import * as React from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { IconChartBar, IconPlus, IconTrash } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { cn } from "cn"

export const CreatePollModalTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof Button>
>(({ className, ...props }, ref) => (
  <Button
    ref={ref}
    type="button"
    variant="secondary"
    size="icon"
    className={cn("shrink-0", className)}
    aria-label="Create poll"
    {...props}
  >
    <IconChartBar className="size-4" />
  </Button>
))
CreatePollModalTrigger.displayName = "CreatePollModalTrigger"

export const CreatePollModalMenuItem = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, children, ...props }, ref) => (
  <button
    ref={ref}
    type="button"
    className={cn(
      "flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-left text-foreground transition-colors select-none hover:bg-muted",
      className
    )}
    {...props}
  >
    <IconChartBar className="size-4 text-muted-foreground" />
    <span>{children ?? "Poll"}</span>
  </button>
))
CreatePollModalMenuItem.displayName = "CreatePollModalMenuItem"

export interface CreatePollModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onCreatePoll: (
    question: string,
    options: string[],
    allowMultiple: boolean
  ) => void
}

export function CreatePollModal({
  open,
  onOpenChange,
  onCreatePoll,
}: CreatePollModalProps) {
  const [question, setQuestion] = React.useState("")
  const [options, setOptions] = React.useState<string[]>(["", ""])
  const [allowMultiple, setAllowMultiple] = React.useState(false)

  React.useEffect(() => {
    if (open) {
      setQuestion("")
      setOptions(["", ""])
      setAllowMultiple(false)
    }
  }, [open])

  const handleOptionChange = (idx: number, val: string) => {
    setOptions((prev) => {
      const next = [...prev]
      next[idx] = val
      return next
    })
  }

  const handleAddOption = () => {
    if (options.length < 8) {
      setOptions((prev) => [...prev, ""])
    }
  }

  const handleRemoveOption = (idx: number) => {
    if (options.length > 2) {
      setOptions((prev) => prev.filter((_, i) => i !== idx))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const validQuestion = question.trim()
    const validOptions = options.map((o) => o.trim()).filter(Boolean)

    if (!validQuestion || validOptions.length < 2) return

    onCreatePoll(validQuestion, validOptions, allowMultiple)
    onOpenChange(false)
  }

  const canSubmit =
    question.trim().length > 0 && options.filter((o) => o.trim()).length >= 2

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0 overflow-hidden p-0 sm:max-w-md">
        <form onSubmit={handleSubmit} className="flex flex-col">
          {/* Header */}
          <DialogHeader className="border-b p-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <IconChartBar className="size-4" />
              </div>
              <DialogTitle className="text-sm font-semibold text-foreground">
                Create a poll
              </DialogTitle>
            </div>
          </DialogHeader>

          {/* Form Body */}
          <div className="max-h-[60vh] space-y-4 overflow-y-auto p-5">
            {/* Question Input */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-foreground">
                Question
              </label>
              <input
                type="text"
                required
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask a question..."
                className="h-9 w-full rounded-xl border border-border/80 bg-muted/30 px-3 text-sm text-foreground transition-colors placeholder:text-muted-foreground focus:border-primary/80 focus:outline-hidden"
              />
            </div>

            {/* Options */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">
                Options
              </label>
              <div className="space-y-2">
                {options.map((opt, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      required
                      value={opt}
                      onChange={(e) => handleOptionChange(idx, e.target.value)}
                      placeholder={`Option ${idx + 1}`}
                      className="h-8 flex-1 rounded-xl border border-border/80 bg-muted/20 px-3 text-sm text-foreground transition-colors placeholder:text-muted-foreground focus:border-primary/80 focus:outline-hidden"
                    />
                    {options.length > 2 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveOption(idx)}
                        className="cursor-pointer rounded-lg p-1.5 text-muted-foreground transition-colors hover:text-destructive"
                        title="Remove option"
                      >
                        <IconTrash className="size-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {options.length < 8 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleAddOption}
                  className="mt-1 h-8 w-full cursor-pointer gap-1.5 text-sm text-primary hover:text-primary/90"
                >
                  <IconPlus className="size-3.5" />
                  <span>Add option</span>
                </Button>
              )}
            </div>

            {/* Settings: Allow Multiple */}
            <label className="flex cursor-pointer items-center gap-2.5 border-t border-border/50 pt-2 select-none">
              <input
                type="checkbox"
                checked={allowMultiple}
                onChange={(e) => setAllowMultiple(e.target.checked)}
                className="size-4 cursor-pointer rounded accent-primary"
              />
              <span className="text-sm font-medium text-foreground">
                Allow multiple answers
              </span>
            </label>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-2 border-t bg-muted/30 p-3">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onOpenChange(false)}
              className="cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              disabled={!canSubmit}
              className="cursor-pointer"
            >
              Create Poll
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default CreatePollModal
