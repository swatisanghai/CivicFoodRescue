
import type { ButtonHTMLAttributes } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  block?: boolean
}

function Button({
  children,
  variant = 'primary',
  size = 'md',
  block = false,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none'

  const sizes: Record<ButtonSize, string> = {
    sm: 'px-3 py-2 text-xs',
    md: 'px-5 py-2.5',
    lg: 'px-6 py-3',
  }

  const variants: Record<ButtonVariant, string> = {
    primary:
      'bg-brand-600 text-white hover:bg-brand-700 shadow-sm hover:shadow-md',

    secondary:
      'bg-brand-50 text-brand-800 hover:bg-brand-100',

    outline:
      'border border-brand-200 bg-white text-brand-700 hover:bg-brand-50',

    danger:
      'bg-red-600 text-white hover:bg-red-700 shadow-sm',

    ghost:
      'bg-transparent text-muted hover:bg-brand-50 hover:text-brand-800',
  }

  return (
    <button
      className={`
        ${baseStyles}
        ${sizes[size]}
        ${variants[variant]}
        ${block ? 'w-full' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
