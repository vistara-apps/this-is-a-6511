import React from 'react'
import { clsx } from 'clsx'

const Textarea = ({ className, ...props }) => {
  return (
    <textarea
      className={clsx(
        'flex min-h-[80px] w-full rounded-lg border border-surface-light bg-surface px-3 py-2 text-sm placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/50 disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  )
}

export default Textarea