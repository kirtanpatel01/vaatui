import { DeliveryStatusIcon } from "@/components/chat/main/message-feed/delivery-status-icon"

export default function DeliveryStatusIconExample() {
  return (
    <div className="flex items-center gap-6 rounded-xl border border-border/60 bg-muted/30 p-4">
      <div className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground">
        <DeliveryStatusIcon status="sending" />
        <span>Sending</span>
      </div>
      <div className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground">
        <DeliveryStatusIcon status="sent" />
        <span>Sent</span>
      </div>
      <div className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground">
        <DeliveryStatusIcon status="delivered" />
        <span>Delivered</span>
      </div>
      <div className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground">
        <DeliveryStatusIcon status="read" />
        <span className="font-medium text-read">Read</span>
      </div>
      <div className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground">
        <DeliveryStatusIcon status="failed" />
        <span className="text-destructive">Failed</span>
      </div>
    </div>
  )
}
