import React from "react";
import { Campaign } from "./dummyCampaignData";
import {
  Target,
  TrendingUp,
  Users,
  DollarSign,
  Clock,
  Eye,
  MousePointer,
  Star
} from "lucide-react";

interface CampaignStatisticsProps {
  campaigns: Campaign[];
  loading: boolean;
}

const CampaignStatistics: React.FC<CampaignStatisticsProps> = ({
  campaigns,
  loading
}) => {
  if (loading) {
    return (
      <div className="bg-white p-6 rounded-lg border">
        <div className="flex items-center justify-center h-32">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  // Calculate statistics
  const totalCampaigns = campaigns.length;
  const activeCampaigns = campaigns.filter(c => c.status === "Active").length;
  const totalBudget = campaigns.reduce((sum, c) => sum + c.budget.max, 0);
  const avgBudget = totalCampaigns > 0 ? Math.round(totalBudget / totalCampaigns) : 0;
  const totalApplications = campaigns.reduce((sum, c) => sum + c.applications.current, 0);
  const highPriorityCampaigns = campaigns.filter(c => c.priority === "High").length;
  const totalViews = campaigns.reduce((sum, c) => sum + c.engagement.views, 0);
  const totalClicks = campaigns.reduce((sum, c) => sum + c.engagement.clicks, 0);

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const statistics = [
    {
      title: "Total Campaigns",
      value: totalCampaigns,
      icon: <Target className="h-6 w-6" />,
      color: "bg-blue-100 text-blue-600",
      change: "+12%",
      changeColor: "text-green-600"
    },
    {
      title: "Active Campaigns",
      value: activeCampaigns,
      icon: <TrendingUp className="h-6 w-6" />,
      color: "bg-green-100 text-green-600",
      change: "+8%",
      changeColor: "text-green-600"
    },
    {
      title: "Total Applications",
      value: formatNumber(totalApplications),
      icon: <Users className="h-6 w-6" />,
      color: "bg-purple-100 text-purple-600",
      change: "+15%",
      changeColor: "text-green-600"
    },
    {
      title: "Avg. Budget",
      value: `$${formatNumber(avgBudget)}`,
      icon: <DollarSign className="h-6 w-6" />,
      color: "bg-yellow-100 text-yellow-600",
      change: "+5%",
      changeColor: "text-green-600"
    },
    {
      title: "High Priority",
      value: highPriorityCampaigns,
      icon: <Star className="h-6 w-6" />,
      color: "bg-red-100 text-red-600",
      change: "0%",
      changeColor: "text-gray-500"
    },
    {
      title: "Total Views",
      value: formatNumber(totalViews),
      icon: <Eye className="h-6 w-6" />,
      color: "bg-indigo-100 text-indigo-600",
      change: "+22%",
      changeColor: "text-green-600"
    },
    {
      title: "Total Clicks",
      value: formatNumber(totalClicks),
      icon: <MousePointer className="h-6 w-6" />,
      color: "bg-pink-100 text-pink-600",
      change: "+18%",
      changeColor: "text-green-600"
    },
    {
      title: "Avg. Duration",
      value: "32 days",
      icon: <Clock className="h-6 w-6" />,
      color: "bg-gray-100 text-gray-600",
      change: "+3%",
      changeColor: "text-green-600"
    }
  ];

  return (
    <div className="bg-white p-6 rounded-lg border">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">Campaign Marketplace Overview</h2>
        <p className="text-gray-600">Browse and apply for exciting brand collaboration opportunities</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statistics.map((stat, index) => (
          <div
            key={index}
            className="bg-gray-50 p-4 rounded-lg border hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2 rounded-lg ${stat.color}`}>
                {stat.icon}
              </div>
              <div className={`text-sm font-medium ${stat.changeColor}`}>
                {stat.change}
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.title}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Insights */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
          <h3 className="font-semibold text-blue-900 mb-2">🎯 Hot Categories</h3>
          <div className="space-y-1">
            {Array.from(new Set(campaigns.map(c => c.category)))
              .slice(0, 3)
              .map((category, idx) => (
                <div key={idx} className="flex justify-between text-sm">
                  <span className="text-blue-700">{category}</span>
                  <span className="text-blue-600 font-medium">
                    {campaigns.filter(c => c.category === category && c.status === "Active").length}
                  </span>
                </div>
              ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
          <h3 className="font-semibold text-green-900 mb-2">💰 Budget Ranges</h3>
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-green-700">$100 - $500</span>
              <span className="text-green-600 font-medium">
                {campaigns.filter(c => c.budget.max <= 500).length}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-green-700">$500 - $1500</span>
              <span className="text-green-600 font-medium">
                {campaigns.filter(c => c.budget.max > 500 && c.budget.max <= 1500).length}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-green-700">$1500+</span>
              <span className="text-green-600 font-medium">
                {campaigns.filter(c => c.budget.max > 1500).length}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200">
          <h3 className="font-semibold text-purple-900 mb-2">⚡ Application Status</h3>
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-purple-700">Available Spots</span>
              <span className="text-purple-600 font-medium">
                {campaigns.reduce((sum, c) => sum + (c.applications.max - c.applications.current), 0)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-purple-700">Full Campaigns</span>
              <span className="text-purple-600 font-medium">
                {campaigns.filter(c => c.applications.current >= c.applications.max).length}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-purple-700">Avg. Competition</span>
              <span className="text-purple-600 font-medium">
                {totalCampaigns > 0 ? Math.round(totalApplications / activeCampaigns) : 0} apps
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignStatistics;
