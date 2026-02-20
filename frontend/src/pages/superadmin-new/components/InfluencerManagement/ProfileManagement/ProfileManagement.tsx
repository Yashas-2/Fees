import React, { useState, useEffect } from "react";
import ProfileTable from "./ProfileTable.tsx";
import ProfileStatistics from "./ProfileStatistics.tsx";
import ProfileForm from "./ProfileForm/ProfileForm";
import { dummyInfluencers, InfluencerProfile } from "../dummyInfluencerData";
import TestDataIndicator from "../TestDataIndicator";
import "./ProfileManagement.css";

const ProfileManagement: React.FC = () => {
  const [influencers, setInfluencers] = useState<InfluencerProfile[]>([]);
  const [loading, setLoading] = useState(false);
  const [isAddEdit, setIsAddEdit] = useState(false);
  const [selectedInfluencers, setSelectedInfluencers] = useState<InfluencerProfile[]>([]);
  const [usingDummyData, setUsingDummyData] = useState(true);

  console.log("ProfileManagement rendered - influencers count:", influencers.length);

  const fetchInfluencers = async () => {
    console.log("ProfileManagement - fetching influencer data...");
    setLoading(true);
    try {
      // TODO: Replace with actual API call
      // For now, use dummy data
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      setInfluencers(dummyInfluencers);
      setUsingDummyData(true);
      console.log("ProfileManagement - successfully loaded", dummyInfluencers.length, "influencers");
    } catch (error) {
      console.error("Error loading influencer data:", error);
      setInfluencers(dummyInfluencers);
      setUsingDummyData(true);
    } finally {
      setLoading(false);
    }
  };

  // Initialize component
  useEffect(() => {
    fetchInfluencers();
  }, []);

  return (
    <div className="profile-management">
      {isAddEdit ? (
        <ProfileForm
          influencer={selectedInfluencers[0]}
          mode={selectedInfluencers[0] ? "edit" : "create"}
          onSave={async (updatedInfluencer) => {
            await fetchInfluencers();
            setIsAddEdit(false);
            setSelectedInfluencers([]);
            console.log("Influencer profile saved:", updatedInfluencer);
          }}
          onCancel={() => {
            setIsAddEdit(false);
            setSelectedInfluencers([]);
          }}
        />
      ) : (
        <div className="space-y-6">
          <TestDataIndicator
            isVisible={usingDummyData}
            userCount={influencers.length}
          />
          <ProfileStatistics
            influencers={influencers}
            loading={loading}
          />
          <ProfileTable
            influencers={influencers}
            setInfluencers={setInfluencers}
            fetchInfluencers={fetchInfluencers}
            loading={loading}
            setIsAddEdit={setIsAddEdit}
            selectedInfluencers={selectedInfluencers}
            setSelectedInfluencers={setSelectedInfluencers}
          />
        </div>
      )}
    </div>
  );
};

export default ProfileManagement;
