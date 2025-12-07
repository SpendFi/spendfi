import * as React from "react"
import {cn} from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "download"
  size?: "default" | "sm" | "lg" | "icon"
  asChild?: boolean
}

// Memoized variant styles to prevent recreation on every render
const BUTTON_VARIANTS = {
  default:
    "bg-hero-button-bg text-white px-14 py-3 text-lg font-medium rounded-none hover:bg-opacity-90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
  destructive:
    "bg-red-500 text-white hover:bg-red-500/90 transition-colors disabled:opacity-50",
  outline:
    "border border-gray-200 bg-white hover:bg-gray-50 hover:text-gray-900 dark:border-gray-800 dark:bg-black dark:hover:bg-gray-800 dark:hover:text-gray-50 transition-colors disabled:opacity-50",
  secondary:
    "bg-gray-100 text-gray-900 hover:bg-gray-100/80 dark:bg-gray-800 dark:text-gray-50 dark:hover:bg-gray-800/80 transition-colors disabled:opacity-50",
  ghost:
    "hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-gray-800 dark:hover:text-gray-50 transition-colors disabled:opacity-50 py-2 xl:py-3 px-5",
  download:
    "rounded-full bg-light-blue hover:opacity-80 text-base transition-colors disabled:opacity-50 py-1.5 xl:py-2 md:px-3 xl:px-5",
} as const

const BUTTON_SIZES = {
  default: "text-base font-semibold cursor-pointer",
  sm: "h-10 px-3",
  lg: "h-11 rounded-md px-8",
  icon: "h-10 w-10",
} as const

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "default",
      size = "default",
      asChild = false,
      type = "button",
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? "span" : "button"

    return (
      <Comp
        type={asChild ? undefined : type}
        className={cn(BUTTON_VARIANTS[variant], BUTTON_SIZES[size], className)}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export {Button}
