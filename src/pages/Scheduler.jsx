import React, { useState } from 'react';
import { Calendar, Clock, Send } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';

export default function Scheduler() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState('09:00');

  const scheduledPosts = [
    {
      id: 1,
      content: '🚀 Exciting product launch coming next week! Stay tuned for something amazing...',
      platform: 'twitter',
      scheduledTime: '2024-01-15T09:00:00Z',
      status: 'scheduled'
    },
    {
      id: 2,
      content: 'Professional insight: The future of AI in content creation represents a significant...',
      platform: 'linkedin',
      scheduledTime: '2024-01-15T14:00:00Z',
      status: 'scheduled'
    },
    {
      id: 3,
      content: '✨ Behind the scenes of our creative process ✨ Creating moments that matter 📸',
      platform: 'instagram',
      scheduledTime: '2024-01-16T10:30:00Z',
      status: 'scheduled'
    }
  ];

  const formatDateTime = (dateTime) => {
    return new Date(dateTime).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const getPlatformIcon = (platform) => {
    const icons = {
      twitter: '🐦',
      linkedin: '💼',
      instagram: '📸'
    };
    return icons[platform] || '📱';
  };

  const getStatusColor = (status) => {
    const colors = {
      scheduled: 'text-warning',
      published: 'text-success',
      failed: 'text-danger'
    };
    return colors[status] || 'text-dark-muted';
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-dark-primary">Scheduler</h1>
        <p className="text-dark-muted">Manage and schedule your social media posts.</p>
      </div>

      {/* Quick Schedule */}
      <Card>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-dark-primary mb-4">Quick Schedule</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-primary mb-2">Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-3 py-2 bg-dark-surface border border-dark-muted/20 rounded-lg text-dark-primary focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-primary mb-2">Time</label>
              <input
                type="time"
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="w-full px-3 py-2 bg-dark-surface border border-dark-muted/20 rounded-lg text-dark-primary focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
            <div className="flex items-end">
              <Button className="w-full">
                <Calendar size={16} className="mr-2" />
                Schedule
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Calendar View */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Scheduled Posts */}
        <div className="lg:col-span-2">
          <Card>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-dark-primary mb-4">Scheduled Posts</h3>
              <div className="space-y-4">
                {scheduledPosts.map((post) => (
                  <div key={post.id} className="border border-dark-muted/20 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{getPlatformIcon(post.platform)}</span>
                        <div>
                          <p className="font-medium text-dark-primary capitalize">{post.platform}</p>
                          <div className="flex items-center space-x-2 text-sm text-dark-muted">
                            <Clock size={14} />
                            <span>{formatDateTime(post.scheduledTime)}</span>
                          </div>
                        </div>
                      </div>
                      <span className={`text-xs font-medium capitalize ${getStatusColor(post.status)}`}>
                        {post.status}
                      </span>
                    </div>
                    
                    <p className="text-dark-primary text-sm mb-3 line-clamp-2">{post.content}</p>
                    
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">Edit</Button>
                      <Button variant="outline" size="sm">Reschedule</Button>
                      <Button variant="ghost" size="sm" className="text-danger">Cancel</Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Schedule Overview */}
        <div>
          <Card>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-dark-primary mb-4">This Week</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-dark-muted">Monday</span>
                  <span className="text-dark-primary font-medium">3 posts</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-dark-muted">Tuesday</span>
                  <span className="text-dark-primary font-medium">2 posts</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-dark-muted">Wednesday</span>
                  <span className="text-dark-primary font-medium">4 posts</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-dark-muted">Thursday</span>
                  <span className="text-dark-primary font-medium">1 post</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-dark-muted">Friday</span>
                  <span className="text-dark-primary font-medium">2 posts</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-dark-muted">Weekend</span>
                  <span className="text-dark-primary font-medium">0 posts</span>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-dark-muted/20">
                <h4 className="font-medium text-dark-primary mb-3">Best Times to Post</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-dark-muted">🐦 Twitter</span>
                    <span className="text-dark-primary">9 AM, 3 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark-muted">💼 LinkedIn</span>
                    <span className="text-dark-primary">8 AM, 12 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark-muted">📸 Instagram</span>
                    <span className="text-dark-primary">11 AM, 7 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}