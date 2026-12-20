import * as React from "react"
import { cn } from "cn"

export interface LogoProps extends React.SVGProps<SVGSVGElement> {
  size?: number
}

export function Logo({ className, size = 26, ...props }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0 select-none", className)}
      {...props}
    >
      <rect width="32" height="32" rx="8" fill="currentColor" />
      {/* Simplified, balanced geometric V + u + t monogram */}
      {/* Continuous left V arm curving smoothly into the U basin and rising as the t stem */}
      <path
        d="M7.5 9.5L12.5 19.5C13.7 21.8 15.8 23 18 23C20.6 23 22.5 21.2 22.5 18.6V9.5"
        stroke="var(--background, #ffffff)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Clean inner V diagonal */}
      <path
        d="M12.8 19.5L17.6 9.5"
        stroke="var(--background, #ffffff)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Minimal t crossbar */}
      <path
        d="M19.8 13.4H25.2"
        stroke="var(--background, #ffffff)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default Logo
