import React from 'react';

export default function Card({ children, className = '', variant = 'default' }) {
  const baseClasses = 'rounded-xl shadow-dark-card transition-all duration-250';
  
  const variants = {
    default: 'bg-dark-surface border border-dark-muted/20',
    elevated: 'bg-dark-surface border border-dark-muted/20 hover:shadow-lg transform hover:-translate-y-1'
  };

  return (
    <div className={`${baseClasses} ${variants[variant]} ${className}`}>
      {children}
    </div>
  );
}