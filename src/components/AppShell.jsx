import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PenTool, 
  BarChart3, 
  Calendar, 
  Settings,
  User,
  LogOut
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { id: 'create', label: 'Create Post', icon: PenTool, path: '/create' },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, path: '/analytics' },
  { id: 'scheduler', label: 'Scheduler', icon: Calendar, path: '/scheduler' },
];

export default function AppShell({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { state, logout } = useApp();

  return (
    <div className="flex h-screen bg-dark-bg">
      {/* Sidebar */}
      <div className="w-64 bg-dark-surface border-r border-dark-muted/20 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-dark-muted/20">
          <h1 className="text-xl font-bold text-dark-primary">SociAI</h1>
          <p className="text-sm text-dark-muted">AI Social Media Manager</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                  isActive
                    ? 'bg-accent text-white'
                    : 'text-dark-muted hover:text-dark-primary hover:bg-dark-muted/10'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Info */}
        <div className="p-4 border-t border-dark-muted/20">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
              <User size={16} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-dark-primary truncate">
                {state.user?.email}
              </p>
              <p className="text-xs text-dark-muted capitalize">
                {state.user?.subscriptionTier} Plan
              </p>
            </div>
          </div>
          
          <button
            onClick={logout}
            className="w-full flex items-center space-x-2 px-3 py-2 text-dark-muted hover:text-danger transition-colors"
          >
            <LogOut size={16} />
            <span className="text-sm">Sign Out</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}