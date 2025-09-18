import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const initialState = {
  user: null,
  posts: [],
  aiSessions: [],
  analytics: [],
  isAuthenticated: false,
  isLoading: false,
  error: null,
  currentView: 'dashboard',
  selectedPlatforms: [],
  generatedContent: null,
  isGenerating: false,
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false };
    case 'SET_USER':
      return { ...state, user: action.payload, isAuthenticated: !!action.payload };
    case 'SET_CURRENT_VIEW':
      return { ...state, currentView: action.payload };
    case 'SET_SELECTED_PLATFORMS':
      return { ...state, selectedPlatforms: action.payload };
    case 'SET_GENERATING':
      return { ...state, isGenerating: action.payload };
    case 'SET_GENERATED_CONTENT':
      return { ...state, generatedContent: action.payload, isGenerating: false };
    case 'ADD_POST':
      return { ...state, posts: [...state.posts, action.payload] };
    case 'UPDATE_POST':
      return {
        ...state,
        posts: state.posts.map(post =>
          post.postId === action.payload.postId ? action.payload : post
        )
      };
    case 'ADD_AI_SESSION':
      return { ...state, aiSessions: [...state.aiSessions, action.payload] };
    case 'SET_ANALYTICS':
      return { ...state, analytics: action.payload };
    case 'LOGOUT':
      return { ...initialState };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Auto-login demo user
  useEffect(() => {
    const demoUser = {
      userId: 'demo-user-1',
      email: 'demo@sociai.com',
      subscriptionTier: 'pro',
      linkedSocialAccounts: ['twitter', 'linkedin', 'instagram']
    };
    dispatch({ type: 'SET_USER', payload: demoUser });
  }, []);

  const login = async (email, password) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      const user = {
        userId: 'user-' + Date.now(),
        email,
        subscriptionTier: 'pro',
        linkedSocialAccounts: ['twitter', 'linkedin']
      };
      dispatch({ type: 'SET_USER', payload: user });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    }
  };

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  const generateContent = async (prompt, platforms) => {
    dispatch({ type: 'SET_GENERATING', payload: true });
    dispatch({ type: 'SET_ERROR', payload: null });
    
    try {
      // In a real app, you'd use your OpenAI API key
      // For demo purposes, we'll simulate AI responses
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const platformContent = {};
      platforms.forEach(platform => {
        switch (platform) {
          case 'twitter':
            platformContent[platform] = {
              content: `🚀 ${prompt} - perfect for Twitter's fast-paced environment! #innovation #socialmedia`,
              hashtags: ['#innovation', '#socialmedia', '#twitter'],
              characterCount: 147
            };
            break;
          case 'linkedin':
            platformContent[platform] = {
              content: `Professional insight: ${prompt}\n\nThis represents a significant opportunity for growth and engagement in the professional space. What are your thoughts on this development?\n\n#LinkedIn #Professional #Growth`,
              hashtags: ['#LinkedIn', '#Professional', '#Growth'],
              characterCount: 280
            };
            break;
          case 'instagram':
            platformContent[platform] = {
              content: `✨ ${prompt} ✨\n\nCreating moments that matter 📸\n\n#instagram #creative #content #socialmedia`,
              hashtags: ['#instagram', '#creative', '#content', '#socialmedia'],
              characterCount: 156
            };
            break;
        }
      });

      const aiSession = {
        sessionId: 'session-' + Date.now(),
        userId: state.user.userId,
        prompt,
        generatedContent: platformContent,
        timestamp: new Date().toISOString()
      };

      dispatch({ type: 'ADD_AI_SESSION', payload: aiSession });
      dispatch({ type: 'SET_GENERATED_CONTENT', payload: platformContent });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to generate content. Please try again.' });
    }
  };

  const schedulePost = async (postData) => {
    try {
      const post = {
        postId: 'post-' + Date.now(),
        userId: state.user.userId,
        content: postData.content,
        platform: postData.platform,
        scheduledTime: postData.scheduledTime,
        publishedTime: null,
        status: 'scheduled'
      };

      dispatch({ type: 'ADD_POST', payload: post });
      return post;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to schedule post.' });
    }
  };

  const value = {
    state,
    dispatch,
    login,
    logout,
    generateContent,
    schedulePost,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};