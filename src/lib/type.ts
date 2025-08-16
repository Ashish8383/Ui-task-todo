import { MouseEventHandler, ReactNode } from "react"

export interface LoginData {
  email: string
  password: string
}


export type ButtonVariant = "primary" | "secondary"

export interface ReusableButtonProps {
  children: ReactNode
  onClick?: MouseEventHandler<HTMLButtonElement>
  disabled?: boolean
  loading?: boolean
  type?: "button" | "submit" | "reset"
  variant?: ButtonVariant
  className?: string
}

export interface LogoutPopupProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  isLoading: boolean
}