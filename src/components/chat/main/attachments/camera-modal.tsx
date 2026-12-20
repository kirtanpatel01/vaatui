import * as React from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  IconCamera,
  IconRefresh,
  IconCheck,
  IconAlertCircle,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { cn } from "cn"

export const CameraModalTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof Button>
>(({ className, ...props }, ref) => (
  <Button
    ref={ref}
    type="button"
    variant="secondary"
    size="icon"
    className={cn("shrink-0", className)}
    aria-label="Open camera"
    {...props}
  >
    <IconCamera className="size-4" />
  </Button>
))
CameraModalTrigger.displayName = "CameraModalTrigger"

export const CameraModalMenuItem = React.forwardRef<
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
    <IconCamera className="size-4 text-muted-foreground" />
    <span>{children ?? "Camera"}</span>
  </button>
))
CameraModalMenuItem.displayName = "CameraModalMenuItem"

export interface CameraModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onCapture: (imageDataUrl: string) => void
}

export function CameraModal({
  open,
  onOpenChange,
  onCapture,
}: CameraModalProps) {
  const videoRef = React.useRef<HTMLVideoElement>(null)
  const [stream, setStream] = React.useState<MediaStream | null>(null)
  const [capturedImage, setCapturedImage] = React.useState<string | null>(null)
  const [cameraError, setCameraError] = React.useState<string | null>(null)

  // Start webcam when opened, stop when closed
  React.useEffect(() => {
    let localStream: MediaStream | null = null

    if (open) {
      setCapturedImage(null)
      setCameraError(null)

      if (navigator.mediaDevices?.getUserMedia) {
        navigator.mediaDevices
          .getUserMedia({
            video: {
              facingMode: "user",
              width: { ideal: 1280 },
              height: { ideal: 720 },
            },
            audio: false,
          })
          .then((mediaStream) => {
            localStream = mediaStream
            setStream(mediaStream)
            if (videoRef.current) {
              videoRef.current.srcObject = mediaStream
            }
          })
          .catch((err) => {
            console.warn("Camera access denied or unavailable", err)
            setCameraError(
              "Camera unavailable or permission denied. Please allow camera access."
            )
          })
      } else {
        setCameraError("Camera API is not supported in this browser.")
      }
    }

    return () => {
      if (localStream) {
        localStream.getTracks().forEach((t) => t.stop())
      }
      setStream(null)
    }
  }, [open])

  // Attach stream to video once stream or capturedImage state stabilizes
  React.useEffect(() => {
    if (stream && videoRef.current && !capturedImage) {
      videoRef.current.srcObject = stream
    }
  }, [stream, capturedImage])

  const stopStream = React.useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop())
      setStream(null)
    }
  }, [stream])

  const handleTakePhoto = () => {
    if (!videoRef.current) return
    const video = videoRef.current
    const canvas = document.createElement("canvas")
    canvas.width = video.videoWidth || 640
    canvas.height = video.videoHeight || 480
    const ctx = canvas.getContext("2d")
    if (ctx) {
      ctx.translate(canvas.width, 0)
      ctx.scale(-1, 1)
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
      const dataUrl = canvas.toDataURL("image/jpeg", 0.9)
      setCapturedImage(dataUrl)
    }
  }

  const handleRetake = () => {
    setCapturedImage(null)
  }

  const handleSend = () => {
    if (capturedImage) {
      onCapture(capturedImage)
      stopStream()
      onOpenChange(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0 overflow-hidden p-0 sm:max-w-md">
        {/* Header */}
        <DialogHeader className="border-b p-4">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <IconCamera className="size-4" />
            </div>
            <DialogTitle className="text-sm font-semibold text-foreground">
              Take a photo
            </DialogTitle>
          </div>
        </DialogHeader>

        {/* Viewfinder Area */}
        <div className="relative flex aspect-4/3 items-center justify-center overflow-hidden bg-muted">
          {cameraError ? (
            <div className="flex max-w-xs flex-col items-center gap-2 p-6 text-center text-sm text-muted-foreground">
              <IconAlertCircle className="size-8 text-destructive" />
              <p>{cameraError}</p>
            </div>
          ) : capturedImage ? (
            <img
              src={capturedImage}
              alt="Snapshot"
              className="h-full w-full object-cover"
            />
          ) : (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="h-full w-full -scale-x-100 object-cover"
            />
          )}
        </div>

        {/* Action Controls Footer */}
        <div className="flex items-center justify-between border-t bg-muted/30 p-4">
          {capturedImage ? (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={handleRetake}
                className="cursor-pointer gap-1.5"
              >
                <IconRefresh className="size-4" />
                <span>Retake</span>
              </Button>

              <Button
                size="sm"
                onClick={handleSend}
                className="cursor-pointer gap-1.5"
              >
                <IconCheck className="size-4" />
                <span>Use Photo</span>
              </Button>
            </>
          ) : (
            <div className="flex w-full items-center justify-center">
              <button
                type="button"
                disabled={Boolean(cameraError)}
                onClick={handleTakePhoto}
                className="flex size-14 cursor-pointer items-center justify-center rounded-full border-4 border-foreground/80 bg-destructive shadow-lg transition-all hover:bg-destructive/90 disabled:opacity-50"
                aria-label="Take picture"
              >
                <div className="bg-destructive-foreground/40 size-5 rounded-full" />
              </button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default CameraModal
