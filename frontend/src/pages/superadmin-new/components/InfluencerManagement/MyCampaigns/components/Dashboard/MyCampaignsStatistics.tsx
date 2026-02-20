import React from 'react';
import { MyCampaignsStats } from '../../types';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../../../ui/card';
import { Badge } from '../../../../../../ui/badge';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Target, 
  Users, 
  Calendar,
  Activity,
  Award,
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react';

interface MyCampaignsStatisticsProps {
  stats: MyCampaignsStats | null;
  loading?: boolean;
}

export const MyCampaignsStatistics: React.FC<MyCampaignsStatisticsProps> = ({
  stats,
  loading = false
}) => {
  // Loading State
  if (loading || !stats) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[...Array(8)].map((_, index) => (
          <Card key={index} className="animate-pulse">
            <CardHeader className="pb-2">
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            </CardHeader>
            <CardContent>
              <div className="h-8 bg-gray-200 rounded w-1/2 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-2/3"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  // Primary Statistics Cards
  const primaryStats = [
    {
      title: "Total Campaigns",
      value: stats.totalCampaigns,
      icon: Target,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      description: `${stats.activeCampaigns} active`
    },
    {
      title: "Total Earnings",
      value: `$${stats.totalEarnings.toFixed(2)}`,
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-50",
      description: `$${stats.thisMonthEarnings.toFixed(2)} this month`
    },
    {
      title: "Total Clicks",
      value: stats.totalClicks.toLocaleString(),
      icon: Activity,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      description: `${stats.averageConversionRate.toFixed(2)}% conversion rate`
    },
    {
      title: "Total Conversions",
      value: stats.totalConversions.toLocaleString(),
      icon: TrendingUp,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      description: `${stats.topPerformingCategory} performing best`
    }
  ];

  // Secondary Statistics Cards
  const secondaryStats = [
    {
      title: "Active Campaigns",
      value: stats.activeCampaigns,
      icon: CheckCircle,
      color: "text-green-500",
      bgColor: "bg-green-50"
    },
    {
      title: "Pending Applications",
      value: stats.pendingApplications,
      icon: Clock,
      color: "text-yellow-500",
      bgColor: "bg-yellow-50"
    },
    {
      title: "Completed Campaigns",
      value: stats.completedCampaigns,
      icon: Award,
      color: "text-blue-500",
      bgColor: "bg-blue-50"
    },
    {
      title: "Pending Earnings",
      value: `$${stats.pendingEarnings.toFixed(2)}`,
      icon: DollarSign,
      color: "text-amber-500",
      bgColor: "bg-amber-50"
    }
  ];

  const StatCard: React.FC<{
    title: string;
    value: string | number;
    icon: React.ElementType;
    color: string;
    bgColor: string;
    description?: string;
    size?: 'large' | 'small';
  }> = ({ title, value, icon: Icon, color, bgColor, description, size = 'large' }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className={`pb-2 ${size === 'small' ? 'pb-1' : ''}`}>
        <CardTitle className={`flex items-center gap-2 ${size === 'small' ? 'text-sm' : 'text-base'}`}>
          <div className={`p-2 rounded-lg ${bgColor}`}>
            <Icon className={`h-4 w-4 ${color}`} />
          </div>
          <span className="text-gray-600 font-medium">{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className={size === 'small' ? 'pt-0' : ''}>
        <div className={`font-bold ${size === 'small' ? 'text-lg' : 'text-2xl'} text-gray-900 mb-1`}>
          {value}
        </div>
        {description && (
          <p className={`text-gray-500 ${size === 'small' ? 'text-xs' : 'text-sm'}`}>
            {description}
          </p>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-4">
      {/* Primary Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {primaryStats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Secondary Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {secondaryStats.map((stat, index) => (
          <StatCard key={index} {...stat} size="small" />
        ))}
      </div>

      {/* Insights Section */}
      {stats.insights && stats.insights.length > 0 && (
        <Card className="mt-4">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-blue-600" />
              Insights & Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {stats.insights.map((insight, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50">
                  <div className={`p-1 rounded-full ${
                    insight.type === 'positive' 
                      ? 'bg-green-100' 
                      : insight.type === 'negative'
                      ? 'bg-red-100'
                      : 'bg-blue-100'
                  }`}>
                    {insight.type === 'positive' ? (
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    ) : insight.type === 'negative' ? (
                      <TrendingDown className="h-4 w-4 text-red-600" />
                    ) : (
                      <AlertCircle className="h-4 w-4 text-blue-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-gray-900">{insight.title}</h4>
                      {insight.trend && (
                        <Badge variant={insight.type === 'positive' ? 'default' : 'secondary'}>
                          {insight.trend > 0 ? '+' : ''}{insight.trend}%
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{insight.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
