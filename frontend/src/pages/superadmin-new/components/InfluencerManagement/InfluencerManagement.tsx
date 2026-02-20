import React, { useState, useEffect } from "react";
import ProfileManagement from "./ProfileManagement/ProfileManagement.tsx";
import CampaignManagement from "./CampaignManagement/CampaignManagement.tsx";
import { MyCampaigns } from "./MyCampaigns/MyCampaigns";
// Import other sub-components when created
// import AnalyticsReports from "./AnalyticsReports/AnalyticsReports";
// import PaymentManagement from "./PaymentManagement/PaymentManagement";

interface InfluencerManagementProps {
  activeTab?: string;
}

const InfluencerManagement: React.FC<InfluencerManagementProps> = ({ 
  activeTab = "profile-management" 
}) => {
  const [currentComponent, setCurrentComponent] = useState(
    activeTab === "influencer-management" ? "profile-management" : activeTab
  );

  console.log("InfluencerManagement loaded with activeTab:", activeTab);

  // Update component when prop changes (for sidebar navigation)
  useEffect(() => {
    const componentToShow = activeTab === "influencer-management" ? "profile-management" : activeTab;
    setCurrentComponent(componentToShow);
  }, [activeTab]);

  const renderComponent = () => {
    switch (currentComponent) {
      case "influencer-management":
      case "profile-management":
        return <ProfileManagement />;
      case "campaign-management":
        return <CampaignManagement />;
      case "my-campaigns":
        return <MyCampaigns />;
      case "analytics-reports":
        return <div className="p-6">Analytics & Reports - Coming Soon</div>;
      case "payment-management":
        return <div className="p-6">Payment Management - Coming Soon</div>;
      default:
        return <ProfileManagement />;
    }
  };

  return (
    <div className="influencer-management">
      {renderComponent()}
    </div>
  );
};

export default InfluencerManagement;
