import React from 'react'
import { clsx } from 'clsx'

const Card = ({ children, variant = 'default', className, ...props }) => {
  const variants = {
    default: 'bg-surface border border-surface-light',
    elevated: 'bg-surface border border-surface-light shadow-card'
  }

  return (
    <div 
      className={clsx('rounded-lg p-6', variants[variant], className)} 
      {...props}
    >
      {children}
    </div>
  )
}

export default Card