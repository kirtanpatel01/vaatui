import { LinksTabContent } from "@/components/chat/details/tabs/links-tab-content"

export default function LinksTabContentExample() {
  return (
    <div className="h-72 w-full max-w-sm overflow-y-auto rounded-xl border border-border/60 bg-background p-3">
      <LinksTabContent
        links={[
          {
            id: "link_1",
            url: "https://react.dev/blog/2024/12/05/react-19",
            title: "React v19 – React Blog",
            domain: "react.dev",
            senderName: "Shreya Solanki",
            timestamp: "11:30 am",
          },
        ]}
      />
    </div>
  )
}
