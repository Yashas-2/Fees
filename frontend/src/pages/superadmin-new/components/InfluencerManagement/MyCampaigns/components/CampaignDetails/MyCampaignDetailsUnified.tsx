import React, { useState } from 'react';
import { MyCampaign, QuickActionType } from '../../types';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../../../ui/card';
import { Badge } from '../../../../../../ui/badge';
import { Button } from '../../../../../../ui/button';
import { Progress } from '../../../../../../ui/progress';
import { Input } from '../../../../../../ui/input';
import { Textarea } from '../../../../../../ui/textarea';
import { 
  ArrowLeft,
  Calendar,
  DollarSign,
  Share2,
  BarChart3,
  Download,
  MessageCircle,
  CheckCircle,
  Upload,
  Link,
  QrCode,
  Target,
  TrendingUp,
  Star,
  Eye,
  Copy,
  Phone,
  Mail,
  User,
  FileText,
  Image,
  Video,
  Users,
  Clock,
  Globe,
  Smartphone,
  MapPin,
  ThumbsUp,
  Heart,
  Bookmark,
  ExternalLink,
  AlertCircle,
  Shield,
  Award,
  Zap,
  TrendingDown,
  Activity
} from 'lucide-react';

interface MyCampaignDetailsUnifiedProps {
  campaign: MyCampaign;
  onBack: () => void;
  onUpdate: (campaign: MyCampaign) => void;
  onQuickAction?: (action: QuickActionType, campaign: MyCampaign) => void;
}

