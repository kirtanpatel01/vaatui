import {
  IconCheck,
  IconChecks,
  IconClock,
  IconAlertCircle,
} from "@tabler/icons-react"
import { cn } from "cn"

export interface DeliveryStatusIconProps {
  status?: "sending" | "sent" | "delivered" | "read" | "failed" | string
  className?: string
}

export function DeliveryStatusIcon({
  status,
  className,
}: DeliveryStatusIconProps) {
  if (!status) return null

  switch (status) {
    case "sending":
      return (
        <IconClock
          className={cn("size-3 stroke-[2] text-muted-foreground", className)}
        />
      )
    case "sent":
      return (
        <IconCheck
          className={cn("size-3 stroke-[2] text-muted-foreground", className)}
        />
      )
    case "delivered":
      return (
        <IconChecks
          className={cn("size-3 stroke-[2] text-muted-foreground", className)}
        />
      )
    case "read":
      return (
        <IconChecks
          className={cn("size-3 stroke-[2.2] text-read", className)}
        />
      )
    case "failed":
      return (
        <IconAlertCircle
          className={cn("size-3 stroke-[2] text-destructive", className)}
        />
      )
    default:
      return null
  }
}

export default DeliveryStatusIcon
