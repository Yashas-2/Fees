import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Users, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Ban, 
  Award, 
  Eye, 
  DollarSign,
  TrendingUp,
  Star
} from "lucide-react";
import { getInfluencerStats, InfluencerProfile } from "../dummyInfluencerData";

interface ProfileStatisticsProps {
  influencers?: InfluencerProfile[];
  loading?: boolean;
}

const ProfileStatistics: React.FC<ProfileStatisticsProps> = ({ 
  influencers = [], 
  loading = false 
}) => {
  // Calculate statistics from actual data
  const stats = getInfluencerStats(influencers);

  const statisticsCards = [
    {
      title: "Total Influencers",
      value: stats.total,
      icon: <Users className="h-6 w-6" />,
      color: "bg-blue-100 text-blue-600",
      trend: "+15% this month"
    },
    {
      title: "Active Profiles",
      value: stats.active,
      icon: <CheckCircle className="h-6 w-6" />,
      color: "bg-green-100 text-green-600",
      trend: `${stats.total > 0 ? Math.round((stats.active / stats.total) * 100) : 0}% of total`
    },
    {
      title: "Pending Approval",
      value: stats.pending,
      icon: <Clock className="h-6 w-6" />,
      color: "bg-orange-100 text-orange-600",
      trend: "Awaiting verification"
    },
    {
      title: "Verified Profiles",
      value: stats.verified,
      icon: <Award className="h-6 w-6" />,
      color: "bg-purple-100 text-purple-600",
      trend: `${stats.total > 0 ? Math.round((stats.verified / stats.total) * 100) : 0}% verified`
    },
    {
      title: "Total Reach",
      value: stats.totalReach,
      icon: <Eye className="h-6 w-6" />,
      color: "bg-pink-100 text-pink-600",
      trend: `${stats.avgReach.toLocaleString()} avg per influencer`,
      format: "number"
    },
    {
      title: "Total Earnings",
      value: stats.totalEarnings,
      icon: <DollarSign className="h-6 w-6" />,
      color: "bg-yellow-100 text-yellow-600",
      trend: `$${stats.avgEarnings.toLocaleString()} avg per influencer`,
      format: "currency"
    },
    {
      title: "Active Campaigns",
      value: stats.totalCampaigns,
      icon: <TrendingUp className="h-6 w-6" />,
      color: "bg-indigo-100 text-indigo-600",
      trend: `${stats.avgCampaigns} avg per influencer`
    },
    {
      title: "Pro Influencers",
      value: stats.pros,
      icon: <Star className="h-6 w-6" />,
      color: "bg-emerald-100 text-emerald-600",
      trend: `${stats.intermediate} intermediate, ${stats.beginners} beginners`
    }
  ];

  const formatValue = (value: number, format?: string) => {
    if (format === "currency") {
      return `$${value.toLocaleString()}`;
    }
    if (format === "number" && value >= 1000000) {
      return `${(value / 1000000).toFixed(1)}M`;
    }
    if (format === "number" && value >= 1000) {
      return `${(value / 1000).toFixed(1)}K`;
    }
    return value.toLocaleString();
  };

  if (loading) {
    return (
      <div className="overflow-x-auto pb-4">
        <div className="flex gap-6 min-w-fit">
          {[1,2,3,4,5,6,7,8].map((i) => (
            <Card key={i} className="min-w-[280px] flex-shrink-0">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-lg animate-pulse" />
                  <div>
                    <div className="h-8 w-16 bg-gray-200 rounded animate-pulse mb-2" />
                    <div className="h-4 w-24 bg-gray-200 rounded animate-pulse" />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="h-3 w-32 bg-gray-200 rounded animate-pulse" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto pb-4">
      <div className="flex gap-6 min-w-fit">
        {statisticsCards.map((card, index) => (
          <Card key={index} className="min-w-[280px] flex-shrink-0 hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-lg ${card.color}`}>
                  {card.icon}
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">
                    {formatValue(card.value, card.format)}
                  </div>
                  <div className="text-sm font-medium text-gray-600">
                    {card.title}
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <div className="text-xs text-gray-500">
                  {card.trend}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Overview - Same as Business Model */}
      <Card className="mt-6">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            Quick Overview
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="p-3 bg-green-50 rounded-lg">
              <div className="font-medium text-green-800">Platform Health</div>
              <div className="text-green-600">
                {stats.total > 0 && stats.active / stats.total >= 0.8 ? "Excellent" :
                 stats.total > 0 && stats.active / stats.total >= 0.6 ? "Good" : "Needs Attention"}
                ({stats.total > 0 ? Math.round((stats.active / stats.total) * 100) : 0}% active)
              </div>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="font-medium text-blue-800">Top Experience Level</div>
              <div className="text-blue-600">
                {stats.pros >= stats.intermediate && stats.pros >= stats.beginners ? "Professional" :
                 stats.intermediate >= stats.beginners ? "Intermediate" : "Beginner"}
                ({Math.max(stats.pros, stats.intermediate, stats.beginners)} influencers)
              </div>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <div className="font-medium text-purple-800">Verification Rate</div>
              <div className="text-purple-600">
                {stats.total > 0 && stats.verified / stats.total >= 0.8 ? "High" :
                 stats.total > 0 && stats.verified / stats.total >= 0.5 ? "Moderate" : "Low"}
                ({stats.total > 0 ? Math.round((stats.verified / stats.total) * 100) : 0}% verified)
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProfileStatistics;
