import * as React from "react"

export function Steps({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex flex-col gap-8 pl-9 before:absolute before:top-2 before:bottom-2 before:left-3.5 before:w-px before:bg-border">
      {children}
    </div>
  )
}

export interface StepProps {
  number: number
  title: string
  children?: React.ReactNode
}

export function Step({ number, title, children }: StepProps) {
  return (
    <div className="relative flex flex-col gap-3">
      <div
        aria-hidden="true"
        className="absolute top-0 -left-9 flex size-7 items-center justify-center rounded-full border border-border bg-background font-mono font-medium text-foreground"
      >
        {number}
      </div>
      <h3 className="leading-7 font-medium text-foreground">{title}</h3>
      {children ? <div className="flex flex-col gap-3">{children}</div> : null}
    </div>
  )
}
