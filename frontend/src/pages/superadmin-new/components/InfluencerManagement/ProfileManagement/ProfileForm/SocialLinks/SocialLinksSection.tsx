import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, 
  Trash2, 
  Instagram, 
  Youtube, 
  Twitter, 
  Globe,
  CheckCircle,
  ExternalLink
} from "lucide-react";
import { SocialLink, socialPlatforms } from "../../../index";
import "./SocialLinksSection.css";

interface SocialLinksData {
  socialLinks: SocialLink[];
}

interface SocialLinksSectionProps {
  data: SocialLinksData;
  onChange: (socialLinks: SocialLink[]) => void;
  errors: Record<string, string>;
}

const SocialLinksSection: React.FC<SocialLinksSectionProps> = ({
  data,
  onChange,
  errors
}) => {
  const [newLink, setNewLink] = useState<Partial<SocialLink>>({
    platform: "",
    url: "",
    followerCount: 0,
    verified: false
  });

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

  const addSocialLink = () => {
    if (newLink.platform && newLink.url) {
      const updatedLinks = [...data.socialLinks, newLink as SocialLink];
      onChange(updatedLinks);
      setNewLink({
        platform: "",
        url: "",
        followerCount: 0,
        verified: false
      });
    }
  };

  const removeSocialLink = (index: number) => {
    const updatedLinks = data.socialLinks.filter((_, i) => i !== index);
    onChange(updatedLinks);
  };

  const updateSocialLink = (index: number, field: keyof SocialLink, value: any) => {
    const updatedLinks = data.socialLinks.map((link, i) => 
      i === index ? { ...link, [field]: value } : link
    );
    onChange(updatedLinks);
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="social-links-section">
      {/* Existing Social Links */}
      <div className="social-links-list">
        {data.socialLinks.map((link, index) => (
          <div key={index} className="social-link-item">
            <div className="social-link-header">
              <div className="social-link-platform">
                {getSocialIcon(link.platform)}
                <span className="font-medium">{link.platform}</span>
                {link.verified && (
                  <Badge className="bg-blue-100 text-blue-800">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Verified
                  </Badge>
                )}
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => removeSocialLink(index)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            <div className="social-link-fields">
              <div className="social-link-field">
                <Label>Platform URL *</Label>
                <div className="flex gap-2">
                  <Input
                    type="url"
                    value={link.url}
                    onChange={(e) => updateSocialLink(index, 'url', e.target.value)}
                    placeholder={socialPlatforms.find(p => p.name === link.platform)?.placeholder || "https://"}
                    className="flex-1"
                  />
                  {link.url && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(link.url, '_blank')}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>

              <div className="social-link-field">
                <Label>Follower Count</Label>
                <Input
                  type="number"
                  value={link.followerCount || 0}
                  onChange={(e) => updateSocialLink(index, 'followerCount', parseInt(e.target.value) || 0)}
                  placeholder="0"
                  min="0"
                />
                <span className="text-xs text-gray-500">
                  Displays as: {formatNumber(link.followerCount || 0)}
                </span>
              </div>

              <div className="social-link-field">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id={`verified-${index}`}
                    checked={link.verified || false}
                    onChange={(e) => updateSocialLink(index, 'verified', e.target.checked)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor={`verified-${index}`}>Platform Verified Account</Label>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add New Social Link */}
      <div className="add-social-link">
        <h4 className="font-medium mb-3">Add Social Media Platform</h4>
        <div className="add-social-form">
          <div className="add-social-fields">
            <div className="add-social-field">
              <Label>Platform *</Label>
              <select
                value={newLink.platform}
                onChange={(e) => setNewLink({ ...newLink, platform: e.target.value })}
                className="w-full p-2 border rounded-md"
              >
                <option value="">Select Platform</option>
                {socialPlatforms.map((platform) => (
                  <option key={platform.name} value={platform.name}>
                    {platform.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="add-social-field">
              <Label>Profile URL *</Label>
              <Input
                type="url"
                value={newLink.url}
                onChange={(e) => setNewLink({ ...newLink, url: e.target.value })}
                placeholder={
                  newLink.platform 
                    ? socialPlatforms.find(p => p.name === newLink.platform)?.placeholder || "https://"
                    : "Select platform first"
                }
                disabled={!newLink.platform}
              />
            </div>

            <div className="add-social-field">
              <Label>Follower Count</Label>
              <Input
                type="number"
                value={newLink.followerCount || 0}
                onChange={(e) => setNewLink({ ...newLink, followerCount: parseInt(e.target.value) || 0 })}
                placeholder="0"
                min="0"
              />
            </div>
          </div>

          <div className="add-social-actions">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="new-verified"
                checked={newLink.verified || false}
                onChange={(e) => setNewLink({ ...newLink, verified: e.target.checked })}
                className="w-4 h-4"
              />
              <Label htmlFor="new-verified">Platform Verified Account</Label>
            </div>
            <Button
              type="button"
              onClick={addSocialLink}
              disabled={!newLink.platform || !newLink.url}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Platform
            </Button>
          </div>
        </div>
      </div>

      {/* Requirements Note */}
      <div className="social-requirements">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-medium text-blue-800 mb-2">Platform Requirements</h4>
          <ul className="text-sm text-blue-600 space-y-1">
            <li>• At least one social media platform is required</li>
            <li>• YouTube and Instagram are highly recommended for influencer marketing</li>
            <li>• Follower counts should be accurate as they affect campaign matching</li>
            <li>• Verified accounts get priority in campaign selection</li>
          </ul>
        </div>
      </div>

      {/* Error Messages */}
      {errors.socialLinks && (
        <div className="text-red-500 text-sm mt-2">
          {errors.socialLinks}
        </div>
      )}

      {/* Summary */}
      {data.socialLinks.length > 0 && (
        <div className="social-summary">
          <h4 className="font-medium mb-2">Platform Summary</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {data.socialLinks.map((link, index) => (
              <div key={index} className="social-summary-item">
                <div className="flex items-center gap-2 mb-1">
                  {getSocialIcon(link.platform)}
                  <span className="text-sm font-medium">{link.platform}</span>
                </div>
                <div className="text-lg font-bold text-gray-900">
                  {formatNumber(link.followerCount || 0)}
                </div>
                <div className="text-xs text-gray-500">followers</div>
              </div>
            ))}
          </div>
          <div className="mt-3 p-3 bg-gray-50 rounded-lg">
            <div className="text-sm font-medium text-gray-700">
              Total Reach: {formatNumber(data.socialLinks.reduce((sum, link) => sum + (link.followerCount || 0), 0))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SocialLinksSection;
