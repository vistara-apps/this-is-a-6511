import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import AppShell from './components/layout/AppShell'
import Dashboard from './pages/Dashboard'
import CreatePost from './pages/CreatePost'
import Analytics from './pages/Analytics'
import Schedule from './pages/Schedule'
import Settings from './pages/Settings'

function App() {
  return (
    <AppProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </AppShell>
    </AppProvider>
  )
}

export default App