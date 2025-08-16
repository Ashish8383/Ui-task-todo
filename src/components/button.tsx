"use client"

import { ReactNode, MouseEventHandler } from "react"
import { ButtonVariant, ReusableButtonProps } from "../lib/type"


export default function ReusableButton({
  children,
  onClick,
  disabled = false,
  loading = false,
  type = "button",
  variant = "primary",
  className = "",
}: ReusableButtonProps) {
  const baseClasses =
    "px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 min-h-[48px] focus:outline-none focus:ring-2 focus:ring-offset-2"

  const variantClasses: Record<ButtonVariant, string> = {
    primary:
      "bg-pink-600 hover:bg-pink-700 text-white focus:ring-pink-500 disabled:bg-gray-400",
    secondary:
      "bg-gray-200 hover:bg-gray-300 text-gray-800 focus:ring-gray-500 disabled:bg-gray-100",
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${variantClasses[variant]} ${
        disabled || loading
          ? "cursor-not-allowed opacity-60"
          : "cursor-pointer"
      } ${className}`}
    >
      {loading && (
        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
      )}
      {children}
    </button>
  )
}
