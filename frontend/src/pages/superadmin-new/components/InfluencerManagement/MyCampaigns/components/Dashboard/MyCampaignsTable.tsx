import React, { useState, useMemo } from 'react';
import { MyCampaign, QuickActionType } from '../../types';
import { Badge } from '../../../../../../ui/badge';
import { Button } from '../../../../../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../../../ui/card';
import { Input } from '../../../../../../ui/input';
import { 
  Eye, 
  ExternalLink, 
  Share2, 
  BarChart3, 
  Download,
  Search,
  Filter,
  Calendar,
  DollarSign
} from 'lucide-react';

interface MyCampaignsTableProps {
  campaigns: MyCampaign[];
  loading?: boolean;
  onViewCampaign: (campaign: MyCampaign) => void;
  onQuickAction?: (action: QuickActionType, campaign: MyCampaign) => void;
}

export const MyCampaignsTable: React.FC<MyCampaignsTableProps> = ({
  campaigns,
  loading = false,
  onViewCampaign,
  onQuickAction
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [sortBy, setSortBy] = useState<'title' | 'status' | 'earnings' | 'performance'>('title');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Status configurations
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

  // Filter and sort campaigns
  const filteredAndSortedCampaigns = useMemo(() => {
    let filtered = campaigns.filter(campaign => {
      const matchesSearch = searchTerm === '' || 
        campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        campaign.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        campaign.category.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === '' || campaign.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });

    // Sort campaigns
    filtered.sort((a, b) => {
      let aValue: string | number;
      let bValue: string | number;

      switch (sortBy) {
        case 'title':
          aValue = a.title;
          bValue = b.title;
          break;
        case 'status':
          aValue = a.status;
          bValue = b.status;
          break;
        case 'earnings':
          aValue = a.earnings.total;
          bValue = b.earnings.total;
          break;
        case 'performance':
          aValue = a.performance.clicks;
          bValue = b.performance.clicks;
          break;
        default:
          aValue = a.title;
          bValue = b.title;
      }

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortOrder === 'asc' 
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      } else {
        return sortOrder === 'asc' 
          ? (aValue as number) - (bValue as number)
          : (bValue as number) - (aValue as number);
      }
    });

    return filtered;
  }, [campaigns, searchTerm, statusFilter, sortBy, sortOrder]);

  // Get available actions for a campaign
  const getActionsForCampaign = (campaign: MyCampaign) => {
    const actions = [];
    
    if (campaign.status === 'Active' || campaign.status === 'Approved') {
      actions.push({ 
        action: 'generate-links' as QuickActionType, 
        label: 'Links', 
        icon: ExternalLink 
      });
    }
    
    if (campaign.status === 'Active') {
      actions.push({ 
        action: 'share' as QuickActionType, 
        label: 'Share', 
        icon: Share2 
      });
    }
    
    if (campaign.performance.clicks > 0) {
      actions.push({ 
        action: 'analytics' as QuickActionType, 
        label: 'Analytics', 
        icon: BarChart3 
      });
    }
    
    if (campaign.assets.images.length > 0 || campaign.assets.videos.length > 0) {
      actions.push({ 
        action: 'download-assets' as QuickActionType, 
        label: 'Assets', 
        icon: Download 
      });
    }

    return actions;
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>My Campaigns</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(3)].map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="h-16 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>My Campaigns</CardTitle>
          <div className="text-sm text-gray-500">
            {filteredAndSortedCampaigns.length} of {campaigns.length} campaigns
          </div>
        </div>
        
        {/* Search and Filters */}
        <div className="flex gap-4 mt-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search campaigns..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md bg-white text-sm"
          >
            <option value="">All Status</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Paused">Paused</option>
            <option value="Completed">Completed</option>
            <option value="Rejected">Rejected</option>
            <option value="Approved">Approved</option>
          </select>

          <select
            value={`${sortBy}-${sortOrder}`}
            onChange={(e) => {
              const [field, order] = e.target.value.split('-');
              setSortBy(field as any);
              setSortOrder(order as any);
            }}
            className="px-3 py-2 border border-gray-300 rounded-md bg-white text-sm"
          >
            <option value="title-asc">Title A-Z</option>
            <option value="title-desc">Title Z-A</option>
            <option value="earnings-desc">Highest Earnings</option>
            <option value="earnings-asc">Lowest Earnings</option>
            <option value="performance-desc">Most Clicks</option>
            <option value="status-asc">Status A-Z</option>
          </select>
        </div>
      </CardHeader>

      <CardContent>
        {filteredAndSortedCampaigns.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-2">
              <Filter className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-1">No campaigns found</h3>
            <p className="text-gray-500">
              {searchTerm || statusFilter 
                ? 'Try adjusting your search or filters'
                : 'You haven\'t joined any campaigns yet'
              }
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredAndSortedCampaigns.map((campaign) => (
              <div
                key={campaign.id}
                className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow bg-white"
              >
                <div className="flex items-start justify-between">
                  {/* Campaign Info */}
                  <div className="flex-1">
                    <div className="flex items-start gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {campaign.title}
                          </h3>
                          <Badge className={getStatusColor(campaign.status)}>
                            {campaign.status}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center gap-6 text-sm text-gray-600 mb-3">
                          <span className="font-medium">{campaign.brand}</span>
                          <span>{campaign.category}</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(campaign.timeline.startDate).toLocaleDateString()} - {new Date(campaign.timeline.endDate).toLocaleDateString()}
                          </span>
                        </div>

                        {/* Performance Metrics */}
                        <div className="grid grid-cols-4 gap-4 py-3 px-4 bg-gray-50 rounded-lg">
                          <div>
                            <div className="text-xs text-gray-500 uppercase tracking-wide">Clicks</div>
                            <div className="text-sm font-semibold">{campaign.performance.clicks.toLocaleString()}</div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-500 uppercase tracking-wide">Conversions</div>
                            <div className="text-sm font-semibold">{campaign.performance.conversions}</div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-500 uppercase tracking-wide">CVR</div>
                            <div className="text-sm font-semibold">
                              {campaign.performance.clicks > 0 
                                ? ((campaign.performance.conversions / campaign.performance.clicks) * 100).toFixed(2)
                                : '0.00'}%
                            </div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-500 uppercase tracking-wide">Earnings</div>
                            <div className="text-sm font-semibold text-green-600">
                              ${campaign.earnings.total.toFixed(2)}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 ml-4">
                    <Button
                      variant="default"
                      size="sm"
                      onClick={() => onViewCampaign(campaign)}
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      View Details
                    </Button>

                    {getActionsForCampaign(campaign).map((actionConfig, index) => (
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
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
