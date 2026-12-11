import type { InputHTMLAttributes } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string
}

function Input({
  label,
  error,
  id,
  className = '',
  ...props
}: InputProps) {
  const inputId = id || label.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className="w-full">
      <label
        htmlFor={inputId}
        className="mb-2 block text-sm font-medium text-ink"
      >
        {label}
      </label>

      <input
        id={inputId}
        className={`
          w-full rounded-xl border bg-white px-4 py-3
          text-sm text-ink placeholder:text-muted
          outline-none transition-all
          focus:border-brand-500 focus:ring-2 focus:ring-brand-100
          disabled:cursor-not-allowed disabled:bg-gray-50
          ${error ? 'border-red-400' : 'border-gray-200'}
          ${className}
        `}
        {...props}
      />

      {error && (
        <p className="mt-1.5 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

export default Input