export const MyCampaignDetailsUnified: React.FC<MyCampaignDetailsUnifiedProps> = ({
  campaign,
  onBack,
  onUpdate,
  onQuickAction
}) => {
  const [copiedLink, setCopiedLink] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');

  // Mock data for comprehensive view
  const campaignDetails = {
    description: "Promote our latest summer collection featuring sustainable and trendy outfits for young adults.",
    brand: "StyleHub Fashion",
    category: "Fashion",
    startDate: "1/6/2025",
    endDate: "31/8/2025",
    platforms: ["Instagram", "TikTok", "YouTube"],
    contentTypes: ["Posts", "Stories", "Reels", "Videos"],
    minFollowers: 10000,
    
    // Performance Metrics
    performance: {
      clicks: 12500,
      conversions: 187,
      cvr: 1.50,
      reach: 67000
    },
    
    // Timeline Progress
    progress: 75,
    nextPayment: "15/9/2025",
    
    // Compensation Details
    compensation: {
      type: "Hybrid",
      fixedAmount: 500,
      commissionRate: 15,
      perks: ["Free products", "Early access to new collections"]
    },
    
    // Contact Information
    contact: {
      brandManager: "Sarah Johnson",
      email: "sarah.j@stylehub.com",
      phone: "+1-555-0123"
    },
    
    // Campaign Assets
    assets: {
      images: 3,
      videos: 2,
      documents: 2,
      guidelines: "Focus on sustainable fashion messaging and authentic lifestyle content"
    },
    
    // Affiliate Links
    affiliateLinks: [
      { id: 'main', url: 'https://stylehub.com/summer?ref=INF123', clicks: 8420, conversions: 126 },
      { id: 'mobile', url: 'https://stylehub.com/m/summer?ref=INF123', clicks: 4080, conversions: 61 }
    ],
    
    // Social Sharing Links
    socialLinks: {
      whatsapp: 'https://wa.me/?text=Check%20out%20StyleHub%20Summer%20Collection',
      facebook: 'https://facebook.com/sharer/sharer.php?u=https://stylehub.com/summer',
      instagram: 'https://instagram.com/stylehub',
      twitter: 'https://twitter.com/intent/tweet?url=https://stylehub.com/summer',
      linkedin: 'https://linkedin.com/sharing/share-offsite/?url=https://stylehub.com/summer',
      youtube: 'https://youtube.com/c/stylehub'
    },
    
    // Analytics Data
    analytics: {
      clicksByPlatform: [
        { platform: 'Instagram', clicks: 6250, percentage: 50 },
        { platform: 'TikTok', clicks: 4375, percentage: 35 },
        { platform: 'YouTube', clicks: 1875, percentage: 15 }
      ],
      demographics: [
        { age: '18-24', percentage: 45 },
        { age: '25-34', percentage: 35 },
        { age: '35-44', percentage: 15 },
        { age: '45+', percentage: 5 }
      ],
      geography: [
        { location: 'United States', percentage: 60 },
        { location: 'Canada', percentage: 25 },
        { location: 'United Kingdom', percentage: 10 },
        { location: 'Others', percentage: 5 }
      ]
    },
    
    // Content Submissions
    submissions: [
      {
        id: 1,
        title: 'Summer Collection Launch Post',
        type: 'Instagram Post',
        status: 'approved',
        date: '2025-06-15',
        engagement: { likes: 3420, comments: 156, shares: 89 },
        performance: { clicks: 1250, revenue: 2840 }
      },
      {
        id: 2,
        title: 'TikTok Dance Challenge',
        type: 'TikTok Video',
        status: 'approved',
        date: '2025-07-05',
        engagement: { likes: 8920, comments: 456, shares: 234 },
        performance: { clicks: 3400, revenue: 4560 }
      },
      {
        id: 3,
        title: 'Product Review Video',
        type: 'YouTube Video',
        status: 'pending',
        date: '2025-08-20',
        engagement: { likes: 0, comments: 0, shares: 0 },
        performance: { clicks: 0, revenue: 0 }
      }
    ]
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800 border-green-200';
      case 'Pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Paused': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'Completed': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'approved': return 'bg-green-100 text-green-800 border-green-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'revision-needed': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedLink(type);
      setTimeout(() => setCopiedLink(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const generateQRCode = (url: string) => {
    // Mock QR code generation - in real implementation, use a QR code library
    return `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(url)}`;
  };

  const socialPlatformIcons = {
    whatsapp: '💬',
    facebook: '📘',
    instagram: '📷',
    twitter: '🐦',
    linkedin: '💼',
    youtube: '📹'
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Left Side - Navigation & Title */}
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" onClick={onBack} className="flex items-center">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Campaigns
              </Button>
              
              <div className="border-l border-gray-300 pl-4">
                <div className="flex items-center space-x-3">
                  <div>
                    <h1 className="text-xl font-bold text-gray-900">{campaign.title}</h1>
                    <p className="text-sm text-gray-600">{campaignDetails.brand} • {campaignDetails.category}</p>
                  </div>
                  <Badge className={getStatusColor(campaign.status)}>
                    {campaign.status}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Right Side - Quick Actions */}
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button size="sm">
                <MessageCircle className="h-4 w-4 mr-2" />
                Contact Brand
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Campaign Description */}
            <Card>
              <CardHeader>
                <CardTitle>Campaign Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">{campaignDetails.description}</p>
              </CardContent>
            </Card>

            {/* Timeline & Requirements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  Timeline & Requirements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Timeline */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Campaign Timeline</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Start Date:</span>
                        <span className="font-medium">{campaignDetails.startDate}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">End Date:</span>
                        <span className="font-medium">{campaignDetails.endDate}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Progress:</span>
                        <span className="font-medium">{campaignDetails.progress}%</span>
                      </div>
                      <Progress value={campaignDetails.progress} className="h-2 mt-2" />
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Next Payment:</span>
                        <span className="font-medium">{campaignDetails.nextPayment}</span>
                      </div>
                    </div>
                  </div>

                  {/* Requirements */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Platform Requirements</h4>
                    <div className="space-y-3">
                      <div>
                        <span className="text-sm text-gray-600">Platform Requirements:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {campaignDetails.platforms.map((platform) => (
                            <Badge key={platform} variant="secondary" className="text-xs">
                              {platform}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">Content Types:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {campaignDetails.contentTypes.map((type) => (
                            <Badge key={type} variant="outline" className="text-xs">
                              {type}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-600">Minimum Followers:</span>
                        <span className="font-medium">{campaignDetails.minFollowers.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Performance Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-purple-600" />
                  Performance Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {campaignDetails.performance.clicks.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">Clicks</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {campaignDetails.performance.conversions}
                    </div>
                    <div className="text-sm text-gray-600">Conversions</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">
                      {campaignDetails.performance.cvr}%
                    </div>
                    <div className="text-sm text-gray-600">CVR</div>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">
                      {campaignDetails.performance.reach.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">Reach</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Affiliate Links & Social Sharing */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Link className="h-5 w-5 text-green-600" />
                  Affiliate Links & Social Sharing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  
                  {/* Affiliate Links */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Affiliate Links</h4>
                    <div className="space-y-3">
                      {campaignDetails.affiliateLinks.map((link) => (
                        <div key={link.id} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <h5 className="font-medium capitalize">{link.id} Link</h5>
                              <Badge variant="outline" className="text-xs">
                                {link.clicks} clicks
                              </Badge>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => copyToClipboard(link.url, link.id)}
                              >
                                {copiedLink === link.id ? (
                                  <CheckCircle className="h-4 w-4 text-green-600" />
                                ) : (
                                  <Copy className="h-4 w-4" />
                                )}
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => window.open(generateQRCode(link.url), '_blank')}
                              >
                                <QrCode className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                          <Input
                            value={link.url}
                            readOnly
                            className="text-sm bg-gray-50"
                          />
                          <div className="flex justify-between text-xs text-gray-500 mt-2">
                            <span>{link.clicks} clicks</span>
                            <span>{link.conversions} conversions</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Social Media Sharing */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">One-Click Social Sharing</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {Object.entries(campaignDetails.socialLinks).map(([platform, url]) => (
                        <Button
                          key={platform}
                          variant="outline"
                          className="flex items-center gap-2 h-12"
                          onClick={() => window.open(url, '_blank')}
                        >
                          <span className="text-lg">{socialPlatformIcons[platform as keyof typeof socialPlatformIcons]}</span>
                          <span className="capitalize">{platform}</span>
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Analytics Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-blue-600" />
                  Analytics Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Platform Performance */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Platform Performance</h4>
                    <div className="space-y-3">
                      {campaignDetails.analytics.clicksByPlatform.map((item) => (
                        <div key={item.platform} className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span>{item.platform}</span>
                            <span className="font-medium">{item.clicks.toLocaleString()}</span>
                          </div>
                          <Progress value={item.percentage} className="h-2" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Demographics */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Age Demographics</h4>
                    <div className="space-y-3">
                      {campaignDetails.analytics.demographics.map((item) => (
                        <div key={item.age} className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span>{item.age}</span>
                            <span className="font-medium">{item.percentage}%</span>
                          </div>
                          <Progress value={item.percentage} className="h-2" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Geography */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Geographic Data</h4>
                    <div className="space-y-3">
                      {campaignDetails.analytics.geography.map((item) => (
                        <div key={item.location} className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span>{item.location}</span>
                            <span className="font-medium">{item.percentage}%</span>
                          </div>
                          <Progress value={item.percentage} className="h-2" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Content Submissions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-green-600" />
                  Content Submissions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {campaignDetails.submissions.map((submission) => (
                    <div key={submission.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-gray-100 rounded-lg">
                            {submission.type.includes('Video') ? (
                              <Video className="h-5 w-5 text-gray-600" />
                            ) : (
                              <Image className="h-5 w-5 text-gray-600" />
                            )}
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">{submission.title}</h4>
                            <p className="text-sm text-gray-600">{submission.type} • {submission.date}</p>
                          </div>
                        </div>
                        <Badge className={getStatusColor(submission.status)}>
                          {submission.status}
                        </Badge>
                      </div>
                      
                      {submission.status === 'approved' && (
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-center">
                          <div>
                            <div className="text-lg font-bold text-red-600">{submission.engagement.likes}</div>
                            <div className="text-xs text-gray-600">Likes</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-blue-600">{submission.engagement.comments}</div>
                            <div className="text-xs text-gray-600">Comments</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-green-600">{submission.engagement.shares}</div>
                            <div className="text-xs text-gray-600">Shares</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-purple-600">{submission.performance.clicks}</div>
                            <div className="text-xs text-gray-600">Clicks</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-orange-600">${submission.performance.revenue}</div>
                            <div className="text-xs text-gray-600">Revenue</div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            
            {/* Compensation Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-green-600" />
                  Compensation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <span className="text-sm text-gray-600">Type:</span>
                    <div className="font-semibold text-gray-900">{campaignDetails.compensation.type}</div>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Fixed Amount:</span>
                    <div className="font-semibold text-gray-900">${campaignDetails.compensation.fixedAmount}</div>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Commission Rate:</span>
                    <div className="font-semibold text-gray-900">{campaignDetails.compensation.commissionRate}%</div>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Perks:</span>
                    <ul className="mt-1 space-y-1">
                      {campaignDetails.compensation.perks.map((perk, index) => (
                        <li key={index} className="text-sm text-gray-700 flex items-center gap-2">
                          <CheckCircle className="h-3 w-3 text-green-500" />
                          {perk}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-blue-600" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <span className="text-sm text-gray-600">Brand Manager:</span>
                    <div className="font-semibold text-gray-900">{campaignDetails.contact.brandManager}</div>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Email:</span>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <a href={`mailto:${campaignDetails.contact.email}`} className="text-blue-600 hover:underline">
                        {campaignDetails.contact.email}
                      </a>
                    </div>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Phone:</span>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <a href={`tel:${campaignDetails.contact.phone}`} className="text-blue-600 hover:underline">
                        {campaignDetails.contact.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Campaign Assets */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-purple-600" />
                  Campaign Assets
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Image className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">Images ({campaignDetails.assets.images})</span>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Video className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">Videos ({campaignDetails.assets.videos})</span>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">Documents ({campaignDetails.assets.documents})</span>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-2">Guidelines</h4>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {campaignDetails.assets.guidelines}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full" onClick={() => onQuickAction?.('share', campaign)}>
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Content
                  </Button>
                  <Button variant="outline" className="w-full">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Message Brand
                  </Button>
                  <Button variant="outline" className="w-full">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Analytics
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Export Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyCampaignDetailsUnified;
