import * as React from "react"
import { motion, useReducedMotion } from "motion/react"
import { cn } from "cn"

export interface TypingIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "dots" | "text"
  text?: string
}

function AnimatedDots({
  shouldReduceMotion,
}: {
  shouldReduceMotion: boolean | null
}) {
  return (
    <span className="inline-flex items-center gap-1" aria-hidden="true">
      {[0, 1, 2].map((index) => (
        <motion.span
          key={index}
          className="size-1.5 rounded-full bg-muted-foreground/70"
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: [0, -4, 0],
                  opacity: [0.4, 1, 0.4],
                }
          }
          transition={{
            duration: 0.9,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.15,
          }}
        />
      ))}
    </span>
  )
}

export function TypingIndicator({
  variant = "text",
  text = "Typing",
  className,
  ...props
}: TypingIndicatorProps) {
  const shouldReduceMotion = useReducedMotion()

  if (variant === "dots") {
    return (
      <div
        role="status"
        aria-label={text}
        className={cn(
          "inline-flex w-fit items-center rounded-2xl rounded-tl-xs bg-secondary px-3 py-2.5",
          className
        )}
        {...props}
      >
        <AnimatedDots shouldReduceMotion={shouldReduceMotion} />
      </div>
    )
  }

  return (
    <span
      role="status"
      aria-label={text}
      className={cn("inline-flex text-sm font-medium text-online", className)}
      {...props}
    >
      <motion.span
        animate={shouldReduceMotion ? undefined : { opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        {text}
      </motion.span>
    </span>
  )
}

export default TypingIndicator
