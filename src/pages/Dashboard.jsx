import React from 'react'
import { useApp } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { 
  PlusCircle, 
  TrendingUp, 
  Users, 
  Calendar,
  Twitter,
  Linkedin,
  Instagram
} from 'lucide-react'

const Dashboard = () => {
  const { state } = useApp()
  const navigate = useNavigate()

  const stats = [
    { label: 'Total Posts', value: '127', icon: PlusCircle, change: '+12%' },
    { label: 'Total Reach', value: '15.2K', icon: Users, change: '+8%' },
    { label: 'Engagement Rate', value: '4.2%', icon: TrendingUp, change: '+2.1%' },
    { label: 'Scheduled Posts', value: '8', icon: Calendar, change: '+3' }
  ]

  const recentPosts = state.posts.slice(-3).reverse()

  const platforms = [
    { name: 'Twitter', icon: Twitter, color: 'bg-blue-500', posts: 45 },
    { name: 'LinkedIn', icon: Linkedin, color: 'bg-blue-600', posts: 32 },
    { name: 'Instagram', icon: Instagram, color: 'bg-pink-500', posts: 28 }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted">Overview of your social media performance</p>
        </div>
        <Button onClick={() => navigate('/create')}>
          <PlusCircle className="h-4 w-4 mr-2" />
          Create Post
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} variant="elevated">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-success">{stat.change}</p>
              </div>
              <stat.icon className="h-8 w-8 text-accent" />
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Posts */}
        <Card variant="elevated">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Recent Posts</h3>
            <Button variant="ghost" size="sm" onClick={() => navigate('/analytics')}>
              View All
            </Button>
          </div>
          <div className="space-y-4">
            {recentPosts.length > 0 ? recentPosts.map((post) => (
              <div key={post.postId} className="flex items-start space-x-3 p-3 bg-surface-light rounded-lg">
                <div className="flex-1">
                  <p className="text-sm font-medium">{post.platform}</p>
                  <p className="text-sm text-muted truncate">{post.content}</p>
                  <p className="text-xs text-muted mt-1">{post.status}</p>
                </div>
              </div>
            )) : (
              <div className="text-center py-8">
                <p className="text-muted">No posts yet. Create your first post!</p>
                <Button className="mt-4" onClick={() => navigate('/create')}>
                  Create Post
                </Button>
              </div>
            )}
          </div>
        </Card>

        {/* Platform Overview */}
        <Card variant="elevated">
          <h3 className="text-lg font-semibold mb-4">Platform Overview</h3>
          <div className="space-y-4">
            {platforms.map((platform) => (
              <div key={platform.name} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 ${platform.color} rounded-lg flex items-center justify-center`}>
                    <platform.icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium">{platform.name}</p>
                    <p className="text-sm text-muted">{platform.posts} posts</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">Connected</p>
                  <p className="text-xs text-success">Active</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard