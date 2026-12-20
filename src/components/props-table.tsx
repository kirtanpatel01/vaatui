import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { IconChevronDown } from "@tabler/icons-react"
import { cn } from "cn"

export interface PropItem {
  name: string
  required?: boolean
  type: string
  typeDetail?: string
  defaultValue?: string
  description: React.ReactNode
}

export interface PropsTableProps {
  items: PropItem[]
  className?: string
}

export function PropsTable({ items, className }: PropsTableProps) {
  const shouldReduceMotion = useReducedMotion()
  const [openItems, setOpenItems] = React.useState<Record<string, boolean>>(
    () => (items.length > 0 ? { [items[0].name]: true } : {})
  )

  const toggle = (name: string) => {
    setOpenItems((prev) => ({ ...prev, [name]: !prev[name] }))
  }

  return (
    <div
      className={cn(
        "not-typeset overflow-hidden rounded-2xl border border-border bg-muted/30 p-1.5",
        className
      )}
    >
      <div className="grid grid-cols-[minmax(140px,1fr)_minmax(140px,1.5fr)_24px] items-center gap-4 px-3.5 py-2 font-medium text-muted-foreground">
        <span>Prop</span>
        <span>Type</span>
        <span className="sr-only">Toggle</span>
      </div>

      <div className="flex flex-col gap-1.5">
        {items.map((item) => {
          const isOpen = !!openItems[item.name]
          return (
            <div
              key={item.name}
              className={cn(
                "overflow-hidden rounded-xl border transition-colors",
                isOpen
                  ? "border-border bg-background shadow-2xs"
                  : "border-transparent bg-background/70 hover:border-border/60 hover:bg-background"
              )}
            >
              <button
                type="button"
                onClick={() => toggle(item.name)}
                aria-expanded={isOpen}
                className="grid w-full cursor-pointer grid-cols-[minmax(140px,1fr)_minmax(140px,1.5fr)_24px] items-center gap-4 px-3.5 py-3 text-left"
              >
                <code className="font-mono font-medium text-[#6f42c1] dark:text-[#b392f0]">
                  {item.name}
                  {!item.required && "?"}
                </code>
                <code className="truncate font-mono text-[#005cc5] dark:text-[#79b8ff]">
                  {item.type}
                </code>
                <motion.span
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { rotate: isOpen ? 180 : 0 }
                  }
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-center text-muted-foreground"
                >
                  <IconChevronDown className="size-4 shrink-0" />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={
                      shouldReduceMotion ? false : { height: 0, opacity: 0 }
                    }
                    animate={{ height: "auto", opacity: 1 }}
                    exit={
                      shouldReduceMotion ? undefined : { height: 0, opacity: 0 }
                    }
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-col gap-3 border-t border-border/60 bg-muted/20 px-3.5 py-3">
                      <div className="text-muted-foreground">
                        {item.description}
                      </div>
                      <div className="grid grid-cols-[90px_1fr] items-center gap-y-2">
                        <span className="text-muted-foreground">Type</span>
                        <code className="font-mono text-[#005cc5] dark:text-[#79b8ff]">
                          {item.typeDetail ?? item.type}
                        </code>
                        {item.defaultValue !== undefined && (
                          <>
                            <span className="text-muted-foreground">
                              Default
                            </span>
                            <code className="font-mono text-[#032f62] dark:text-[#9ecbff]">
                              {item.defaultValue}
                            </code>
                          </>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </div>
  )
}
