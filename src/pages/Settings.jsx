import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import { 
  User, 
  Bell, 
  Key, 
  CreditCard,
  Twitter,
  Linkedin,
  Instagram,
  Settings as SettingsIcon,
  Check,
  AlertCircle
} from 'lucide-react'

const Settings = () => {
  const { state } = useApp()
  const [activeTab, setActiveTab] = useState('profile')

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'platforms', label: 'Platforms', icon: SettingsIcon },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'billing', label: 'Billing', icon: CreditCard }
  ]

  const platformsData = [
    { 
      id: 'twitter', 
      name: 'Twitter', 
      icon: Twitter, 
      color: 'bg-blue-500',
      connected: true,
      username: '@demo_user'
    },
    { 
      id: 'linkedin', 
      name: 'LinkedIn', 
      icon: Linkedin, 
      color: 'bg-blue-600',
      connected: true,
      username: 'Demo User'
    },
    { 
      id: 'instagram', 
      name: 'Instagram', 
      icon: Instagram, 
      color: 'bg-pink-500',
      connected: false,
      username: null
    }
  ]

  const ProfileSettings = () => (
    <div className="space-y-6">
      <Card variant="elevated">
        <h3 className="text-lg font-semibold mb-4">Profile Information</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <Input value={state.user.email} disabled />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <Input placeholder="Enter your full name" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Company</label>
            <Input placeholder="Enter your company name" />
          </div>
          <Button>Save Changes</Button>
        </div>
      </Card>

      <Card variant="elevated">
        <h3 className="text-lg font-semibold mb-4">Change Password</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Current Password</label>
            <Input type="password" placeholder="Enter current password" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">New Password</label>
            <Input type="password" placeholder="Enter new password" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Confirm New Password</label>
            <Input type="password" placeholder="Confirm new password" />
          </div>
          <Button>Update Password</Button>
        </div>
      </Card>
    </div>
  )

  const PlatformSettings = () => (
    <div className="space-y-6">
      <Card variant="elevated">
        <h3 className="text-lg font-semibold mb-4">Connected Platforms</h3>
        <div className="space-y-4">
          {platformsData.map((platform) => (
            <div key={platform.id} className="flex items-center justify-between p-4 bg-surface-light rounded-lg">
              <div className="flex items-center space-x-4">
                <div className={`w-10 h-10 ${platform.color} rounded-lg flex items-center justify-center`}>
                  <platform.icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h4 className="font-medium">{platform.name}</h4>
                  <p className="text-sm text-muted">
                    {platform.connected ? platform.username : 'Not connected'}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {platform.connected ? (
                  <>
                    <Check className="h-4 w-4 text-success" />
                    <Button variant="outline" size="sm">Disconnect</Button>
                  </>
                ) : (
                  <Button size="sm">Connect</Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card variant="elevated">
        <h3 className="text-lg font-semibold mb-4">API Configuration</h3>
        <div className="space-y-4">
          <div className="p-4 bg-surface-light rounded-lg border-l-4 border-warning">
            <div className="flex items-start space-x-2">
              <AlertCircle className="h-5 w-5 text-warning mt-0.5" />
              <div>
                <p className="text-sm font-medium">OpenAI API Key Required</p>
                <p className="text-xs text-muted mt-1">
                  Add your OpenAI API key to enable AI content generation features.
                </p>
              </div>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">OpenAI API Key</label>
            <Input 
              type="password" 
              placeholder="sk-..." 
              value=""
            />
            <p className="text-xs text-muted mt-1">
              Your API key is encrypted and stored securely.
            </p>
          </div>
          <Button>Save API Key</Button>
        </div>
      </Card>
    </div>
  )

  const NotificationSettings = () => (
    <Card variant="elevated">
      <h3 className="text-lg font-semibold mb-4">Notification Preferences</h3>
      <div className="space-y-4">
        {[
          { label: 'Post published successfully', enabled: true },
          { label: 'Scheduled post reminders', enabled: true },
          { label: 'Analytics reports', enabled: false },
          { label: 'Platform connection issues', enabled: true },
          { label: 'Weekly performance summary', enabled: true }
        ].map((notification, index) => (
          <div key={index} className="flex items-center justify-between">
            <span className="text-sm">{notification.label}</span>
            <button
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notification.enabled ? 'bg-accent' : 'bg-surface-light'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  notification.enabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        ))}
      </div>
    </Card>
  )

  const BillingSettings = () => (
    <div className="space-y-6">
      <Card variant="elevated">
        <h3 className="text-lg font-semibold mb-4">Current Plan</h3>
        <div className="flex items-center justify-between p-4 bg-surface-light rounded-lg">
          <div>
            <h4 className="font-medium">Pro Plan</h4>
            <p className="text-sm text-muted">$29/month • Unlimited AI generations</p>
          </div>
          <Button variant="outline">Manage Plan</Button>
        </div>
      </Card>

      <Card variant="elevated">
        <h3 className="text-lg font-semibold mb-4">Usage This Month</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm">AI Generations</span>
            <span className="text-sm font-medium">247 / Unlimited</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Scheduled Posts</span>
            <span className="text-sm font-medium">18 / Unlimited</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Connected Platforms</span>
            <span className="text-sm font-medium">2 / 5</span>
          </div>
        </div>
      </Card>

      <Card variant="elevated">
        <h3 className="text-lg font-semibold mb-4">Billing History</h3>
        <div className="space-y-3">
          {[
            { date: 'Dec 1, 2024', amount: '$29.00', status: 'Paid' },
            { date: 'Nov 1, 2024', amount: '$29.00', status: 'Paid' },
            { date: 'Oct 1, 2024', amount: '$29.00', status: 'Paid' }
          ].map((invoice, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-surface-light rounded">
              <div>
                <p className="text-sm font-medium">{invoice.date}</p>
                <p className="text-xs text-muted">Pro Plan Monthly</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium">{invoice.amount}</p>
                <p className="text-xs text-success">{invoice.status}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return <ProfileSettings />
      case 'platforms':
        return <PlatformSettings />
      case 'notifications':
        return <NotificationSettings />
      case 'billing':
        return <BillingSettings />
      default:
        return <ProfileSettings />
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted">Manage your account settings and preferences</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="lg:w-64">
          <Card variant="elevated">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeTab === tab.id
                      ? 'bg-accent text-white'
                      : 'text-muted hover:bg-surface-light hover:text-primary'
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  <span className="text-sm">{tab.label}</span>
                </button>
              ))}
            </nav>
          </Card>
        </div>

        {/* Content */}
        <div className="flex-1">
          {renderContent()}
        </div>
      </div>
    </div>
  )
}

export default Settings