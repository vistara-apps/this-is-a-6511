import React from 'react'
import { clsx } from 'clsx'

const Button = ({ 
  children, 
  variant = 'default', 
  size = 'md', 
  className, 
  disabled,
  ...props 
}) => {
  const baseStyles = 'inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-accent/50 disabled:opacity-50 disabled:cursor-not-allowed'
  
  const variants = {
    default: 'bg-accent text-white hover:bg-accent/90',
    outline: 'border border-surface-light bg-transparent hover:bg-surface-light',
    ghost: 'hover:bg-surface-light',
    destructive: 'bg-danger text-white hover:bg-danger/90'
  }
  
  const sizes = {
    sm: 'h-8 px-3 text-sm',
    md: 'h-10 px-4',
    lg: 'h-12 px-6 text-lg'
  }

  return (
    <button
      className={clsx(baseStyles, variants[variant], sizes[size], className)}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button