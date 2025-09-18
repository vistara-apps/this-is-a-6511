import React from 'react'
import { useApp } from '../../context/AppContext'
import { Bell, User } from 'lucide-react'
import Button from '../ui/Button'

const Header = () => {
  const { state } = useApp()

  return (
    <header className="bg-surface border-b border-surface-light px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Welcome back!</h1>
          <p className="text-muted">Let's create some amazing content today.</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm">
            <Bell className="h-5 w-5" />
          </Button>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-medium">{state.user.email}</span>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header