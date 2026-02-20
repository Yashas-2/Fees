import React from "react";
import { Campaign } from "./dummyCampaignData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Eye,
  Calendar,
  Users,
  DollarSign,
  MapPin,
  Clock,
  Star,
  Shield,
  Target,
  TrendingUp
} from "lucide-react";

interface CampaignCardProps {
  campaign: Campaign;
  onView: (campaign: Campaign) => void;
}

const CampaignCard: React.FC<CampaignCardProps> = ({ campaign, onView }) => {
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800 border-green-200";
      case "Draft":
        return "bg-gray-100 text-gray-800 border-gray-200";
      case "Full":
        return "bg-red-100 text-red-800 border-red-200";
      case "Completed":
        return "bg-blue-100 text-blue-800 border-blue-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-800";
      case "Medium":
        return "bg-yellow-100 text-yellow-800";
      case "Low":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getApplicationProgress = () => {
    const percentage = (campaign.applications.current / campaign.applications.max) * 100;
    return Math.min(percentage, 100);
  };

  const daysUntilStart = () => {
    const start = new Date(campaign.duration.startDate);
    const now = new Date();
    const diffTime = start.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const isUrgent = daysUntilStart() <= 7 && daysUntilStart() > 0;
  const hasStarted = daysUntilStart() <= 0;

  return (
    <div className="bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-all duration-200 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="text-2xl">{campaign.brand.logo}</div>
            <div>
              <h3 className="font-semibold text-gray-900 text-sm leading-tight">
                {campaign.title}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-sm text-gray-600">{campaign.brand.name}</span>
                {campaign.brand.verified && (
                  <Shield className="h-3 w-3 text-blue-500" />
                )}
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-1 items-end">
            <Badge className={getStatusColor(campaign.status)} variant="outline">
              {campaign.status}
            </Badge>
            <Badge className={getPriorityColor(campaign.priority)} variant="outline">
              {campaign.priority}
            </Badge>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs text-gray-600">
          <div className="flex items-center gap-1">
            <Target className="h-3 w-3" />
            <span>{campaign.category}</span>
          </div>
          <div className="flex items-center gap-1">
            <Badge variant="outline" className="text-xs px-2 py-0">
              {campaign.type}
            </Badge>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Description */}
        <p className="text-sm text-gray-700 line-clamp-2">
          {campaign.description}
        </p>

        {/* Key Info Grid */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <DollarSign className="h-3 w-3 text-green-600" />
              <span className="font-medium text-green-600">
                ${formatNumber(campaign.budget.min)} - ${formatNumber(campaign.budget.max)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-3 w-3 text-purple-600" />
              <span className="text-gray-600">
                {formatNumber(campaign.requirements.minFollowers)}+ followers
              </span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Calendar className="h-3 w-3 text-blue-600" />
              <span className="text-gray-600">{campaign.duration.timeline}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-3 w-3 text-orange-600" />
              <span className="text-gray-600">
                {campaign.requirements.location.slice(0, 2).join(", ")}
                {campaign.requirements.location.length > 2 && ` +${campaign.requirements.location.length - 2}`}
              </span>
            </div>
          </div>
        </div>

        {/* Platforms */}
        <div className="flex flex-wrap gap-1">
          {campaign.requirements.platforms.map((platform, idx) => (
            <Badge key={idx} variant="outline" className="text-xs px-2 py-0 bg-blue-50 text-blue-700 border-blue-200">
              {platform}
            </Badge>
          ))}
        </div>

        {/* Application Progress */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-600">Applications</span>
            <span className="font-medium">
              {campaign.applications.current}/{campaign.applications.max}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <div
              className={`h-1.5 rounded-full transition-all duration-300 ${
                getApplicationProgress() >= 100 
                  ? "bg-red-500" 
                  : getApplicationProgress() >= 80 
                  ? "bg-yellow-500" 
                  : "bg-green-500"
              }`}
              style={{ width: `${getApplicationProgress()}%` }}
            />
          </div>
        </div>

        {/* Timing Alert */}
        {isUrgent && (
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-2 flex items-center gap-2">
            <Clock className="h-3 w-3 text-orange-600" />
            <span className="text-xs text-orange-700 font-medium">
              Starts in {daysUntilStart()} days - Apply soon!
            </span>
          </div>
        )}

        {hasStarted && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-2 flex items-center gap-2">
            <TrendingUp className="h-3 w-3 text-blue-600" />
            <span className="text-xs text-blue-700 font-medium">
              Campaign is live!
            </span>
          </div>
        )}

        {/* Engagement Stats */}
        <div className="flex justify-between items-center pt-2 border-t border-gray-100">
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <Eye className="h-3 w-3" />
              <span>{formatNumber(campaign.engagement.views)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              <span>{campaign.engagement.applications}</span>
            </div>
          </div>
          
          <Button
            onClick={() => onView(campaign)}
            size="sm"
            className="text-xs px-3 py-1 h-7"
            disabled={campaign.status === "Full" || campaign.applications.current >= campaign.applications.max}
          >
            {campaign.status === "Full" ? "Full" : "View & Apply"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CampaignCard;
