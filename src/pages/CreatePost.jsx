import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { AIService } from '../services/aiService'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Textarea from '../components/ui/Textarea'
import Modal from '../components/ui/Modal'
import { 
  Sparkles, 
  Twitter, 
  Linkedin, 
  Instagram,
  Calendar,
  Send,
  Lightbulb
} from 'lucide-react'

const CreatePost = () => {
  const { dispatch } = useApp()
  const [prompt, setPrompt] = useState('')
  const [selectedPlatforms, setSelectedPlatforms] = useState(['twitter'])
  const [generatedContent, setGeneratedContent] = useState({})
  const [isGenerating, setIsGenerating] = useState(false)
  const [showIdeasModal, setShowIdeasModal] = useState(false)
  const [ideas, setIdeas] = useState('')
  const [isGeneratingIdeas, setIsGeneratingIdeas] = useState(false)

  const platforms = [
    { id: 'twitter', name: 'Twitter', icon: Twitter, color: 'bg-blue-500' },
    { id: 'linkedin', name: 'LinkedIn', icon: Linkedin, color: 'bg-blue-600' },
    { id: 'instagram', name: 'Instagram', icon: Instagram, color: 'bg-pink-500' }
  ]

  const handlePlatformToggle = (platformId) => {
    setSelectedPlatforms(prev => 
      prev.includes(platformId) 
        ? prev.filter(id => id !== platformId)
        : [...prev, platformId]
    )
  }

  const handleGenerateContent = async () => {
    if (!prompt.trim() || selectedPlatforms.length === 0) return

    setIsGenerating(true)
    try {
      const content = await AIService.generateContent(prompt, selectedPlatforms)
      setGeneratedContent(content)
      
      // Save AI session
      dispatch({
        type: 'ADD_AI_SESSION',
        payload: {
          userId: 'user-1',
          prompt,
          generatedContent: content,
          timestamp: new Date().toISOString()
        }
      })
    } catch (error) {
      console.error('Generation failed:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleGenerateIdeas = async () => {
    if (!prompt.trim()) return

    setIsGeneratingIdeas(true)
    try {
      const generatedIdeas = await AIService.generateIdeas(prompt)
      setIdeas(generatedIdeas)
      setShowIdeasModal(true)
    } catch (error) {
      console.error('Idea generation failed:', error)
    } finally {
      setIsGeneratingIdeas(false)
    }
  }

  const handleSchedulePost = (platform, content) => {
    dispatch({
      type: 'ADD_POST',
      payload: {
        userId: 'user-1',
        content,
        platform,
        scheduledTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        status: 'scheduled'
      }
    })
    alert(`Post scheduled for ${platform}!`)
  }

  const handlePublishNow = (platform, content) => {
    dispatch({
      type: 'ADD_POST',
      payload: {
        userId: 'user-1',
        content,
        platform,
        publishedTime: new Date().toISOString(),
        status: 'published'
      }
    })
    alert(`Post published to ${platform}!`)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Create Post</h1>
        <p className="text-muted">Generate AI-powered content for your social platforms</p>
      </div>

      <Card variant="elevated">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">What would you like to post about?</label>
            <div className="space-y-2">
              <Textarea
                placeholder="e.g., Promote our new product launch, share productivity tips, celebrate team achievement..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={3}
              />
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleGenerateIdeas}
                  disabled={!prompt.trim() || isGeneratingIdeas}
                >
                  <Lightbulb className="h-4 w-4 mr-2" />
                  {isGeneratingIdeas ? 'Generating Ideas...' : 'Get Ideas'}
                </Button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-3">Select Platforms</label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {platforms.map((platform) => (
                <button
                  key={platform.id}
                  onClick={() => handlePlatformToggle(platform.id)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedPlatforms.includes(platform.id)
                      ? 'border-accent bg-accent/10'
                      : 'border-surface-light hover:border-accent/50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 ${platform.color} rounded-lg flex items-center justify-center`}>
                      <platform.icon className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-medium">{platform.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <Button
            onClick={handleGenerateContent}
            disabled={!prompt.trim() || selectedPlatforms.length === 0 || isGenerating}
            className="w-full"
          >
            <Sparkles className="h-4 w-4 mr-2" />
            {isGenerating ? 'Generating Content...' : 'Generate Content'}
          </Button>
        </div>
      </Card>

      {Object.keys(generatedContent).length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Generated Content</h2>
          {selectedPlatforms.map((platformId) => {
            const platform = platforms.find(p => p.id === platformId)
            const content = generatedContent[platformId]
            
            return (
              <Card key={platformId} variant="elevated">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 ${platform.color} rounded-lg flex items-center justify-center`}>
                      <platform.icon className="h-4 w-4 text-white" />
                    </div>
                    <h3 className="font-semibold">{platform.name}</h3>
                  </div>
                  
                  <Textarea
                    value={content}
                    onChange={(e) => setGeneratedContent(prev => ({
                      ...prev,
                      [platformId]: e.target.value
                    }))}
                    rows={4}
                  />
                  
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      onClick={() => handlePublishNow(platform.name, content)}
                    >
                      <Send className="h-4 w-4 mr-2" />
                      Publish Now
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleSchedulePost(platform.name, content)}
                    >
                      <Calendar className="h-4 w-4 mr-2" />
                      Schedule
                    </Button>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      )}

      <Modal
        isOpen={showIdeasModal}
        onClose={() => setShowIdeasModal(false)}
        title="Content Ideas"
        size="lg"
      >
        <div className="space-y-4">
          <div className="bg-surface-light rounded-lg p-4">
            <pre className="whitespace-pre-wrap text-sm">{ideas}</pre>
          </div>
          <Button
            onClick={() => setShowIdeasModal(false)}
            className="w-full"
          >
            Use These Ideas
          </Button>
        </div>
      </Modal>
    </div>
  )
}

export default CreatePost