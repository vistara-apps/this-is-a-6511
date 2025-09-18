import React from 'react'
import { NavLink } from 'react-router-dom'
import { 
  Home, 
  PlusCircle, 
  BarChart3, 
  Calendar, 
  Settings,
  Sparkles
} from 'lucide-react'

const Sidebar = () => {
  const navItems = [
    { to: '/', icon: Home, label: 'Dashboard' },
    { to: '/create', icon: PlusCircle, label: 'Create Post' },
    { to: '/analytics', icon: BarChart3, label: 'Analytics' },
    { to: '/schedule', icon: Calendar, label: 'Schedule' },
    { to: '/settings', icon: Settings, label: 'Settings' }
  ]

  return (
    <div className="w-64 bg-surface border-r border-surface-light flex flex-col">
      <div className="p-6 border-b border-surface-light">
        <div className="flex items-center space-x-2">
          <Sparkles className="h-8 w-8 text-accent" />
          <span className="text-xl font-bold">SociAI</span>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                isActive 
                  ? 'bg-accent text-white' 
                  : 'text-muted hover:bg-surface-light hover:text-primary'
              }`
            }
          >
            <Icon className="h-5 w-5" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      
      <div className="p-4 border-t border-surface-light">
        <div className="bg-surface-light rounded-lg p-3">
          <p className="text-sm font-medium">Pro Plan</p>
          <p className="text-xs text-muted">Unlimited AI generations</p>
        </div>
      </div>
    </div>
  )
}

export default Sidebar