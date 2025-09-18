import React from 'react';

export default function Button({ 
  children, 
  variant = 'default', 
  size = 'default',
  className = '',
  disabled = false,
  onClick,
  ...props 
}) {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-dark-bg disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    default: 'bg-accent hover:bg-accent/90 text-white',
    outline: 'border border-dark-muted/20 hover:bg-dark-muted/10 text-dark-primary',
    ghost: 'hover:bg-dark-muted/10 text-dark-muted hover:text-dark-primary',
    destructive: 'bg-danger hover:bg-danger/90 text-white'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    default: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base'
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}