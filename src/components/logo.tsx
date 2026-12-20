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
      {/* Clean geometric rounded chat bubble with subtle bottom-left tail */}
      <path
        d="M8 5C5.23858 5 3 7.23858 3 10V20C3 22.7614 5.23858 25 8 25H9.5L6.5 28.5C6.1 29 6.45 29.75 7.1 29.75H7.25C7.6 29.75 7.92 29.6 8.15 29.35L12.5 25H24C26.7614 25 29 22.7614 29 20V10C29 7.23858 26.7614 5 24 5H8Z"
        fill="currentColor"
      />
      {/* Crisp geometric V mark in background contrast */}
      <path
        d="M11 11.5L16 19.5L21 11.5"
        stroke="var(--background, #ffffff)"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default Logo
