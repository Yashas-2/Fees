import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../../../ui/card';
import { Badge } from '../../../../../../ui/badge';
import { Button } from '../../../../../../ui/button';
import { Input } from '../../../../../../ui/input';
import { Textarea } from '../../../../../../ui/textarea';
import { 
  Copy,
  Link,
  Share2,
  MessageCircle,
  QrCode,
  Check,
  ExternalLink,
  Mail,
  Phone,
  User,
  Calendar,
  TrendingUp,
  Target,
  Eye,
  Heart,
  Users,
  Download,
  Edit3,
  Send
} from 'lucide-react';

interface CampaignReferralSystemProps {
  campaignData: {
    title: string;
    brand: string;
    referralCode: string;
    referralLink: string;
    organizer: {
      name: string;
      email: string;
      phone?: string;
      avatar?: string;
    };
  };
}

export const CampaignReferralSystem: React.FC<CampaignReferralSystemProps> = ({ 
  campaignData 
}) => {
  const [copiedItem, setCopiedItem] = useState<string | null>(null);
  const [selectedMessageTemplate, setSelectedMessageTemplate] = useState('professional');
  const [customMessage, setCustomMessage] = useState('');
  const [isEditingMessage, setIsEditingMessage] = useState(false);
  const [directMessage, setDirectMessage] = useState('');
  const [messageSubject, setMessageSubject] = useState('');

  // Message templates for sharing
  const messageTemplates = {
    professional: `🌟 Excited to share this amazing ${campaignData.brand} campaign! Check out their latest collection and join me in this incredible journey. Use my referral link for exclusive benefits!`,
    casual: `Hey! 👋 Just discovered this awesome ${campaignData.brand} campaign and had to share it with you! Click my link to check it out and get special perks!`,
    enthusiastic: `🔥 OMG! You NEED to see this ${campaignData.brand} campaign! I'm absolutely loving it and I know you will too! Use my special link below! ✨`,
    educational: `📚 Learn about the latest trends with ${campaignData.brand}! I'm partnering with them to bring you exclusive insights and offers. Check it out through my referral link!`,
    custom: customMessage || 'Create your own personalized message...'
  };

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedItem(type);
      setTimeout(() => setCopiedItem(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const shareToSocial = (platform: string) => {
    const message = encodeURIComponent(messageTemplates[selectedMessageTemplate as keyof typeof messageTemplates]);
    const link = encodeURIComponent(campaignData.referralLink);
    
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
        // Instagram doesn't support direct URL sharing, copy to clipboard
        copyToClipboard(`${messageTemplates[selectedMessageTemplate as keyof typeof messageTemplates]} ${campaignData.referralLink}`, 'instagram');
        return;
      default:
        return;
    }
    
    window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  const generateQRCode = () => {
    return `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(campaignData.referralLink)}`;
  };

  const sendDirectMessage = () => {
    // In a real app, this would send to the organizer
    alert(`Message sent to ${campaignData.organizer.name}!\nSubject: ${messageSubject}\nMessage: ${directMessage}`);
    setDirectMessage('');
    setMessageSubject('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      
      {/* Left Column - Referral Tools */}
      <div className="space-y-6">
        
        {/* Referral Link Management */}
        <Card className="shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-t-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Link className="h-5 w-5 text-blue-600" />
                </div>
                <CardTitle className="text-xl text-gray-900">Your Affiliate Link</CardTitle>
              </div>
              <Badge className="bg-blue-500 text-white px-4 py-2 font-mono text-sm">
                {campaignData.referralCode}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            
            {/* Referral Link Input */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-gray-700">Referral Link</label>
              <div className="flex space-x-3">
                <Input
                  value={campaignData.referralLink}
                  readOnly
                  className="flex-1 bg-gray-50 border-gray-200 font-mono text-sm"
                />
                <Button 
                  onClick={() => copyToClipboard(campaignData.referralLink, 'link')}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-6"
                >
                  {copiedItem === 'link' ? (
                    <Check className="h-4 w-4 mr-2" />
                  ) : (
                    <Copy className="h-4 w-4 mr-2" />
                  )}
                  {copiedItem === 'link' ? 'Copied!' : 'Copy'}
                </Button>
              </div>
            </div>

            {/* Referral Code */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-gray-700">Referral Code</label>
              <div className="flex space-x-3">
                <Input
                  value={campaignData.referralCode}
                  readOnly
                  className="flex-1 bg-gray-50 border-gray-200 font-mono text-sm font-bold"
                />
                <Button 
                  variant="outline"
                  onClick={() => copyToClipboard(campaignData.referralCode, 'code')}
                >
                  {copiedItem === 'code' ? (
                    <Check className="h-4 w-4 mr-2" />
                  ) : (
                    <Copy className="h-4 w-4 mr-2" />
                  )}
                  {copiedItem === 'code' ? 'Copied!' : 'Copy'}
                </Button>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex space-x-3 pt-2">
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
                onClick={() => window.open(campaignData.referralLink, '_blank')}
                className="flex-1"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Test Link
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Message Customization */}
        <Card className="shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-t-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Edit3 className="h-5 w-5 text-green-600" />
                </div>
                <CardTitle className="text-xl text-gray-900">Branding Message</CardTitle>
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
          <CardContent className="p-6 space-y-4">
            
            {/* Template Selection */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-gray-700">Message Templates</label>
              <div className="grid grid-cols-2 gap-2">
                {Object.keys(messageTemplates).filter(key => key !== 'custom').map((template) => (
                  <Button
                    key={template}
                    variant={selectedMessageTemplate === template ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedMessageTemplate(template)}
                    className="text-xs capitalize"
                  >
                    {template}
                  </Button>
                ))}
                <Button
                  variant={selectedMessageTemplate === 'custom' ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    setSelectedMessageTemplate('custom');
                    setIsEditingMessage(true);
                  }}
                  className="text-xs col-span-2"
                >
                  Custom Message
                </Button>
              </div>
            </div>

            {/* Message Preview/Edit */}
            {isEditingMessage && selectedMessageTemplate === 'custom' ? (
              <div className="space-y-3">
                <label className="text-sm font-medium text-gray-700">Custom Message</label>
                <Textarea
                  placeholder="Write your personalized sharing message..."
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
              <div className="space-y-3">
                <label className="text-sm font-medium text-gray-700">Preview</label>
                <div className="p-4 bg-gray-50 rounded-lg border-l-4 border-blue-500">
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {messageTemplates[selectedMessageTemplate as keyof typeof messageTemplates]}
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Social Sharing */}
        <Card className="shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-t-lg">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Share2 className="h-5 w-5 text-purple-600" />
              </div>
              <CardTitle className="text-xl text-gray-900">Share & Promote</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 gap-3">
              <Button
                onClick={() => shareToSocial('whatsapp')}
                className="bg-green-500 hover:bg-green-600 text-white h-16 flex flex-col items-center justify-center"
              >
                <span className="text-2xl mb-1">💬</span>
                <span className="text-xs">WhatsApp</span>
              </Button>
              <Button
                onClick={() => shareToSocial('instagram')}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white h-16 flex flex-col items-center justify-center"
              >
                <span className="text-2xl mb-1">📷</span>
                <span className="text-xs">Instagram</span>
              </Button>
              <Button
                onClick={() => shareToSocial('facebook')}
                className="bg-blue-600 hover:bg-blue-700 text-white h-16 flex flex-col items-center justify-center"
              >
                <span className="text-2xl mb-1">📘</span>
                <span className="text-xs">Facebook</span>
              </Button>
              <Button
                onClick={() => shareToSocial('twitter')}
                className="bg-sky-500 hover:bg-sky-600 text-white h-16 flex flex-col items-center justify-center"
              >
                <span className="text-2xl mb-1">🐦</span>
                <span className="text-xs">Twitter</span>
              </Button>
              <Button
                onClick={() => shareToSocial('linkedin')}
                className="bg-blue-800 hover:bg-blue-900 text-white h-16 flex flex-col items-center justify-center"
              >
                <span className="text-2xl mb-1">💼</span>
                <span className="text-xs">LinkedIn</span>
              </Button>
              <Button
                onClick={() => copyToClipboard(`${messageTemplates[selectedMessageTemplate as keyof typeof messageTemplates]} ${campaignData.referralLink}`, 'message')}
                variant="outline"
                className="h-16 flex flex-col items-center justify-center border-2 border-dashed"
              >
                {copiedItem === 'message' ? (
                  <>
                    <Check className="h-6 w-6 mb-1 text-green-600" />
                    <span className="text-xs text-green-600">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-6 w-6 mb-1" />
                    <span className="text-xs">Copy Message</span>
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Column - Communication */}
      <div className="space-y-6">
        
        {/* Organizer Contact */}
        <Card className="shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 rounded-t-lg">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <User className="h-5 w-5 text-orange-600" />
              </div>
              <CardTitle className="text-xl text-gray-900">Campaign Organizer</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            
            {/* Organizer Info */}
            <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">
                  {campaignData.organizer.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">{campaignData.organizer.name}</h4>
                <p className="text-sm text-gray-600">{campaignData.organizer.email}</p>
                {campaignData.organizer.phone && (
                  <p className="text-sm text-gray-600">{campaignData.organizer.phone}</p>
                )}
              </div>
            </div>

            {/* Quick Contact Actions */}
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="flex items-center justify-center"
                onClick={() => window.location.href = `mailto:${campaignData.organizer.email}`}
              >
                <Mail className="h-4 w-4 mr-2" />
                Email
              </Button>
              {campaignData.organizer.phone && (
                <Button
                  variant="outline"
                  className="flex items-center justify-center"
                  onClick={() => window.location.href = `tel:${campaignData.organizer.phone}`}
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Call
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Direct Message */}
        <Card className="shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-t-lg">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-indigo-100 rounded-lg">
                <MessageCircle className="h-5 w-5 text-indigo-600" />
              </div>
              <CardTitle className="text-xl text-gray-900">Send Direct Message</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            
            {/* Message Subject */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Subject</label>
              <Input
                placeholder="Enter message subject..."
                value={messageSubject}
                onChange={(e) => setMessageSubject(e.target.value)}
              />
            </div>

            {/* Message Content */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Message</label>
              <Textarea
                placeholder="Type your message here..."
                value={directMessage}
                onChange={(e) => setDirectMessage(e.target.value)}
                rows={4}
                className="resize-none"
              />
            </div>

            {/* Quick Message Templates */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Quick Templates</label>
              <div className="space-y-1">
                {[
                  "I have a question about the campaign requirements",
                  "I need help with my affiliate link",
                  "Can you provide more marketing materials?",
                  "I want to discuss partnership opportunities"
                ].map((template, index) => (
                  <button
                    key={index}
                    onClick={() => setDirectMessage(template)}
                    className="w-full text-left p-2 text-xs bg-gray-50 hover:bg-gray-100 rounded border text-gray-700 transition-colors"
                  >
                    {template}
                  </button>
                ))}
              </div>
            </div>

            {/* Send Button */}
            <Button
              onClick={sendDirectMessage}
              disabled={!messageSubject.trim() || !directMessage.trim()}
              className="w-full bg-indigo-600 hover:bg-indigo-700"
            >
              <Send className="h-4 w-4 mr-2" />
              Send Message
            </Button>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-gray-50 to-slate-50 rounded-t-lg">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gray-100 rounded-lg">
                <Target className="h-5 w-5 text-gray-600" />
              </div>
              <CardTitle className="text-xl text-gray-900">Quick Actions</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 gap-3">
              <Button variant="outline" className="justify-start">
                <Download className="h-4 w-4 mr-3" />
                Download Campaign Assets
              </Button>
              <Button variant="outline" className="justify-start">
                <TrendingUp className="h-4 w-4 mr-3" />
                View Performance Analytics
              </Button>
              <Button variant="outline" className="justify-start">
                <Calendar className="h-4 w-4 mr-3" />
                Schedule Content
              </Button>
              <Button variant="outline" className="justify-start">
                <Users className="h-4 w-4 mr-3" />
                Invite Other Influencers
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
