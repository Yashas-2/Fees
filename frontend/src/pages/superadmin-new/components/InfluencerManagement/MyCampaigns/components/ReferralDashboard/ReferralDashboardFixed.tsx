import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../../../ui/card';
import { Badge } from '../../../../../../ui/badge';
import { Button } from '../../../../../../ui/button';
import { Input } from '../../../../../../ui/input';
import { Textarea } from '../../../../../../ui/textarea';
import { Progress } from '../../../../../../ui/progress';
import { OrganizerContact } from '../OrganizerContact/OrganizerContact';
import { 
  Share2, 
  Copy, 
  Link, 
  Users, 
  TrendingUp, 
  Target, 
  Gift,
  Bell,
  MessageCircle,
  QrCode,
  ExternalLink,
  Download,
  Eye,
  Heart,
  UserPlus,
  Zap,
  Globe,
  Smartphone,
  Mail,
  Edit3,
  Check,
  RefreshCw,
  Calendar,
  BarChart3,
  DollarSign,
  Award
} from 'lucide-react';

interface ReferralDashboardProps {
  className?: string;
}

export const ReferralDashboard: React.FC<ReferralDashboardProps> = ({ className = '' }) => {
  const [copiedLink, setCopiedLink] = useState<string | null>(null);
  const [customMessage, setCustomMessage] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('default');
  const [isEditingMessage, setIsEditingMessage] = useState(false);
  const [activeTab, setActiveTab] = useState('Overview');
  const [showOrganizerContact, setShowOrganizerContact] = useState(false);

  // Mock data for referral system
  const referralData = {
    totalShares: 47,
    totalSharesChange: '+12%',
    successfulJoins: 12,
    successfulJoinsChange: '+8%',
    linkClicks: 156,
    linkClicksChange: '+23%',
    conversionRate: 25.5,
    conversionRateChange: '+5%',
    referralCode: 'REFWPL5TGLE',
    referralLink: 'https://talentpoolacademy.com/ref/1o4ej51hv5j',
    bonusUnlocked: 1500,
    currentMilestone: 10,
    nextMilestone: 25,
    progressToNext: 48
  };

  const conversionFunnel = [
    { stage: 'Link Clicks', count: 156, percentage: 100, color: 'bg-blue-500', change: '-0%' },
    { stage: 'Registration Page Views', count: 89, percentage: 57.1, color: 'bg-purple-500', change: '-42.9%' },
    { stage: 'Account Creations', count: 45, percentage: 28.8, color: 'bg-green-500', change: '-28.3%' },
    { stage: 'First Purchase', count: 12, percentage: 7.7, color: 'bg-orange-500', change: '-21.1%' }
  ];

  const analyticsData = {
    platformBreakdown: [
      { platform: 'WhatsApp', shares: 18, percentage: 38.3, icon: '💬', color: 'bg-green-100 text-green-800' },
      { platform: 'Instagram', shares: 12, percentage: 25.5, icon: '📷', color: 'bg-pink-100 text-pink-800' },
      { platform: 'Facebook', shares: 8, percentage: 17.0, icon: '📘', color: 'bg-blue-100 text-blue-800' },
      { platform: 'Twitter', shares: 5, percentage: 10.6, icon: '🐦', color: 'bg-sky-100 text-sky-800' },
      { platform: 'Direct Link', shares: 4, percentage: 8.5, icon: '🔗', color: 'bg-gray-100 text-gray-800' }
    ],
    geographicData: [
      { country: 'United States', clicks: 62, percentage: 39.7 },
      { country: 'India', clicks: 34, percentage: 21.8 },
      { country: 'United Kingdom', clicks: 28, percentage: 17.9 },
      { country: 'Canada', clicks: 18, percentage: 11.5 },
      { country: 'Others', clicks: 14, percentage: 9.0 }
    ],
    deviceBreakdown: [
      { device: 'Mobile', percentage: 68 },
      { device: 'Desktop', percentage: 28 },
      { device: 'Tablet', percentage: 4 }
    ]
  };

  const messageTemplates = {
    default: "🚀 Join me on TalentPool Academy and unlock amazing learning opportunities! Use my referral link to get started with exclusive benefits.",
    educational: "📚 Transform your skills with TalentPool Academy! I'm loving the courses here. Join using my link and start your learning journey!",
    professional: "💼 Advance your career with TalentPool Academy's professional courses. Join through my referral and get access to premium content!",
    friendly: "Hey! 👋 I found this amazing learning platform - TalentPool Academy. Check it out using my link, you'll love it!",
    motivational: "✨ Ready to level up? Join TalentPool Academy through my referral link and let's grow together! The courses are incredible!",
    custom: customMessage || "Create your own personalized referral message..."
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

  const shareToSocial = (platform: string) => {
    const message = encodeURIComponent(messageTemplates[selectedTemplate as keyof typeof messageTemplates]);
    const link = encodeURIComponent(referralData.referralLink);
    
    let shareUrl = '';
    
    switch (platform) {
      case 'whatsapp':
        shareUrl = `https://wa.me/?text=${message}%20${link}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${link}&quote=${message}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${message}&url=${link}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${link}`;
        break;
      case 'instagram':
        // Instagram doesn't support direct sharing, copy to clipboard instead
        copyToClipboard(`${messageTemplates[selectedTemplate as keyof typeof messageTemplates]} ${referralData.referralLink}`, 'instagram');
        return;
      default:
        return;
    }
    
    window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  const generateQRCode = () => {
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(referralData.referralLink)}`;
  };

  const tabs = ['Overview', 'Analytics', 'Geography', 'Funnel'];

  return (
    <div className={`space-y-6 ${className}`}>
      
      {/* Success Notification */}
      <div className="bg-gradient-to-r from-green-400 via-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-white/20 rounded-full">
              <Gift className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Congratulations! You reached {referralData.currentMilestone} referrals!</h3>
              <p className="text-green-100">₹{referralData.bonusUnlocked} bonus unlocked</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-green-100">09:15 pm</div>
            <Button variant="outline" size="sm" className="mt-2 bg-white/10 border-white/30 text-white hover:bg-white/20">
              <Bell className="h-4 w-4 mr-2" />
              View Details
            </Button>
          </div>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-blue-500 rounded-xl">
                <Share2 className="h-6 w-6 text-white" />
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-gray-900">{referralData.totalShares}</div>
                <div className="text-sm text-gray-600">Total Shares</div>
                <div className="flex items-center text-sm text-green-600 mt-1">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {referralData.totalSharesChange} this week
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-green-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-green-500 rounded-xl">
                <UserPlus className="h-6 w-6 text-white" />
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-gray-900">{referralData.successfulJoins}</div>
                <div className="text-sm text-gray-600">Successful Joins</div>
                <div className="flex items-center text-sm text-green-600 mt-1">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {referralData.successfulJoinsChange} this week
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-purple-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-purple-500 rounded-xl">
                <Eye className="h-6 w-6 text-white" />
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-gray-900">{referralData.linkClicks}</div>
                <div className="text-sm text-gray-600">Link Clicks</div>
                <div className="flex items-center text-sm text-green-600 mt-1">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {referralData.linkClicksChange} this week
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-50 to-orange-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-orange-500 rounded-xl">
                <Target className="h-6 w-6 text-white" />
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-gray-900">{referralData.conversionRate}%</div>
                <div className="text-sm text-gray-600">Conversion Rate</div>
                <div className="flex items-center text-sm text-green-600 mt-1">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {referralData.conversionRateChange} this week
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column - Referral Tools */}
        <div className="space-y-6">
          
          {/* Referral Link Section */}
          <Card className="border-0 shadow-xl">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Link className="h-5 w-5 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">Your Referral Link</CardTitle>
                </div>
                <Badge className="bg-blue-500 text-white px-4 py-2 text-sm font-mono">
                  Code: {referralData.referralCode}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex space-x-3">
                <Input
                  value={referralData.referralLink}
                  readOnly
                  className="flex-1 bg-gray-50 border-gray-200 font-mono text-sm"
                />
                <Button 
                  onClick={() => copyToClipboard(referralData.referralLink, 'link')}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-6"
                >
                  {copiedLink === 'link' ? (
                    <Check className="h-4 w-4 mr-2" />
                  ) : (
                    <Copy className="h-4 w-4 mr-2" />
                  )}
                  Copy Link
                </Button>
              </div>
              
              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  onClick={() => window.open(generateQRCode(), '_blank')}
                  className="flex-1"
                >
                  <QrCode className="h-4 w-4 mr-2" />
                  Generate QR Code
                </Button>
                <Button
                  variant="outline"
                  onClick={() => copyToClipboard(referralData.referralCode, 'code')}
                  className="flex-1"
                >
                  {copiedLink === 'code' ? (
                    <Check className="h-4 w-4 mr-2" />
                  ) : (
                    <Copy className="h-4 w-4 mr-2" />
                  )}
                  Copy Code
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Message Templates */}
          <Card className="border-0 shadow-xl">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <MessageCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <CardTitle className="text-xl">Sharing Message</CardTitle>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsEditingMessage(!isEditingMessage)}
                >
                  <Edit3 className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                {Object.keys(messageTemplates).filter(key => key !== 'custom').map((template) => (
                  <Button
                    key={template}
                    variant={selectedTemplate === template ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedTemplate(template)}
                    className="text-xs capitalize"
                  >
                    {template}
                  </Button>
                ))}
                <Button
                  variant={selectedTemplate === 'custom' ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    setSelectedTemplate('custom');
                    setIsEditingMessage(true);
                  }}
                  className="text-xs"
                >
                  Custom
                </Button>
              </div>

              {isEditingMessage && selectedTemplate === 'custom' ? (
                <div className="space-y-3">
                  <Textarea
                    placeholder="Write your custom referral message..."
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    rows={4}
                    className="resize-none"
                  />
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      onClick={() => setIsEditingMessage(false)}
                    >
                      Save Message
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setIsEditingMessage(false);
                        setCustomMessage('');
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-gray-50 rounded-lg border-l-4 border-blue-500">
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {messageTemplates[selectedTemplate as keyof typeof messageTemplates]}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Social Sharing */}
          <Card className="border-0 shadow-xl">
            <CardHeader className="pb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Share2 className="h-5 w-5 text-purple-600" />
                </div>
                <CardTitle className="text-xl">Share & Earn</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  onClick={() => shareToSocial('whatsapp')}
                  className="bg-green-500 hover:bg-green-600 text-white h-14"
                >
                  <span className="text-xl mr-2">💬</span>
                  WhatsApp
                </Button>
                <Button
                  onClick={() => shareToSocial('instagram')}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white h-14"
                >
                  <span className="text-xl mr-2">📷</span>
                  Instagram
                </Button>
                <Button
                  onClick={() => shareToSocial('facebook')}
                  className="bg-blue-600 hover:bg-blue-700 text-white h-14"
                >
                  <span className="text-xl mr-2">📘</span>
                  Facebook
                </Button>
                <Button
                  onClick={() => shareToSocial('twitter')}
                  className="bg-sky-500 hover:bg-sky-600 text-white h-14"
                >
                  <span className="text-xl mr-2">🐦</span>
                  Twitter
                </Button>
                <Button
                  onClick={() => shareToSocial('linkedin')}
                  className="bg-blue-700 hover:bg-blue-800 text-white h-14"
                >
                  <span className="text-xl mr-2">💼</span>
                  LinkedIn
                </Button>
                <Button
                  onClick={() => copyToClipboard(`${messageTemplates[selectedTemplate as keyof typeof messageTemplates]} ${referralData.referralLink}`, 'message')}
                  variant="outline"
                  className="h-14"
                >
                  {copiedLink === 'message' ? (
                    <Check className="h-4 w-4 mr-2" />
                  ) : (
                    <Copy className="h-4 w-4 mr-2" />
                  )}
                  Copy Message
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Direct Message to Organizer */}
          <Card className="border-0 shadow-xl bg-gradient-to-br from-yellow-50 to-orange-50">
            <CardHeader className="pb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Mail className="h-5 w-5 text-orange-600" />
                </div>
                <CardTitle className="text-xl">Contact Organizer</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-gray-600">
                Need help with your referrals? Have questions about the program? Reach out directly!
              </p>
              <div className="flex space-x-3">
                <Button 
                  onClick={() => setShowOrganizerContact(true)}
                  className="flex-1 bg-orange-500 hover:bg-orange-600 text-white"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
                <Button variant="outline" className="flex-1">
                  <Mail className="h-4 w-4 mr-2" />
                  Email Support
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Analytics */}
        <div className="space-y-6">
          
          {/* Progress to Next Milestone */}
          <Card className="border-0 shadow-xl bg-gradient-to-br from-indigo-50 to-purple-50">
            <CardHeader className="pb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-indigo-100 rounded-lg">
                  <Award className="h-5 w-5 text-indigo-600" />
                </div>
                <CardTitle className="text-xl">Progress to Next Reward</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Current: {referralData.currentMilestone} referrals</span>
                <span className="text-sm text-gray-600">Next: {referralData.nextMilestone} referrals</span>
              </div>
              <Progress value={referralData.progressToNext} className="h-3" />
              <div className="text-center">
                <div className="text-2xl font-bold text-indigo-600">
                  {referralData.nextMilestone - referralData.currentMilestone} more to go!
                </div>
                <div className="text-sm text-gray-600">Unlock ₹3,000 bonus at {referralData.nextMilestone} referrals</div>
              </div>
            </CardContent>
          </Card>

          {/* Analytics Tabs */}
          <Card className="border-0 shadow-xl">
            <CardHeader className="pb-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <BarChart3 className="h-5 w-5 text-blue-600" />
                </div>
                <CardTitle className="text-xl">Analytics Dashboard</CardTitle>
              </div>
              <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
                {tabs.map((tab) => (
                  <Button
                    key={tab}
                    variant={activeTab === tab ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setActiveTab(tab)}
                    className="flex-1 text-xs"
                  >
                    {tab}
                  </Button>
                ))}
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              {activeTab === 'Overview' && (
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900">Platform Breakdown</h4>
                  <div className="space-y-3">
                    {analyticsData.platformBreakdown.map((platform) => (
                      <div key={platform.platform} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <span className="text-lg">{platform.icon}</span>
                          <span className="text-sm font-medium">{platform.platform}</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Badge className={platform.color}>
                            {platform.shares} shares
                          </Badge>
                          <span className="text-sm text-gray-500 w-12 text-right">
                            {platform.percentage}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'Analytics' && (
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900">Device Breakdown</h4>
                  <div className="space-y-3">
                    {analyticsData.deviceBreakdown.map((device) => (
                      <div key={device.device} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>{device.device}</span>
                          <span className="font-medium">{device.percentage}%</span>
                        </div>
                        <Progress value={device.percentage} className="h-2" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'Geography' && (
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900">Top Countries</h4>
                  <div className="space-y-3">
                    {analyticsData.geographicData.map((country, index) => (
                      <div key={country.country} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-xs font-bold text-blue-600">
                            {index + 1}
                          </div>
                          <span className="text-sm font-medium">{country.country}</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-sm text-gray-600">{country.clicks} clicks</span>
                          <span className="text-sm font-medium w-12 text-right">
                            {country.percentage}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'Funnel' && (
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900">Conversion Funnel</h4>
                  <p className="text-sm text-gray-600">Track user journey from click to conversion</p>
                  <div className="space-y-3">
                    {conversionFunnel.map((stage, index) => (
                      <div key={stage.stage} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">{stage.stage}</span>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-bold">{stage.count}</span>
                            <Badge variant="outline" className="text-xs">
                              {stage.percentage}%
                            </Badge>
                          </div>
                        </div>
                        <div className="relative">
                          <Progress value={stage.percentage} className="h-8" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-xs font-medium text-white mix-blend-difference">
                              {stage.count} users
                            </span>
                          </div>
                        </div>
                        {index < conversionFunnel.length - 1 && (
                          <div className="text-right">
                            <span className="text-xs text-red-500">{stage.change}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Organizer Contact Modal */}
      <OrganizerContact 
        isOpen={showOrganizerContact}
        onClose={() => setShowOrganizerContact(false)}
      />
    </div>
  );
};
