import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'text'

interface ButtonProps {
  children: ReactNode
  variant?: ButtonVariant
  to?: string
  href?: string
  onClick?: () => void
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-text-primary text-background hover:bg-text-primary/90',
  secondary:
    'border-2 border-text-primary text-text-primary hover:bg-text-primary hover:text-background',
  text: 'text-accent hover:text-accent/80 underline-offset-4 hover:underline',
}

export default function Button({
  children,
  variant = 'primary',
  to,
  href,
  onClick,
}: ButtonProps) {
  const className = `inline-block px-8 py-3 rounded-lg font-medium text-sm transition-all duration-200 ${variantClasses[variant]}`

  if (to) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={className}>
      {children}
    </button>
  )
}
