'use client'

import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          // Base styles
          'inline-flex items-center justify-center rounded-md font-medium transition-all',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2',
          'disabled:opacity-50 disabled:pointer-events-none',
          // Variants
          {
            'bg-[#8B7355] text-white hover:bg-[#6d5a42] active:scale-[0.98]': variant === 'primary',
            'bg-white border border-[#E5E1DA] text-[#3E3E3E] hover:bg-[#FAF9F6] active:scale-[0.98]': variant === 'secondary',
            'hover:bg-[#FAF9F6] text-[#3E3E3E] active:scale-[0.98]': variant === 'ghost',
          },
          // Sizes
          {
            'h-9 px-4 text-sm': size === 'sm',
            'h-11 px-6 text-base': size === 'md',
            'h-14 px-8 text-lg': size === 'lg',
          },
          className
        )}
        {...props}
      />
    )
  }
)

Button.displayName = 'Button'

export default Button
