import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Edit,
  Trash2,
  Eye,
  Copy,
  Star,
  Users,
  DollarSign,
  Calendar,
  MapPin,
  CheckCircle,
  XCircle,
  Clock,
  Ban,
  Instagram,
  Youtube,
  Twitter,
  Globe
} from "lucide-react";
import { InfluencerProfile } from "../dummyInfluencerData";

interface ProfileCardProps {
  influencer: InfluencerProfile;
  onEdit: () => void;
  onDelete: () => void;
  onView: () => void;
  onClone?: () => void;
}

const ProfileCard: React.FC<ProfileCardProps> = ({
  influencer,
  onEdit,
  onDelete,
  onView,
  onClone
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800";
      case "Inactive":
        return "bg-gray-100 text-gray-800";
      case "Pending":
        return "bg-orange-100 text-orange-800";
      case "Suspended":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getVerificationColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-800";
      case "Pending":
        return "bg-orange-100 text-orange-800";
      case "Rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getExperienceColor = (experience: string) => {
    switch (experience) {
      case "Pro":
        return "bg-purple-100 text-purple-800";
      case "Intermediate":
        return "bg-blue-100 text-blue-800";
      case "Beginner":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getSocialIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case "instagram":
        return <Instagram className="h-4 w-4" />;
      case "youtube":
        return <Youtube className="h-4 w-4" />;
      case "twitter":
        return <Twitter className="h-4 w-4" />;
      default:
        return <Globe className="h-4 w-4" />;
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <Card className="h-full hover:shadow-lg transition-shadow duration-200">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            {influencer.profilePhoto ? (
              <img
                src={influencer.profilePhoto}
                alt={influencer.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
                onError={(e) => {
                  e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4IiByeD0iMjQiIGZpbGw9IiNGM0Y0RjYiLz4KPGF0aCBkPSJNMjQgMjhDMjguNDE4MyAyOCAzMiAyNC40MTgzIDMyIDIwQzMyIDE1LjU4MTcgMjguNDE4MyAxMiAyNCAxMkMxOS41ODE3IDEyIDE2IDE1LjU4MTcgMTYgMjBDMTYgMjQuNDE4MyAxOS41ODE3IDI4IDI0IDI4WiIgZmlsbD0iIzlDQTNBRiIvPgo8cGF0aCBkPSJNOCAzNkM4IDMxLjU4MTcgMTEuNTgxNyAyOCAxNiAyOEgzMkMzNi40MTgzIDI4IDQwIDMxLjU4MTcgNDAgMzZWNDhIOFYzNloiIGZpbGw9IiM5Q0EzQUYiLz4KPC9zdmc+Cg==';
                }}
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gray-200 border-2 border-gray-300 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 10C12.2091 10 14 8.20914 14 6C14 3.79086 12.2091 2 10 2C7.79086 2 6 3.79086 6 6C6 8.20914 7.79086 10 10 10Z" fill="#9CA3AF"/>
                  <path d="M2 18C2 14.6863 4.68629 12 8 12H12C15.3137 12 18 14.6863 18 18V20H2V18Z" fill="#9CA3AF"/>
                </svg>
              </div>
            )}
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">{influencer.name}</h3>
              <p className="text-sm text-gray-500">{influencer.email}</p>
            </div>
          </div>
          <div className="flex flex-col gap-1 items-end">
            <Badge className={getStatusColor(influencer.status)}>
              {influencer.status}
            </Badge>
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 text-yellow-500 fill-current" />
              <span className="text-xs text-gray-600">{influencer.rating}</span>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Location & Experience */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1 text-gray-600">
            <MapPin className="h-4 w-4" />
            <span>{influencer.city}, {influencer.country}</span>
          </div>
          <Badge className={getExperienceColor(influencer.experience)}>
            {influencer.experience}
          </Badge>
        </div>

        {/* Bio */}
        <p className="text-sm text-gray-700 line-clamp-2" title={influencer.bio}>
          {influencer.bio}
        </p>

        {/* Categories */}
        <div className="flex flex-wrap gap-1">
          {influencer.categories.slice(0, 3).map((category, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {category}
            </Badge>
          ))}
          {influencer.categories.length > 3 && (
            <Badge variant="outline" className="text-xs bg-gray-100">
              +{influencer.categories.length - 3}
            </Badge>
          )}
        </div>

        {/* Social Links */}
        <div className="flex gap-2">
          {influencer.socialLinks.slice(0, 4).map((link, index) => (
            <div
              key={index}
              className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded text-xs"
              title={`${link.platform}: ${formatNumber(link.followerCount || 0)} followers`}
            >
              {getSocialIcon(link.platform)}
              <span className="font-medium">{formatNumber(link.followerCount || 0)}</span>
            </div>
          ))}
          {influencer.socialLinks.length > 4 && (
            <div className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded text-xs">
              <span>+{influencer.socialLinks.length - 4}</span>
            </div>
          )}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="bg-blue-50 p-2 rounded text-center">
            <div className="font-semibold text-blue-800">{formatNumber(influencer.audienceReach.totalReach)}</div>
            <div className="text-blue-600">Total Reach</div>
          </div>
          <div className="bg-green-50 p-2 rounded text-center">
            <div className="font-semibold text-green-800">{influencer.campaigns.total}</div>
            <div className="text-green-600">Campaigns</div>
          </div>
          <div className="bg-purple-50 p-2 rounded text-center">
            <div className="font-semibold text-purple-800">${formatNumber(influencer.earnings.total)}</div>
            <div className="text-purple-600">Earnings</div>
          </div>
        </div>

        {/* Verification Status */}
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-600">Verification:</span>
          <Badge className={getVerificationColor(influencer.verification.status)}>
            {influencer.verification.status === "Approved" && <CheckCircle className="h-3 w-3 mr-1" />}
            {influencer.verification.status === "Pending" && <Clock className="h-3 w-3 mr-1" />}
            {influencer.verification.status === "Rejected" && <XCircle className="h-3 w-3 mr-1" />}
            {influencer.verification.status}
          </Badge>
        </div>

        {/* Last Active */}
        <div className="flex items-center gap-1 text-xs text-gray-500">
          <Calendar className="h-3 w-3" />
          <span>Last active: {new Date(influencer.lastActive).toLocaleDateString()}</span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2 border-t">
          <Button variant="outline" size="sm" onClick={onView} className="flex-1">
            <Eye className="h-4 w-4 mr-1" />
            View
          </Button>
          <Button variant="default" size="sm" onClick={onEdit} className="flex-1">
            <Edit className="h-4 w-4 mr-1" />
            Edit
          </Button>
          <Button variant="destructive" size="sm" onClick={onDelete}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProfileCard;
