import React, { useState } from "react";
import { Campaign } from "./dummyCampaignData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Shield,
  DollarSign,
  Calendar,
  Users,
  MapPin,
  Target,
  Clock,
  Star,
  Send,
  Heart,
  Bookmark,
  Share2,
  CheckCircle,
  AlertCircle,
  FileText,
  Link as LinkIcon
} from "lucide-react";

interface CampaignDetailsProps {
  campaign: Campaign;
  onBack: () => void;
  onApply: (applicationData: any) => void;
}

const CampaignDetails: React.FC<CampaignDetailsProps> = ({
  campaign,
  onBack,
  onApply
}) => {
  const [applicationData, setApplicationData] = useState({
    coverLetter: "",
    portfolioLinks: "",
    proposedPrice: campaign.budget.min,
    availabilityDate: "",
    specialSkills: "",
    previousWork: "",
    audienceInsights: "",
    creativeIdeas: ""
  });

  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleInputChange = (field: string, value: string) => {
    setApplicationData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmitApplication = async () => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const submissionData = {
        campaignId: campaign.id,
        ...applicationData,
        submittedAt: new Date().toISOString()
      };
      
      onApply(submissionData);
      alert("Application submitted successfully! The brand will review your proposal and get back to you.");
      onBack();
    } catch (error) {
      console.error("Error submitting application:", error);
      alert("Error submitting application. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isApplicationDisabled = 
    campaign.status === "Full" || 
    campaign.applications.current >= campaign.applications.max ||
    campaign.status !== "Active";

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-lg border">
        <div className="flex items-center gap-4 mb-4">
          <Button
            variant="ghost"
            onClick={onBack}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Campaigns
          </Button>
          
          <div className="flex gap-2 ml-auto">
            <Button variant="outline" size="sm">
              <Heart className="h-4 w-4 mr-2" />
              Save
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>
        </div>

        {/* Campaign Header */}
        <div className="flex items-start gap-4">
          <div className="text-4xl">{campaign.brand.logo}</div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-gray-900">{campaign.title}</h1>
              {campaign.brand.verified && (
                <Shield className="h-5 w-5 text-blue-500" />
              )}
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
              <span className="font-medium">{campaign.brand.name}</span>
              <span>•</span>
              <span>{campaign.category}</span>
              <span>•</span>
              <Badge variant="outline" className="text-xs">
                {campaign.type}
              </Badge>
            </div>
            <div className="flex items-center gap-4">
              <Badge className={getStatusColor(campaign.status)} variant="outline">
                {campaign.status}
              </Badge>
              <Badge className={getPriorityColor(campaign.priority)}>
                <Star className="h-3 w-3 mr-1" />
                {campaign.priority} Priority
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Key Information */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="h-5 w-5 text-green-600" />
            <span className="font-medium">Budget</span>
          </div>
          <div className="text-2xl font-bold text-green-600">
            ${formatNumber(campaign.budget.min)} - ${formatNumber(campaign.budget.max)}
          </div>
          <div className="text-sm text-gray-500">{campaign.budget.currency}</div>
        </div>

        <div className="bg-white p-4 rounded-lg border">
          <div className="flex items-center gap-2 mb-2">
            <Users className="h-5 w-5 text-purple-600" />
            <span className="font-medium">Min Followers</span>
          </div>
          <div className="text-2xl font-bold text-purple-600">
            {formatNumber(campaign.requirements.minFollowers)}+
          </div>
          <div className="text-sm text-gray-500">required</div>
        </div>

        <div className="bg-white p-4 rounded-lg border">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="h-5 w-5 text-blue-600" />
            <span className="font-medium">Duration</span>
          </div>
          <div className="text-2xl font-bold text-blue-600">
            {campaign.duration.timeline}
          </div>
          <div className="text-sm text-gray-500">
            {new Date(campaign.duration.startDate).toLocaleDateString()}
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg border">
          <div className="flex items-center gap-2 mb-2">
            <Target className="h-5 w-5 text-orange-600" />
            <span className="font-medium">Applications</span>
          </div>
          <div className="text-2xl font-bold text-orange-600">
            {campaign.applications.current}/{campaign.applications.max}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div
              className="bg-orange-600 h-2 rounded-full"
              style={{ width: `${getApplicationProgress()}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Campaign Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          <div className="bg-white p-6 rounded-lg border">
            <h2 className="text-lg font-bold mb-4">Campaign Description</h2>
            <p className="text-gray-700 leading-relaxed">{campaign.description}</p>
          </div>

          {/* Objectives */}
          <div className="bg-white p-6 rounded-lg border">
            <h2 className="text-lg font-bold mb-4">Campaign Objectives</h2>
            <ul className="space-y-2">
              {campaign.campaignDetails.objectives.map((objective, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Deliverables */}
          <div className="bg-white p-6 rounded-lg border">
            <h2 className="text-lg font-bold mb-4">Required Deliverables</h2>
            <ul className="space-y-2">
              {campaign.deliverables.map((deliverable, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-blue-600" />
                  <span>{deliverable}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Guidelines */}
          <div className="bg-white p-6 rounded-lg border">
            <h2 className="text-lg font-bold mb-4">Guidelines & Requirements</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-medium text-green-700 mb-2"> Do's</h3>
                <ul className="space-y-1">
                  {campaign.campaignDetails.guidelines.map((guideline, idx) => (
                    <li key={idx} className="text-sm text-gray-600">• {guideline}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-red-700 mb-2"> Don'ts</h3>
                <ul className="space-y-1">
                  {campaign.campaignDetails.prohibitions.map((prohibition, idx) => (
                    <li key={idx} className="text-sm text-gray-600">• {prohibition}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Application & Details */}
        <div className="space-y-6">
          {/* Application Status */}
          <div className="bg-white p-6 rounded-lg border">
            <h2 className="text-lg font-bold mb-4">Apply for Campaign</h2>
            
            {isApplicationDisabled ? (
              <div className="text-center py-4">
                <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-3" />
                <p className="text-red-600 font-medium">
                  {campaign.status === "Full" ? "Campaign is Full" : "Campaign Not Available"}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  This campaign is no longer accepting applications.
                </p>
              </div>
            ) : !showApplicationForm ? (
              <div className="text-center">
                <Target className="h-12 w-12 text-blue-500 mx-auto mb-3" />
                <p className="text-gray-700 mb-4">
                  Ready to join this campaign? Submit your application and showcase why you're the perfect fit!
                </p>
                <Button
                  onClick={() => setShowApplicationForm(true)}
                  className="w-full"
                  size="lg"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Apply Now
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <h3 className="font-medium">Application Form</h3>
                
                <div>
                  <Label htmlFor="coverLetter">Cover Letter *</Label>
                  <textarea
                    id="coverLetter"
                    value={applicationData.coverLetter}
                    onChange={(e) => handleInputChange("coverLetter", e.target.value)}
                    placeholder="Tell the brand why you're perfect for this campaign..."
                    className="w-full p-3 border border-gray-300 rounded-md resize-none"
                    rows={4}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="proposedPrice">Proposed Price ($)</Label>
                  <Input
                    id="proposedPrice"
                    type="number"
                    value={applicationData.proposedPrice}
                    onChange={(e) => handleInputChange("proposedPrice", e.target.value)}
                    min={campaign.budget.min}
                    max={campaign.budget.max}
                  />
                </div>

                <div>
                  <Label htmlFor="portfolioLinks">Portfolio Links</Label>
                  <Input
                    id="portfolioLinks"
                    value={applicationData.portfolioLinks}
                    onChange={(e) => handleInputChange("portfolioLinks", e.target.value)}
                    placeholder="Link to your best work..."
                  />
                </div>

                <div>
                  <Label htmlFor="availabilityDate">Available From</Label>
                  <Input
                    id="availabilityDate"
                    type="date"
                    value={applicationData.availabilityDate}
                    onChange={(e) => handleInputChange("availabilityDate", e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="creativeIdeas">Creative Ideas</Label>
                  <textarea
                    id="creativeIdeas"
                    value={applicationData.creativeIdeas}
                    onChange={(e) => handleInputChange("creativeIdeas", e.target.value)}
                    placeholder="Share your creative vision for this campaign..."
                    className="w-full p-3 border border-gray-300 rounded-md resize-none"
                    rows={3}
                  />
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={() => setShowApplicationForm(false)}
                    variant="outline"
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSubmitApplication}
                    disabled={isSubmitting || !applicationData.coverLetter}
                    className="flex-1"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Application"}
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Requirements */}
          <div className="bg-white p-6 rounded-lg border">
            <h2 className="text-lg font-bold mb-4">Requirements</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-purple-600" />
                <span className="text-sm">{formatNumber(campaign.requirements.minFollowers)}+ followers</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-orange-600" />
                <span className="text-sm">{campaign.requirements.location.join(", ")}</span>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <LinkIcon className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium">Platforms</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {campaign.requirements.platforms.map((platform, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {platform}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="bg-white p-6 rounded-lg border">
            <h2 className="text-lg font-bold mb-4">Contact Information</h2>
            <div className="space-y-2">
              <p className="text-sm"><strong>Contact:</strong> {campaign.contact.name}</p>
              <p className="text-sm"><strong>Email:</strong> {campaign.contact.email}</p>
              {campaign.contact.phone && (
                <p className="text-sm"><strong>Phone:</strong> {campaign.contact.phone}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignDetails;
