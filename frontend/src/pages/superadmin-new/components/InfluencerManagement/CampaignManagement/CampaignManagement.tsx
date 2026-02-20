import React, { useState, useEffect } from "react";
import CampaignTable from "./CampaignTable";
import CampaignStatistics from "./CampaignStatistics";
import CampaignDetails from "./CampaignDetails";
import { dummyCampaigns, Campaign } from "./dummyCampaignData";
import TestDataIndicator from "../TestDataIndicator";
import "./CampaignManagement.css";

const CampaignManagement: React.FC = () => {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [usingDummyData, setUsingDummyData] = useState(true);

  console.log("CampaignManagement rendered - campaigns count:", campaigns.length);

  const fetchCampaigns = async () => {
    console.log("CampaignManagement - fetching campaign data...");
    setLoading(true);
    try {
      // TODO: Replace with actual API call
      // For now, use dummy data
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      setCampaigns(dummyCampaigns);
      setUsingDummyData(true);
      console.log("CampaignManagement - successfully loaded", dummyCampaigns.length, "campaigns");
    } catch (error) {
      console.error("Error loading campaign data:", error);
      setCampaigns(dummyCampaigns);
      setUsingDummyData(true);
    } finally {
      setLoading(false);
    }
  };

  // Initialize component
  useEffect(() => {
    fetchCampaigns();
  }, []);

  const handleViewCampaign = (campaign: Campaign) => {
    console.log("Viewing campaign:", campaign.title);
    setSelectedCampaign(campaign);
  };

  const handleBackToCampaigns = () => {
    setSelectedCampaign(null);
  };

  const handleApplyToCampaign = async (applicationData: any) => {
    console.log("Application submitted:", applicationData);
    // TODO: Handle campaign application
    // This would typically:
    // 1. Submit application to API
    // 2. Update campaign application count
    // 3. Send notification to brand
    // 4. Add to influencer's applied campaigns list
    
    // For now, just update the local state
    if (selectedCampaign) {
      setCampaigns(prev => 
        prev.map(campaign => 
          campaign.id === selectedCampaign.id
            ? {
                ...campaign,
                applications: {
                  ...campaign.applications,
                  current: campaign.applications.current + 1
                },
                engagement: {
                  ...campaign.engagement,
                  applications: campaign.engagement.applications + 1
                }
              }
            : campaign
        )
      );
    }
  };

  return (
    <div className="campaign-management">
      {selectedCampaign ? (
        <CampaignDetails
          campaign={selectedCampaign}
          onBack={handleBackToCampaigns}
          onApply={handleApplyToCampaign}
        />
      ) : (
        <div className="space-y-6">
          <TestDataIndicator
            isVisible={usingDummyData}
            userCount={campaigns.length}
          />
          <CampaignStatistics
            campaigns={campaigns}
            loading={loading}
          />
          <CampaignTable
            campaigns={campaigns}
            setCampaigns={setCampaigns}
            fetchCampaigns={fetchCampaigns}
            loading={loading}
            onViewCampaign={handleViewCampaign}
          />
        </div>
      )}
    </div>
  );
};

export default CampaignManagement;
