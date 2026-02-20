import React, { useState } from 'react';
import { MyCampaign, QuickActionType } from '../../types';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../../../ui/card';
import { Badge } from '../../../../../../ui/badge';
import { Button } from '../../../../../../ui/button';
import { Textarea } from '../../../../../../ui/textarea';
import { Input } from '../../../../../../ui/input';
import { 
  ArrowLeft,
  Edit,
  Save,
  X,
  Calendar,
  DollarSign,
  Target,
  Users,
  Link,
  Image,
  FileText,
  Mail,
  Phone,
  ExternalLink,
  Share2,
  Download,
  BarChart3,
  TrendingUp,
  Eye,
  MapPin,
  Tag,
  Clock
} from 'lucide-react';

interface MyCampaignDetailsProps {
  campaign: MyCampaign;
  onBack: () => void;
  onUpdate: (campaign: MyCampaign) => void;
  onQuickAction?: (action: QuickActionType, campaign: MyCampaign) => void;
}

export const MyCampaignDetails: React.FC<MyCampaignDetailsProps> = ({
  campaign,
  onBack,
  onUpdate,
  onQuickAction
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedCampaign, setEditedCampaign] = useState<MyCampaign>(campaign);

  // Status configuration
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800 border-green-200';
      case 'Pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Paused': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'Completed': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Rejected': return 'bg-red-100 text-red-800 border-red-200';
      case 'Approved': return 'bg-purple-100 text-purple-800 border-purple-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleSave = () => {
    onUpdate(editedCampaign);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedCampaign(campaign);
    setIsEditing(false);
  };

  // Quick Actions for this campaign
  const availableActions = [
    ...(campaign.status === 'Active' || campaign.status === 'Approved' ? [
      { action: 'generate-links' as QuickActionType, label: 'Generate Links', icon: ExternalLink }
    ] : []),
    ...(campaign.status === 'Active' ? [
      { action: 'share' as QuickActionType, label: 'Share Campaign', icon: Share2 }
    ] : []),
    ...(campaign.performance.clicks > 0 ? [
      { action: 'analytics' as QuickActionType, label: 'View Analytics', icon: BarChart3 }
    ] : []),
    ...(campaign.assets.images.length > 0 || campaign.assets.videos.length > 0 ? [
      { action: 'download-assets' as QuickActionType, label: 'Download Assets', icon: Download }
    ] : [])
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Campaigns
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{campaign.title}</h1>
            <p className="text-gray-600">{campaign.brand} • {campaign.category}</p>
          </div>
          <Badge className={getStatusColor(campaign.status)}>
            {campaign.status}
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          {/* Quick Actions */}
          {availableActions.map((actionConfig, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              onClick={() => onQuickAction?.(actionConfig.action, campaign)}
            >
              <actionConfig.icon className="h-4 w-4 mr-1" />
              {actionConfig.label}
            </Button>
          ))}

          {/* Edit Toggle */}
          {isEditing ? (
            <div className="flex gap-2">
              <Button size="sm" onClick={handleSave}>
                <Save className="h-4 w-4 mr-1" />
                Save
              </Button>
              <Button variant="outline" size="sm" onClick={handleCancel}>
                <X className="h-4 w-4 mr-1" />
                Cancel
              </Button>
            </div>
          ) : (
            <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
              <Edit className="h-4 w-4 mr-1" />
              Edit
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content - Left Column */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Campaign Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Campaign Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Campaign Title
                </label>
                {isEditing ? (
                  <Input
                    value={editedCampaign.title}
                    onChange={(e) => setEditedCampaign({
                      ...editedCampaign,
                      title: e.target.value
                    })}
                  />
                ) : (
                  <p className="text-gray-900">{campaign.title}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                {isEditing ? (
                  <Textarea
                    value={editedCampaign.description}
                    onChange={(e) => setEditedCampaign({
                      ...editedCampaign,
                      description: e.target.value
                    })}
                    rows={3}
                  />
                ) : (
                  <p className="text-gray-900">{campaign.description}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Brand
                  </label>
                  <p className="text-gray-900 font-medium">{campaign.brand}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category
                  </label>
                  <div className="flex items-center gap-1">
                    <Tag className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-900">{campaign.category}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Timeline & Requirements */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Timeline & Requirements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Start Date
                  </label>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-500" />
                    <span>{new Date(campaign.timeline.startDate).toLocaleDateString()}</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    End Date
                  </label>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-500" />
                    <span>{new Date(campaign.timeline.endDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Platform Requirements
                </label>
                <div className="flex flex-wrap gap-2">
                  {campaign.requirements.platforms.map((platform, index) => (
                    <Badge key={index} variant="outline">
                      {platform}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Content Types
                </label>
                <div className="flex flex-wrap gap-2">
                  {campaign.requirements.contentType.map((type, index) => (
                    <Badge key={index} variant="outline">
                      {type}
                    </Badge>
                  ))}
                </div>
              </div>

              {campaign.requirements.minFollowers && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Minimum Followers
                  </label>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-gray-500" />
                    <span>{campaign.requirements.minFollowers.toLocaleString()}</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Performance Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Performance Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <Eye className="h-6 w-6 text-blue-600 mx-auto mb-1" />
                  <div className="text-2xl font-bold text-blue-900">
                    {campaign.performance.clicks.toLocaleString()}
                  </div>
                  <div className="text-sm text-blue-600">Clicks</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <Target className="h-6 w-6 text-green-600 mx-auto mb-1" />
                  <div className="text-2xl font-bold text-green-900">
                    {campaign.performance.conversions}
                  </div>
                  <div className="text-sm text-green-600">Conversions</div>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-purple-600 mx-auto mb-1" />
                  <div className="text-2xl font-bold text-purple-900">
                    {campaign.performance.clicks > 0 
                      ? ((campaign.performance.conversions / campaign.performance.clicks) * 100).toFixed(2)
                      : '0.00'}%
                  </div>
                  <div className="text-sm text-purple-600">CVR</div>
                </div>
                <div className="text-center p-3 bg-orange-50 rounded-lg">
                  <Users className="h-6 w-6 text-orange-600 mx-auto mb-1" />
                  <div className="text-2xl font-bold text-orange-900">
                    {campaign.performance.reach.toLocaleString()}
                  </div>
                  <div className="text-sm text-orange-600">Reach</div>
                </div>
              </div>
            </CardContent>
          </Card>

        </div>

        {/* Sidebar - Right Column */}
        <div className="space-y-6">
          
          {/* Earnings Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Earnings Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-3xl font-bold text-green-900">
                  ${campaign.earnings.total.toFixed(2)}
                </div>
                <div className="text-sm text-green-600">Total Earnings</div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Paid</span>
                  <span className="font-medium">${campaign.earnings.paid.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Pending</span>
                  <span className="font-medium text-yellow-600">${campaign.earnings.pending.toFixed(2)}</span>
                </div>
                {campaign.earnings.nextPaymentDate && (
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Next Payment</span>
                    <span className="text-sm">{new Date(campaign.earnings.nextPaymentDate).toLocaleDateString()}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Compensation Details */}
          <Card>
            <CardHeader>
              <CardTitle>Compensation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <span className="text-sm text-gray-600">Type</span>
                <div className="font-medium capitalize">{campaign.compensation.type}</div>
              </div>
              
              {campaign.compensation.amount && (
                <div>
                  <span className="text-sm text-gray-600">Fixed Amount</span>
                  <div className="font-medium">${campaign.compensation.amount}</div>
                </div>
              )}
              
              {campaign.compensation.commissionRate && (
                <div>
                  <span className="text-sm text-gray-600">Commission Rate</span>
                  <div className="font-medium">{campaign.compensation.commissionRate}%</div>
                </div>
              )}

              {campaign.compensation.perks && campaign.compensation.perks.length > 0 && (
                <div>
                  <span className="text-sm text-gray-600">Perks</span>
                  <ul className="mt-1 space-y-1">
                    {campaign.compensation.perks.map((perk, index) => (
                      <li key={index} className="text-sm">• {perk}</li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <span className="text-sm text-gray-600">Brand Manager</span>
                <div className="font-medium">{campaign.contact.brandManager}</div>
              </div>
              
              <div>
                <span className="text-sm text-gray-600">Email</span>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-gray-500" />
                  <a href={`mailto:${campaign.contact.email}`} className="text-blue-600 hover:underline">
                    {campaign.contact.email}
                  </a>
                </div>
              </div>
              
              {campaign.contact.phone && (
                <div>
                  <span className="text-sm text-gray-600">Phone</span>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gray-500" />
                    <a href={`tel:${campaign.contact.phone}`} className="text-blue-600 hover:underline">
                      {campaign.contact.phone}
                    </a>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assets */}
          {(campaign.assets.images.length > 0 || campaign.assets.videos.length > 0 || campaign.assets.documents.length > 0) && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Image className="h-5 w-5" />
                  Campaign Assets
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {campaign.assets.images.length > 0 && (
                  <div>
                    <span className="text-sm text-gray-600">Images ({campaign.assets.images.length})</span>
                    <Button variant="outline" size="sm" className="ml-2">
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                  </div>
                )}
                
                {campaign.assets.videos.length > 0 && (
                  <div>
                    <span className="text-sm text-gray-600">Videos ({campaign.assets.videos.length})</span>
                    <Button variant="outline" size="sm" className="ml-2">
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                  </div>
                )}
                
                {campaign.assets.documents.length > 0 && (
                  <div>
                    <span className="text-sm text-gray-600">Documents ({campaign.assets.documents.length})</span>
                    <Button variant="outline" size="sm" className="ml-2">
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                  </div>
                )}

                {campaign.assets.guidelines && (
                  <div>
                    <span className="text-sm text-gray-600">Guidelines</span>
                    <p className="text-sm mt-1">{campaign.assets.guidelines}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

        </div>
      </div>
    </div>
  );
};
