import React from 'react'
import { useApp } from '../context/AppContext'
import Card from '../components/ui/Card'
import { 
  TrendingUp, 
  Users, 
  Heart, 
  Share2,
  MessageCircle,
  Twitter,
  Linkedin,
  Instagram
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

const Analytics = () => {
  const { state } = useApp()

  // Demo data for charts
  const engagementData = [
    { name: 'Mon', twitter: 120, linkedin: 80, instagram: 200 },
    { name: 'Tue', twitter: 150, linkedin: 95, instagram: 180 },
    { name: 'Wed', twitter: 180, linkedin: 110, instagram: 220 },
    { name: 'Thu', twitter: 160, linkedin: 125, instagram: 190 },
    { name: 'Fri', twitter: 200, linkedin: 140, instagram: 250 },
    { name: 'Sat', twitter: 140, linkedin: 90, instagram: 280 },
    { name: 'Sun', twitter: 110, linkedin: 70, instagram: 240 }
  ]

  const platformData = [
    { platform: 'Twitter', posts: 45, engagement: 4.2, reach: 5200 },
    { platform: 'LinkedIn', posts: 32, engagement: 3.8, reach: 3800 },
    { platform: 'Instagram', posts: 28, engagement: 5.1, reach: 4200 }
  ]

  const platformIcons = {
    Twitter: { icon: Twitter, color: 'text-blue-500' },
    LinkedIn: { icon: Linkedin, color: 'text-blue-600' },
    Instagram: { icon: Instagram, color: 'text-pink-500' }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Analytics</h1>
        <p className="text-muted">Track your social media performance and insights</p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card variant="elevated">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted">Total Reach</p>
              <p className="text-2xl font-bold">13.2K</p>
              <p className="text-sm text-success">+12% vs last week</p>
            </div>
            <Users className="h-8 w-8 text-accent" />
          </div>
        </Card>

        <Card variant="elevated">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted">Engagement</p>
              <p className="text-2xl font-bold">4.1%</p>
              <p className="text-sm text-success">+0.8% vs last week</p>
            </div>
            <TrendingUp className="h-8 w-8 text-accent" />
          </div>
        </Card>

        <Card variant="elevated">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted">Total Likes</p>
              <p className="text-2xl font-bold">824</p>
              <p className="text-sm text-success">+156 this week</p>
            </div>
            <Heart className="h-8 w-8 text-accent" />
          </div>
        </Card>

        <Card variant="elevated">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted">Shares</p>
              <p className="text-2xl font-bold">212</p>
              <p className="text-sm text-success">+45 this week</p>
            </div>
            <Share2 className="h-8 w-8 text-accent" />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Engagement Chart */}
        <Card variant="elevated">
          <h3 className="text-lg font-semibold mb-4">Weekly Engagement</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 4% 25%)" />
              <XAxis dataKey="name" stroke="hsl(220 4% 65%)" />
              <YAxis stroke="hsl(220 4% 65%)" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(220 6% 16%)', 
                  border: '1px solid hsl(220 6% 25%)',
                  borderRadius: '8px'
                }} 
              />
              <Line type="monotone" dataKey="twitter" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="linkedin" stroke="#2563eb" strokeWidth={2} />
              <Line type="monotone" dataKey="instagram" stroke="#ec4899" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Platform Performance */}
        <Card variant="elevated">
          <h3 className="text-lg font-semibold mb-4">Platform Performance</h3>
          <div className="space-y-4">
            {platformData.map((platform) => {
              const { icon: Icon, color } = platformIcons[platform.platform]
              return (
                <div key={platform.platform} className="flex items-center justify-between p-4 bg-surface-light rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Icon className={`h-6 w-6 ${color}`} />
                    <div>
                      <p className="font-medium">{platform.platform}</p>
                      <p className="text-sm text-muted">{platform.posts} posts</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{platform.engagement}% engagement</p>
                    <p className="text-xs text-muted">{platform.reach.toLocaleString()} reach</p>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>
      </div>

      {/* Recent Analytics Reports */}
      <Card variant="elevated">
        <h3 className="text-lg font-semibold mb-4">Insights & Recommendations</h3>
        <div className="space-y-4">
          {state.analytics.map((report) => {
            const { icon: Icon, color } = platformIcons[report.platform.charAt(0).toUpperCase() + report.platform.slice(1)]
            return (
              <div key={report.reportId} className="p-4 bg-surface-light rounded-lg">
                <div className="flex items-start space-x-3">
                  <Icon className={`h-5 w-5 ${color} mt-1`} />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium capitalize">{report.platform}</h4>
                      <div className="flex space-x-4 text-sm text-muted">
                        <span>{report.metrics.likes} likes</span>
                        <span>{report.metrics.shares} shares</span>
                        <span>{report.metrics.comments} comments</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted">{report.insights}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}

export default Analytics