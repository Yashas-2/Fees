import React, { useState } from 'react';
import { MyCampaign } from '../../../types';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../../../../ui/card';
import { Button } from '../../../../../../../ui/button';
import { Badge } from '../../../../../../../ui/badge';
import { Textarea } from '../../../../../../../ui/textarea';
import { 
  Calendar, 
  MessageCircle, 
  FileText, 
  Clock,
  CheckCircle,
  AlertCircle,
  Send,
  Paperclip,
  Bell,
  User,
  Flag,
  Target,
  BookOpen,
  Lightbulb
} from 'lucide-react';

interface CampaignManagementSectionProps {
  campaign: MyCampaign;
  onUpdate: (campaign: MyCampaign) => void;
}

export const CampaignManagementSection: React.FC<CampaignManagementSectionProps> = ({
  campaign,
  onUpdate
}) => {
  const [newMessage, setNewMessage] = useState('');
  const [selectedMilestone, setSelectedMilestone] = useState<string | null>(null);

  // Campaign timeline with milestones and deadlines
  const campaignTimeline = [
    {
      id: 'milestone1',
      title: 'Campaign Launch',
      description: 'Initial campaign setup and content planning',
      date: '2025-06-01',
      status: 'completed',
      type: 'milestone',
      details: 'Campaign successfully launched with initial content strategy approved.'
    },
    {
      id: 'deadline1',
      title: 'First Content Submission',
      description: 'Submit initial Instagram posts and stories',
      date: '2025-06-15',
      status: 'completed',
      type: 'deadline',
      details: '3 Instagram posts and 5 stories submitted and approved.'
    },
    {
      id: 'milestone2',
      title: 'Mid-Campaign Review',
      description: 'Performance review and strategy optimization',
      date: '2025-07-15',
      status: 'completed',
      type: 'milestone',
      details: 'Performance exceeded expectations with 120% of target clicks achieved.'
    },
    {
      id: 'deadline2',
      title: 'Video Content Delivery',
      description: 'Submit TikTok videos and YouTube review',
      date: '2025-07-31',
      status: 'in-progress',
      type: 'deadline',
      details: 'TikTok videos submitted, YouTube review in production.'
    },
    {
      id: 'milestone3',
      title: 'Performance Milestone',
      description: 'Reach 10,000 clicks target',
      date: '2025-08-15',
      status: 'completed',
      type: 'milestone',
      details: 'Target achieved ahead of schedule with 12,500 clicks.'
    },
    {
      id: 'deadline3',
      title: 'Final Content Submission',
      description: 'Submit final batch of promotional content',
      date: '2025-08-25',
      status: 'pending',
      type: 'deadline',
      details: 'Final content package preparation in progress.'
    },
    {
      id: 'milestone4',
      title: 'Campaign Completion',
      description: 'Final performance review and wrap-up',
      date: '2025-08-31',
      status: 'upcoming',
      type: 'milestone',
      details: 'Campaign completion and final performance analysis.'
    }
  ];

  // Communication history with brand
  const messageHistory = [
    {
      id: 'msg1',
      sender: 'Brand Manager',
      senderName: 'Sarah Johnson',
      message: 'Hi! Welcome to the Summer Collection campaign. Looking forward to working with you!',
      timestamp: '2025-06-01T10:30:00Z',
      type: 'received',
      attachments: ['campaign-brief.pdf']
    },
    {
      id: 'msg2',
      sender: 'You',
      senderName: 'You',
      message: 'Thank you! I\'m excited to start. I\'ve reviewed the brief and have some initial content ideas.',
      timestamp: '2025-06-01T14:15:00Z',
      type: 'sent',
      attachments: []
    },
    {
      id: 'msg3',
      sender: 'Brand Manager',
      senderName: 'Sarah Johnson',
      message: 'Great work on the first set of posts! The engagement is fantastic. Can you create 2 more stories for this week?',
      timestamp: '2025-06-16T09:20:00Z',
      type: 'received',
      attachments: []
    },
    {
      id: 'msg4',
      sender: 'You',
      senderName: 'You',
      message: 'Absolutely! I\'ll have the stories ready by tomorrow. Should I focus on the new arrivals or the bestsellers?',
      timestamp: '2025-06-16T11:45:00Z',
      type: 'sent',
      attachments: []
    },
    {
      id: 'msg5',
      sender: 'Brand Manager',
      senderName: 'Sarah Johnson',
      message: 'Focus on the bestsellers for now. Also, we\'re planning a flash sale next week - would you be interested in promoting it?',
      timestamp: '2025-08-27T16:30:00Z',
      type: 'received',
      attachments: ['flash-sale-assets.zip']
    }
  ];

  // Content guidelines from brand
  const contentGuidelines = {
    brandVoice: 'Authentic, youthful, and sustainable',
    keyMessages: [
      'Sustainable fashion for the conscious consumer',
      'Quality pieces that last beyond trends',
      'Affordable luxury for everyday wear'
    ],
    mustInclude: [
      'Brand hashtag #StyleHubSummer',
      'Sustainability message',
      'Call-to-action with affiliate link',
      'Product tags when possible'
    ],
    restrictions: [
      'No competitor brand mentions',
      'Avoid fast fashion comparisons',
      'No political or controversial content',
      'Maintain brand color palette'
    ],
    contentTypes: [
      { type: 'Instagram Posts', requirement: '3 posts minimum', status: 'completed' },
      { type: 'Instagram Stories', requirement: '5 stories weekly', status: 'in-progress' },
      { type: 'TikTok Videos', requirement: '2 videos', status: 'completed' },
      { type: 'YouTube Review', requirement: '1 detailed review', status: 'pending' }
    ]
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'in-progress': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'upcoming': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'overdue': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return CheckCircle;
      case 'in-progress': return Clock;
      case 'pending': return AlertCircle;
      case 'upcoming': return Calendar;
      case 'overdue': return AlertCircle;
      default: return Clock;
    }
  };

  const sendMessage = () => {
    if (newMessage.trim()) {
      // Here you would send the message to the backend
      console.log('Sending message:', newMessage);
      setNewMessage('');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Calendar className="h-6 w-6 text-blue-600" />
            Campaign Management
          </h2>
          <p className="text-gray-600 mt-1">
            Track timeline, communicate with brand, and manage content guidelines
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Bell className="h-4 w-4 mr-1" />
            Notifications
          </Button>
          <Button size="sm">
            <Target className="h-4 w-4 mr-1" />
            View Full Timeline
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Campaign Timeline */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Flag className="h-5 w-5 text-blue-600" />
              Campaign Timeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {campaignTimeline.map((item, index) => {
                const StatusIcon = getStatusIcon(item.status);
                const isSelected = selectedMilestone === item.id;
                
                return (
                  <div 
                    key={item.id}
                    className={`border rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                      isSelected ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedMilestone(isSelected ? null : item.id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        <div className={`p-2 rounded-full ${
                          item.type === 'milestone' ? 'bg-blue-100' : 'bg-orange-100'
                        }`}>
                          <StatusIcon className={`h-4 w-4 ${
                            item.type === 'milestone' ? 'text-blue-600' : 'text-orange-600'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold text-gray-900">{item.title}</h4>
                            <Badge className={getStatusColor(item.status)}>
                              {item.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                          <div className="text-xs text-gray-500">
                            {new Date(item.date).toLocaleDateString()}
                          </div>
                          {isSelected && (
                            <div className="mt-3 p-3 bg-white rounded border border-gray-200">
                              <p className="text-sm text-gray-700">{item.details}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Communication Hub */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-green-600" />
              Communication Hub
            </CardTitle>
          </CardHeader>
          <CardContent>
            
            {/* Message History */}
            <div className="space-y-4 mb-4 max-h-64 overflow-y-auto">
              {messageHistory.map((message) => (
                <div 
                  key={message.id}
                  className={`flex ${message.type === 'sent' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-xs p-3 rounded-lg ${
                    message.type === 'sent' 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-100 text-gray-900'
                  }`}>
                    <div className="flex items-center gap-2 mb-1">
                      <User className="h-3 w-3" />
                      <span className="text-xs font-medium">{message.senderName}</span>
                    </div>
                    <p className="text-sm">{message.message}</p>
                    {message.attachments.length > 0 && (
                      <div className="mt-2 flex items-center gap-1">
                        <Paperclip className="h-3 w-3" />
                        <span className="text-xs">{message.attachments.length} attachment(s)</span>
                      </div>
                    )}
                    <div className="text-xs opacity-75 mt-1">
                      {new Date(message.timestamp).toLocaleDateString()} {new Date(message.timestamp).toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="border-t pt-4">
              <div className="flex gap-2">
                <Textarea
                  placeholder="Type your message to the brand manager..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  rows={2}
                  className="flex-1"
                />
                <div className="flex flex-col gap-2">
                  <Button size="sm" onClick={sendMessage} disabled={!newMessage.trim()}>
                    <Send className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Paperclip className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Content Guidelines */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-purple-600" />
            Content Guidelines
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Brand Voice */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-yellow-500" />
                Brand Voice
              </h4>
              <p className="text-sm text-gray-700 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                {contentGuidelines.brandVoice}
              </p>
            </div>

            {/* Key Messages */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Key Messages</h4>
              <ul className="space-y-2">
                {contentGuidelines.keyMessages.map((message, index) => (
                  <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    {message}
                  </li>
                ))}
              </ul>
            </div>

            {/* Must Include */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Must Include</h4>
              <ul className="space-y-2">
                {contentGuidelines.mustInclude.map((item, index) => (
                  <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                    <Target className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Restrictions */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Restrictions</h4>
              <ul className="space-y-2">
                {contentGuidelines.restrictions.map((restriction, index) => (
                  <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                    {restriction}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Content Requirements Progress */}
          <div className="mt-6 pt-6 border-t">
            <h4 className="font-semibold text-gray-900 mb-4">Content Requirements Progress</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {contentGuidelines.contentTypes.map((content, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-medium text-gray-900">{content.type}</h5>
                    <Badge className={getStatusColor(content.status)}>
                      {content.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600">{content.requirement}</p>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CampaignManagementSection;
