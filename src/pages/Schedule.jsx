import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { format, addDays, startOfWeek } from 'date-fns'
import { 
  Calendar, 
  Clock, 
  Edit, 
  Trash2,
  Twitter,
  Linkedin,
  Instagram
} from 'lucide-react'

const Schedule = () => {
  const { state, dispatch } = useApp()
  const [selectedDate, setSelectedDate] = useState(new Date())

  // Generate week dates
  const weekStart = startOfWeek(selectedDate)
  const weekDates = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))

  const platformIcons = {
    Twitter: { icon: Twitter, color: 'bg-blue-500' },
    LinkedIn: { icon: Linkedin, color: 'bg-blue-600' },
    Instagram: { icon: Instagram, color: 'bg-pink-500' }
  }

  const scheduledPosts = state.posts.filter(post => post.status === 'scheduled')

  const getPostsForDate = (date) => {
    return scheduledPosts.filter(post => {
      if (!post.scheduledTime) return false
      const postDate = new Date(post.scheduledTime)
      return format(postDate, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
    })
  }

  const handleDeletePost = (postId) => {
    if (confirm('Are you sure you want to delete this scheduled post?')) {
      dispatch({
        type: 'UPDATE_POST',
        payload: { postId, status: 'deleted' }
      })
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Schedule</h1>
          <p className="text-muted">Manage your scheduled social media posts</p>
        </div>
        <Button onClick={() => window.location.href = '/create'}>
          <Calendar className="h-4 w-4 mr-2" />
          Schedule Post
        </Button>
      </div>

      {/* Calendar View */}
      <Card variant="elevated">
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-2">This Week</h3>
          <p className="text-sm text-muted">
            {format(weekStart, 'MMM d')} - {format(addDays(weekStart, 6), 'MMM d, yyyy')}
          </p>
        </div>

        <div className="grid grid-cols-7 gap-4">
          {weekDates.map((date, index) => {
            const postsForDay = getPostsForDate(date)
            const isToday = format(date, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd')
            
            return (
              <div key={index} className="space-y-2">
                <div className={`text-center p-2 rounded-lg ${isToday ? 'bg-accent text-white' : 'bg-surface-light'}`}>
                  <p className="text-xs font-medium">
                    {format(date, 'EEE')}
                  </p>
                  <p className="text-lg font-bold">
                    {format(date, 'd')}
                  </p>
                </div>
                
                <div className="space-y-1 min-h-[200px]">
                  {postsForDay.map((post) => {
                    const platformInfo = platformIcons[post.platform]
                    const Icon = platformInfo?.icon || Calendar
                    
                    return (
                      <div
                        key={post.postId}
                        className="p-2 bg-surface-light rounded text-xs border-l-2 border-accent"
                      >
                        <div className="flex items-center space-x-1 mb-1">
                          <Icon className="h-3 w-3" />
                          <span className="font-medium">{post.platform}</span>
                        </div>
                        <p className="text-muted truncate">
                          {post.content?.slice(0, 50)}...
                        </p>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs text-muted">
                            {post.scheduledTime && format(new Date(post.scheduledTime), 'HH:mm')}
                          </span>
                          <div className="flex space-x-1">
                            <button className="text-muted hover:text-primary">
                              <Edit className="h-3 w-3" />
                            </button>
                            <button 
                              className="text-muted hover:text-danger"
                              onClick={() => handleDeletePost(post.postId)}
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Upcoming Posts */}
      <Card variant="elevated">
        <h3 className="text-lg font-semibold mb-4">Upcoming Posts</h3>
        <div className="space-y-4">
          {scheduledPosts.length > 0 ? scheduledPosts.slice(0, 5).map((post) => {
            const platformInfo = platformIcons[post.platform]
            const Icon = platformInfo?.icon || Calendar
            
            return (
              <div key={post.postId} className="flex items-start space-x-4 p-4 bg-surface-light rounded-lg">
                <div className={`w-10 h-10 ${platformInfo?.color || 'bg-gray-500'} rounded-lg flex items-center justify-center`}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{post.platform}</h4>
                    <div className="flex items-center space-x-2 text-sm text-muted">
                      <Clock className="h-4 w-4" />
                      <span>
                        {post.scheduledTime && format(new Date(post.scheduledTime), 'MMM d, HH:mm')}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-muted">{post.content}</p>
                </div>
                <div className="flex space-x-2">
                  <Button variant="ghost" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleDeletePost(post.postId)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )
          }) : (
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 text-muted mx-auto mb-4" />
              <p className="text-muted">No scheduled posts yet.</p>
              <Button className="mt-4" onClick={() => window.location.href = '/create'}>
                Schedule Your First Post
              </Button>
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}

export default Schedule