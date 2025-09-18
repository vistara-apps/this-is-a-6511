import React from 'react';

export default function Input({ 
  className = '',
  variant = 'default',
  ...props 
}) {
  const baseClasses = 'w-full px-3 py-2 border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-accent';
  
  const variants = {
    default: 'bg-dark-surface border-dark-muted/20 text-dark-primary placeholder-dark-muted',
    withIcon: 'pl-10 bg-dark-surface border-dark-muted/20 text-dark-primary placeholder-dark-muted'
  };

  return (
    <input
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}