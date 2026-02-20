import React, { useState } from 'react';
import { MyCampaign, QuickActionType } from '../../../types';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../../../../ui/card';
import { Button } from '../../../../../../../ui/button';
import { Input } from '../../../../../../../ui/input';
import { Badge } from '../../../../../../../ui/badge';
import { 
  Link, 
  QrCode, 
  Copy, 
  Share2, 
  ExternalLink,
  RefreshCw,
  Download,
  Check,
  Smartphone,
  Facebook,
  Twitter,
  Instagram,
  MessageCircle,
  Linkedin,
  Youtube
} from 'lucide-react';

interface LinkManagementSectionProps {
  campaign: MyCampaign;
  onUpdate: (campaign: MyCampaign) => void;
  onQuickAction?: (action: QuickActionType, campaign: MyCampaign) => void;
}

export const LinkManagementSection: React.FC<LinkManagementSectionProps> = ({
  campaign,
  onUpdate,
  onQuickAction
}) => {
  const [copiedLink, setCopiedLink] = useState<string | null>(null);
  const [isGeneratingLink, setIsGeneratingLink] = useState(false);
  const [customReferralCode, setCustomReferralCode] = useState('');

  // Sample affiliate and referral links
  const affiliateLinks = [
    {
      id: 'aff001',
      url: `https://stylehub.com/summer2025?ref=${campaign.id}_main`,
      type: 'Main Campaign Link',
      clicks: 8500,
      conversions: 123,
      created: '2025-08-01'
    },
    {
      id: 'aff002', 
      url: `https://stylehub.com/summer2025?ref=${campaign.id}_instagram`,
      type: 'Instagram Specific',
      clicks: 5200,
      conversions: 87,
      created: '2025-08-05'
    },
    {
      id: 'aff003',
      url: `https://stylehub.com/summer2025?ref=${campaign.id}_story`,
      type: 'Stories & Reels',
      clicks: 3300,
      conversions: 36,
      created: '2025-08-10'
    }
  ];

  const referralData = {
    code: `REF${campaign.id}`,
    link: `https://app.stylehub.com/join?ref=REF${campaign.id}`,
    totalReferrals: 12,
    activeReferrals: 8,
    commissionEarned: 245.50
  };

  // Social media platforms with sharing capabilities
  const socialPlatforms = [
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      shares: 1200
    },
    {
      name: 'Facebook',
      icon: Facebook,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      shares: 850
    },
    {
      name: 'Instagram',
      icon: Instagram,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50',
      borderColor: 'border-pink-200',
      shares: 2100
    },
    {
      name: 'Twitter',
      icon: Twitter,
      color: 'text-sky-600',
      bgColor: 'bg-sky-50',
      borderColor: 'border-sky-200',
      shares: 650
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      color: 'text-blue-700',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      shares: 320
    },
    {
      name: 'YouTube',
      icon: Youtube,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      shares: 180
    }
  ];

  const copyToClipboard = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedLink(id);
      setTimeout(() => setCopiedLink(null), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const generateNewLink = async (type: string) => {
    setIsGeneratingLink(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsGeneratingLink(false);
    // Here you would update the campaign with new link
  };

  const downloadQRCode = (url: string, filename: string) => {
    // QR code download logic would go here
    console.log(`Downloading QR code for: ${filename}`);
  };

  const shareToSocial = (platform: string, link: string) => {
    // Social sharing logic
    console.log(`Sharing to ${platform}: ${link}`);
  };

  return (
    <div className="space-y-6">
      
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Link className="h-6 w-6 text-blue-600" />
            Link Management
          </h2>
          <p className="text-gray-600 mt-1">
            Generate, manage and track your affiliate & referral links
          </p>
        </div>
        <Button 
          onClick={() => generateNewLink('affiliate')}
          disabled={isGeneratingLink}
          className="flex items-center gap-2"
        >
          {isGeneratingLink ? <RefreshCw className="h-4 w-4 animate-spin" /> : <ExternalLink className="h-4 w-4" />}
          Generate New Link
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Affiliate Links Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ExternalLink className="h-5 w-5 text-blue-600" />
              Affiliate Links
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {affiliateLinks.map((link) => (
              <div key={link.id} className="border border-gray-200 rounded-lg p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline">{link.type}</Badge>
                      <span className="text-xs text-gray-500">
                        Created: {new Date(link.created).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="bg-gray-50 rounded p-2 text-sm font-mono break-all">
                      {link.url}
                    </div>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                      <span>{link.clicks.toLocaleString()} clicks</span>
                      <span>{link.conversions} conversions</span>
                      <span className="text-green-600 font-medium">
                        {link.clicks > 0 ? ((link.conversions / link.clicks) * 100).toFixed(2) : '0.00'}% CVR
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => copyToClipboard(link.url, link.id)}
                    className="flex items-center gap-1"
                  >
                    {copiedLink === link.id ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    {copiedLink === link.id ? 'Copied!' : 'Copy'}
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => downloadQRCode(link.url, `${link.type}-qr`)}
                    className="flex items-center gap-1"
                  >
                    <QrCode className="h-3 w-3" />
                    QR Code
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => downloadQRCode(link.url, `${link.type}-qr`)}
                    className="flex items-center gap-1"
                  >
                    <Download className="h-3 w-3" />
                    Download
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Referral System Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <RefreshCw className="h-5 w-5 text-green-600" />
              Referral System
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            
            {/* Referral Code Display */}
            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 border border-green-200">
              <div className="text-sm text-gray-600 mb-1">Your Referral Code</div>
              <div className="text-2xl font-bold text-green-700 mb-2">{referralData.code}</div>
              <div className="bg-white rounded p-2 text-sm font-mono break-all border">
                {referralData.link}
              </div>
              <div className="flex items-center gap-2 mt-3">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => copyToClipboard(referralData.link, 'referral')}
                  className="flex items-center gap-1"
                >
                  {copiedLink === 'referral' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  {copiedLink === 'referral' ? 'Copied!' : 'Copy Link'}
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => downloadQRCode(referralData.link, 'referral-qr')}
                  className="flex items-center gap-1"
                >
                  <QrCode className="h-3 w-3" />
                  QR Code
                </Button>
              </div>
            </div>

            {/* Referral Stats */}
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-700">{referralData.totalReferrals}</div>
                <div className="text-xs text-blue-600">Total Referrals</div>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-700">{referralData.activeReferrals}</div>
                <div className="text-xs text-green-600">Active Users</div>
              </div>
              <div className="text-center p-3 bg-yellow-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-700">${referralData.commissionEarned}</div>
                <div className="text-xs text-yellow-600">Commission</div>
              </div>
            </div>

            {/* Custom Referral Code Generator */}
            <div className="border-t pt-4">
              <div className="text-sm font-medium text-gray-700 mb-2">Create Custom Code</div>
              <div className="flex gap-2">
                <Input
                  placeholder="Enter custom code"
                  value={customReferralCode}
                  onChange={(e) => setCustomReferralCode(e.target.value)}
                  className="flex-1"
                />
                <Button 
                  size="sm"
                  disabled={!customReferralCode.trim()}
                  className="flex items-center gap-1"
                >
                  <RefreshCw className="h-3 w-3" />
                  Generate
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* One-Click Social Media Sharing */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Share2 className="h-5 w-5 text-purple-600" />
            One-Click Social Media Sharing
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {socialPlatforms.map((platform) => {
              const IconComponent = platform.icon;
              return (
                <button
                  key={platform.name}
                  onClick={() => shareToSocial(platform.name, affiliateLinks[0].url)}
                  className={`flex flex-col items-center p-4 rounded-lg border-2 transition-all duration-200 hover:shadow-md ${platform.bgColor} ${platform.borderColor} hover:scale-105`}
                >
                  <IconComponent className={`h-8 w-8 ${platform.color} mb-2`} />
                  <div className="text-sm font-medium text-gray-900">{platform.name}</div>
                  <div className="text-xs text-gray-500">{platform.shares} shares</div>
                </button>
              );
            })}
          </div>
          
          {/* Bulk Share Options */}
          <div className="mt-6 pt-6 border-t">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-gray-900">Bulk Share Options</h4>
                <p className="text-sm text-gray-600">Share to multiple platforms at once</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Smartphone className="h-4 w-4 mr-1" />
                  Share to Mobile Apps
                </Button>
                <Button size="sm">
                  <Share2 className="h-4 w-4 mr-1" />
                  Share to All Platforms
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LinkManagementSection;
