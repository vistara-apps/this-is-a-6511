import React from 'react';

export default function Textarea({ 
  className = '',
  ...props 
}) {
  const baseClasses = 'w-full px-3 py-2 border border-dark-muted/20 rounded-lg bg-dark-surface text-dark-primary placeholder-dark-muted transition-colors focus:outline-none focus:ring-2 focus:ring-accent resize-none';

  return (
    <textarea
      className={`${baseClasses} ${className}`}
      {...props}
    />
  );
}