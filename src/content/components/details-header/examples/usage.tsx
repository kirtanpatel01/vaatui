import { DetailsHeader } from "@/components/chat/details/details-header"

export default function DetailsHeaderExample() {
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-xl border border-border/60 bg-background">
      <DetailsHeader type="direct" onClose={() => {}} />
    </div>
  )
}
