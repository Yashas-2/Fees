import React, { useState } from 'react';
import { MyCampaign } from '../../../types';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../../../../ui/card';
import { Button } from '../../../../../../../ui/button';
import { Badge } from '../../../../../../../ui/badge';
import { Progress } from '../../../../../../../ui/progress';
import { 
  Upload, 
  Download, 
  Eye, 
  FileText, 
  Image,
  Video,
  Star,
  TrendingUp,
  BarChart3,
  Share2,
  ThumbsUp,
  MessageCircle,
  BookmarkPlus,
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle,
  ExternalLink,
  Archive,
  Filter,
  Search
} from 'lucide-react';

interface ContentSubmissionsSectionProps {
  campaign: MyCampaign;
  onUpdate: (campaign: MyCampaign) => void;
}

export const ContentSubmissionsSection: React.FC<ContentSubmissionsSectionProps> = ({
  campaign,
  onUpdate
}) => {
  const [selectedContent, setSelectedContent] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Submitted content with performance metrics
  const submittedContent = [
    {
      id: 'content1',
      title: 'Summer Collection Launch Post',
      type: 'Instagram Post',
      status: 'approved',
      submissionDate: '2025-06-15',
      approvalDate: '2025-06-16',
      platform: 'Instagram',
      url: 'https://instagram.com/p/example1',
      thumbnail: 'post-thumbnail-1.jpg',
      description: 'Introducing the vibrant summer collection with sustainable fabrics',
      performance: {
        views: 45230,
        likes: 3420,
        comments: 156,
        shares: 89,
        saves: 234,
        clicks: 1250,
        conversionRate: 8.5,
        revenue: 2840
      },
      hashtags: ['#StyleHubSummer', '#SustainableFashion', '#SummerVibes'],
      engagementRate: 12.8
    },
    {
      id: 'content2',
      title: 'Sustainable Fashion Story Series',
      type: 'Instagram Stories',
      status: 'approved',
      submissionDate: '2025-06-20',
      approvalDate: '2025-06-20',
      platform: 'Instagram',
      url: 'https://instagram.com/stories/example2',
      thumbnail: 'story-thumbnail-1.jpg',
      description: '5-part story series showcasing eco-friendly materials',
      performance: {
        views: 28450,
        likes: 2150,
        comments: 45,
        shares: 67,
        saves: 123,
        clicks: 890,
        conversionRate: 11.2,
        revenue: 1890
      },
      hashtags: ['#StyleHubSummer', '#EcoFashion'],
      engagementRate: 15.2
    },
    {
      id: 'content3',
      title: 'TikTok Dance Challenge',
      type: 'TikTok Video',
      status: 'approved',
      submissionDate: '2025-07-05',
      approvalDate: '2025-07-06',
      platform: 'TikTok',
      url: 'https://tiktok.com/@example/video3',
      thumbnail: 'tiktok-thumbnail-1.jpg',
      description: 'Fun dance challenge featuring summer outfits',
      performance: {
        views: 125000,
        likes: 8920,
        comments: 456,
        shares: 234,
        saves: 567,
        clicks: 3400,
        conversionRate: 6.8,
        revenue: 4560
      },
      hashtags: ['#StyleHubChallenge', '#SummerFashion', '#DanceChallenge'],
      engagementRate: 18.5
    },
    {
      id: 'content4',
      title: 'Product Review Video',
      type: 'YouTube Video',
      status: 'pending',
      submissionDate: '2025-08-20',
      approvalDate: null,
      platform: 'YouTube',
      url: 'https://youtube.com/watch?v=example4',
      thumbnail: 'youtube-thumbnail-1.jpg',
      description: 'Detailed review of 5 bestselling summer pieces',
      performance: {
        views: 0,
        likes: 0,
        comments: 0,
        shares: 0,
        saves: 0,
        clicks: 0,
        conversionRate: 0,
        revenue: 0
      },
      hashtags: ['#StyleHubReview', '#SummerCollection'],
      engagementRate: 0
    },
    {
      id: 'content5',
      title: 'Behind the Scenes Reel',
      type: 'Instagram Reel',
      status: 'revision-needed',
      submissionDate: '2025-08-18',
      approvalDate: null,
      platform: 'Instagram',
      url: 'https://instagram.com/reel/example5',
      thumbnail: 'reel-thumbnail-1.jpg',
      description: 'Behind the scenes of photoshoot preparation',
      performance: {
        views: 0,
        likes: 0,
        comments: 0,
        shares: 0,
        saves: 0,
        clicks: 0,
        conversionRate: 0,
        revenue: 0
      },
      hashtags: ['#StyleHubBTS', '#BehindTheScenes'],
      engagementRate: 0,
      feedback: 'Please add more brand messaging and include the summer collection hashtag.'
    }
  ];

  // Brand assets available for download
  const brandAssets = [
    {
      id: 'asset1',
      name: 'Brand Logo Pack',
      type: 'logos',
      format: 'PNG, SVG',
      size: '2.4 MB',
      downloads: 3,
      description: 'High-resolution brand logos in various formats',
      lastUpdated: '2025-06-01'
    },
    {
      id: 'asset2',
      name: 'Product Photos - Summer Collection',
      type: 'images',
      format: 'JPG',
      size: '45.8 MB',
      downloads: 8,
      description: 'Professional product photography for summer collection',
      lastUpdated: '2025-06-05'
    },
    {
      id: 'asset3',
      name: 'Brand Color Palette',
      type: 'guidelines',
      format: 'PDF',
      size: '1.2 MB',
      downloads: 2,
      description: 'Official brand colors and usage guidelines',
      lastUpdated: '2025-06-01'
    },
    {
      id: 'asset4',
      name: 'Content Templates',
      type: 'templates',
      format: 'PSD, AI',
      size: '12.7 MB',
      downloads: 5,
      description: 'Instagram post and story templates',
      lastUpdated: '2025-06-10'
    },
    {
      id: 'asset5',
      name: 'Product Videos',
      type: 'videos',
      format: 'MP4',
      size: '156.3 MB',
      downloads: 1,
      description: 'Product showcase videos for social media',
      lastUpdated: '2025-06-15'
    },
    {
      id: 'asset6',
      name: 'Hashtag Guidelines',
      type: 'guidelines',
      format: 'PDF',
      size: '0.8 MB',
      downloads: 4,
      description: 'Recommended hashtags and usage instructions',
      lastUpdated: '2025-06-01'
    }
  ];

  // Performance insights aggregated across all content
  const performanceInsights = {
    totalViews: 198680,
    totalClicks: 5540,
    totalRevenue: 9290,
    averageEngagement: 15.5,
    topPerformingType: 'TikTok Video',
    bestTimeToPost: '6-8 PM',
    topHashtags: ['#StyleHubSummer', '#SustainableFashion', '#SummerVibes'],
    audienceDemographics: {
      ageGroups: [
        { range: '18-24', percentage: 45 },
        { range: '25-34', percentage: 35 },
        { range: '35-44', percentage: 15 },
        { range: '45+', percentage: 5 }
      ],
      genders: [
        { type: 'Female', percentage: 78 },
        { type: 'Male', percentage: 20 },
        { type: 'Other', percentage: 2 }
      ]
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800 border-green-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'revision-needed': return 'bg-red-100 text-red-800 border-red-200';
      case 'draft': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return CheckCircle;
      case 'pending': return Clock;
      case 'revision-needed': return AlertCircle;
      case 'draft': return FileText;
      default: return Clock;
    }
  };

  const getAssetIcon = (type: string) => {
    switch (type) {
      case 'images': return Image;
      case 'videos': return Video;
      case 'logos': return Star;
      case 'templates': return FileText;
      case 'guidelines': return BookmarkPlus;
      default: return FileText;
    }
  };

  const filteredContent = submittedContent.filter(content => {
    const matchesFilter = filter === 'all' || content.status === filter;
    const matchesSearch = content.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         content.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6">
      
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Upload className="h-6 w-6 text-green-600" />
            Content & Submissions
          </h2>
          <p className="text-gray-600 mt-1">
            Manage content submissions, download assets, and track performance
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Archive className="h-4 w-4 mr-1" />
            Archive
          </Button>
          <Button size="sm">
            <Upload className="h-4 w-4 mr-1" />
            Upload Content
          </Button>
        </div>
      </div>

      {/* Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Views</p>
                <p className="text-2xl font-bold text-gray-900">
                  {performanceInsights.totalViews.toLocaleString()}
                </p>
              </div>
              <Eye className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Clicks</p>
                <p className="text-2xl font-bold text-gray-900">
                  {performanceInsights.totalClicks.toLocaleString()}
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-900">
                  ${performanceInsights.totalRevenue.toLocaleString()}
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg. Engagement</p>
                <p className="text-2xl font-bold text-gray-900">
                  {performanceInsights.averageEngagement}%
                </p>
              </div>
              <ThumbsUp className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Content Submissions */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-blue-600" />
                  Submitted Content
                </CardTitle>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search content..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="all">All Status</option>
                    <option value="approved">Approved</option>
                    <option value="pending">Pending</option>
                    <option value="revision-needed">Needs Revision</option>
                  </select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredContent.map((content) => {
                  const StatusIcon = getStatusIcon(content.status);
                  const isSelected = selectedContent === content.id;
                  
                  return (
                    <div 
                      key={content.id}
                      className={`border rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                        isSelected ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedContent(isSelected ? null : content.id)}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-start gap-3 flex-1">
                          <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                            {content.type.includes('Video') ? (
                              <Video className="h-6 w-6 text-gray-600" />
                            ) : (
                              <Image className="h-6 w-6 text-gray-600" />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-semibold text-gray-900">{content.title}</h4>
                              <Badge className={getStatusColor(content.status)}>
                                <StatusIcon className="h-3 w-3 mr-1" />
                                {content.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{content.description}</p>
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                              <span>{content.platform}</span>
                              <span>Submitted: {new Date(content.submissionDate).toLocaleDateString()}</span>
                              {content.approvalDate && (
                                <span>Approved: {new Date(content.approvalDate).toLocaleDateString()}</span>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {content.url && (
                            <Button variant="outline" size="sm">
                              <ExternalLink className="h-4 w-4" />
                            </Button>
                          )}
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      {isSelected && content.status === 'approved' && (
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <h5 className="font-medium text-gray-900 mb-3">Performance Metrics</h5>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="text-center p-3 bg-white rounded border">
                              <div className="text-lg font-bold text-blue-600">
                                {content.performance.views.toLocaleString()}
                              </div>
                              <div className="text-xs text-gray-600">Views</div>
                            </div>
                            <div className="text-center p-3 bg-white rounded border">
                              <div className="text-lg font-bold text-green-600">
                                {content.performance.clicks.toLocaleString()}
                              </div>
                              <div className="text-xs text-gray-600">Clicks</div>
                            </div>
                            <div className="text-center p-3 bg-white rounded border">
                              <div className="text-lg font-bold text-purple-600">
                                {content.engagementRate}%
                              </div>
                              <div className="text-xs text-gray-600">Engagement</div>
                            </div>
                            <div className="text-center p-3 bg-white rounded border">
                              <div className="text-lg font-bold text-orange-600">
                                ${content.performance.revenue.toLocaleString()}
                              </div>
                              <div className="text-xs text-gray-600">Revenue</div>
                            </div>
                          </div>
                        </div>
                      )}

                      {isSelected && content.status === 'revision-needed' && content.feedback && (
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <h5 className="font-medium text-red-800 mb-2">Revision Feedback</h5>
                          <p className="text-sm text-red-700 bg-red-50 p-3 rounded border border-red-200">
                            {content.feedback}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Brand Assets */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="h-5 w-5 text-green-600" />
              Brand Assets
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {brandAssets.map((asset) => {
                const AssetIcon = getAssetIcon(asset.type);
                
                return (
                  <div key={asset.id} className="border border-gray-200 rounded-lg p-3 hover:border-gray-300 transition-colors">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-gray-100 rounded-lg">
                        <AssetIcon className="h-4 w-4 text-gray-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-900 text-sm truncate">
                          {asset.name}
                        </h4>
                        <p className="text-xs text-gray-600 mt-1">
                          {asset.description}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="text-xs text-gray-500">
                            {asset.format} • {asset.size}
                          </div>
                          <div className="text-xs text-gray-500">
                            {asset.downloads} downloads
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        Updated: {new Date(asset.lastUpdated).toLocaleDateString()}
                      </span>
                      <Button size="sm" variant="outline">
                        <Download className="h-3 w-3 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-purple-600" />
            Performance Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Top Performance Metrics */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Top Metrics</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <span className="text-sm text-gray-700">Best Performing Type</span>
                  <span className="font-medium text-blue-800">{performanceInsights.topPerformingType}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span className="text-sm text-gray-700">Optimal Post Time</span>
                  <span className="font-medium text-green-800">{performanceInsights.bestTimeToPost}</span>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <span className="text-sm text-gray-700 block mb-2">Top Hashtags</span>
                  <div className="flex flex-wrap gap-1">
                    {performanceInsights.topHashtags.map((hashtag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {hashtag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Audience Demographics - Age */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Age Demographics</h4>
              <div className="space-y-3">
                {performanceInsights.audienceDemographics.ageGroups.map((group, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-700">{group.range}</span>
                      <span className="font-medium">{group.percentage}%</span>
                    </div>
                    <Progress value={group.percentage} className="h-2" />
                  </div>
                ))}
              </div>
            </div>

            {/* Audience Demographics - Gender */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Gender Demographics</h4>
              <div className="space-y-3">
                {performanceInsights.audienceDemographics.genders.map((gender, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-700">{gender.type}</span>
                      <span className="font-medium">{gender.percentage}%</span>
                    </div>
                    <Progress value={gender.percentage} className="h-2" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ContentSubmissionsSection;
