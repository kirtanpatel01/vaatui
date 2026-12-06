import { createFileRoute } from "@tanstack/react-router"
import { Container } from "@/components/ui/container"

export const Route = createFileRoute("/")({ component: HomePage })

function HomePage() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center text-center select-none">
      <Container className="typeset typeset-docs relative z-10 flex flex-col items-center">
        <h1>Modern Chat UI Components</h1>

        <p>
          A comprehensive collection of beautifully crafted, modular chat UI
          components built on shadcn/ui and Tailwind CSS. Take the whole
          interface or pick only what you need.
        </p>
      </Container>

      <div className="pointer-events-none fixed bottom-0 z-0 w-full whitespace-nowrap pt-8 bg-zinc-0 font-['Satoshi',sans-serif] text-[clamp(6rem,22vw,28rem)] font-extrabold leading-[0.75] text-zinc-50 dark:text-zinc-900/40 tracking-wider text-shadow-md text-shadow-zinc-300/50 dark:text-shadow-zinc-950">
        vaat-ui
      </div>
    </main>
  )
}
