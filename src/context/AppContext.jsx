import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    userId: 'user-1',
    email: 'demo@sociai.com',
    subscriptionTier: 'Pro',
    linkedSocialAccounts: ['twitter', 'linkedin', 'instagram']
  },
  posts: [],
  aiSessions: [],
  analytics: [],
  isLoading: false,
  error: null
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false }
    case 'ADD_POST':
      return { 
        ...state, 
        posts: [...state.posts, { ...action.payload, postId: Date.now().toString() }] 
      }
    case 'UPDATE_POST':
      return {
        ...state,
        posts: state.posts.map(post => 
          post.postId === action.payload.postId ? { ...post, ...action.payload } : post
        )
      }
    case 'ADD_AI_SESSION':
      return {
        ...state,
        aiSessions: [...state.aiSessions, { ...action.payload, sessionId: Date.now().toString() }]
      }
    case 'SET_ANALYTICS':
      return { ...state, analytics: action.payload }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Load demo data
  useEffect(() => {
    const demoAnalytics = [
      { reportId: '1', platform: 'twitter', metrics: { likes: 245, shares: 89, comments: 23, reach: 1200 }, insights: 'High engagement on morning posts' },
      { reportId: '2', platform: 'linkedin', metrics: { likes: 156, shares: 45, comments: 67, reach: 890 }, insights: 'Professional content performs well' },
      { reportId: '3', platform: 'instagram', metrics: { likes: 423, shares: 78, comments: 34, reach: 1580 }, insights: 'Visual content drives engagement' }
    ]
    dispatch({ type: 'SET_ANALYTICS', payload: demoAnalytics })
  }, [])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}