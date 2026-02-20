import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Save, X } from "lucide-react";
import BasicInfoSection from "./BasicInfo/BasicInfoSection";
import SocialLinksSection from "./SocialLinks/SocialLinksSection";
import CategoryInterestsSection from "./CategoryInterests/CategoryInterestsSection";
import AboutMeSection from "./AboutMe/AboutMeSection";
import VerificationSection from "./Verification/VerificationSection";
import { InfluencerProfile, SocialLink } from "../../index";
import "./ProfileForm.css";

interface ProfileFormProps {
  influencer?: InfluencerProfile;
  mode: "create" | "edit";
  onSave: (influencer: InfluencerProfile) => Promise<void>;
  onCancel: () => void;
}

interface FormData {
  // Basic Info
  name: string;
  phone: string;
  phoneVerified: boolean;
  email: string;
  emailVerified: boolean;
  profilePhoto: string;
  
  // Social Links
  socialLinks: SocialLink[];
  
  // Categories & Interests
  categories: string[];
  customInterests: string[];
  
  // About Me
  bio: string;
  experience: "Beginner" | "Intermediate" | "Pro";
  audienceReach: {
    youtubeSubscribers: number;
    instagramFollowers: number;
    averageViews: number;
    totalReach: number;
  };
  
  // Verification
  verification: {
    kycStatus: "not_started" | "pending" | "verified" | "rejected";
    documents: Array<{
      type: "identity" | "address" | "tax";
      file: File | null;
      fileName: string;
      status: "pending" | "verified" | "rejected";
      uploadDate: string;
      rejectionReason?: string;
    }>;
    taxId: string;
    businessRegistration: string;
    verificationNotes: string;
  };
  
  // Additional fields
  status: "Active" | "Inactive" | "Pending" | "Suspended";
  country: string;
  city: string;
  language: string[];
  niche: string[];
}

const ProfileForm: React.FC<ProfileFormProps> = ({
  influencer,
  mode,
  onSave,
  onCancel,
}) => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    phoneVerified: false,
    email: "",
    emailVerified: false,
    profilePhoto: "",
    socialLinks: [],
    categories: [],
    customInterests: [],
    bio: "",
    experience: "Beginner",
    audienceReach: {
      youtubeSubscribers: 0,
      instagramFollowers: 0,
      averageViews: 0,
      totalReach: 0,
    },
    verification: {
      kycStatus: "not_started",
      documents: [],
      taxId: "",
      businessRegistration: "",
      verificationNotes: "",
    },
    status: "Pending",
    country: "",
    city: "",
    language: [],
    niche: [],
  });

  const [loading, setSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Initialize form data
  useEffect(() => {
    if (influencer && mode === "edit") {
      setFormData({
        name: influencer.name,
        phone: influencer.phone,
        phoneVerified: influencer.phoneVerified,
        email: influencer.email,
        emailVerified: influencer.emailVerified,
        profilePhoto: influencer.profilePhoto,
        socialLinks: influencer.socialLinks,
        categories: influencer.categories,
        customInterests: influencer.customInterests,
        bio: influencer.bio,
        experience: influencer.experience,
        audienceReach: influencer.audienceReach,
        verification: {
          kycStatus: "not_started",
          documents: [],
          taxId: "",
          businessRegistration: "",
          verificationNotes: "",
        },
        status: influencer.status,
        country: influencer.country,
        city: influencer.city,
        language: influencer.language,
        niche: influencer.niche,
      });
    }
  }, [influencer, mode]);

  // Update form data
  const updateFormData = (section: string, data: any) => {
    if (section === "categories") {
      // Handle CategoryInterests section which contains multiple fields
      setFormData(prev => ({
        ...prev,
        categories: data.categories,
        customInterests: data.customInterests,
        niche: data.niche
      }));
    } else if (section === "aboutMe") {
      // Handle AboutMe section which contains multiple fields
      setFormData(prev => ({
        ...prev,
        bio: data.bio,
        experience: data.experience,
        audienceReach: data.audienceReach,
        language: data.language
      }));
    } else if (section === "verification") {
      // Handle Verification section
      setFormData(prev => ({
        ...prev,
        verification: data
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [section]: data
      }));
    }
    
    // Clear errors for updated section
    const newErrors = { ...errors };
    Object.keys(newErrors).forEach(key => {
      if (key.startsWith(section)) {
        delete newErrors[key];
      }
    });
    setErrors(newErrors);
  };

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Basic Info validation
    if (!formData.name.trim()) {
      newErrors["name"] = "Name is required";
    }
    if (!formData.email.trim()) {
      newErrors["email"] = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors["email"] = "Invalid email format";
    }
    if (!formData.phone.trim()) {
      newErrors["phone"] = "Phone is required";
    }

    // Social Links validation (at least one required)
    if (formData.socialLinks.length === 0) {
      newErrors["socialLinks"] = "At least one social media platform is required";
    }

    // Categories validation
    if (formData.categories.length === 0) {
      newErrors["categories"] = "At least one category is required";
    }

    // Bio validation
    if (!formData.bio.trim()) {
      newErrors["bio"] = "Bio is required";
    } else if (formData.bio.length > 500) {
      newErrors["bio"] = "Bio must be 500 characters or less";
    }

    // Location validation
    if (!formData.country.trim()) {
      newErrors["country"] = "Country is required";
    }
    if (!formData.city.trim()) {
      newErrors["city"] = "City is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle save
  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    setSaving(true);
    try {
      // Calculate total reach from social links
      const totalReach = formData.socialLinks.reduce((sum, link) => sum + (link.followerCount || 0), 0);
      
      // Create the influencer profile
      const influencerProfile: InfluencerProfile = {
        id: influencer?.id || `inf_${Date.now()}`,
        ...formData,
        verification: {
          status: formData.verification.kycStatus === "verified" ? "Approved" : 
                 formData.verification.kycStatus === "rejected" ? "Rejected" : "Pending",
          documentsUploaded: formData.verification.documents.length > 0,
          kycVerified: formData.verification.kycStatus === "verified",
          verificationDate: formData.verification.kycStatus === "verified" ? new Date().toISOString() : undefined,
        },
        audienceReach: {
          ...formData.audienceReach,
          totalReach,
        },
        createdDate: influencer?.createdDate || new Date().toISOString(),
        lastActive: new Date().toISOString(),
        campaigns: influencer?.campaigns || { total: 0, active: 0, completed: 0 },
        earnings: influencer?.earnings || { total: 0, pending: 0, paid: 0 },
        rating: influencer?.rating || 4.5,
      };

      await onSave(influencerProfile);
    } catch (error) {
      console.error("Error saving influencer profile:", error);
      setErrors({ general: "Failed to save profile. Please try again." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="profile-form-container">
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button variant="outline" onClick={onCancel}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <h1 className="text-2xl font-bold text-gray-900">
              {mode === "create" ? "Add New Influencer" : "Edit Influencer Profile"}
            </h1>
          </div>
         
        </div>

        {/* General Error */}
        {errors.general && (
          <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-lg">
            {errors.general}
          </div>
        )}

        {/* Form Sections */}
        <div className="space-y-6">
          {/* Basic Info Section */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent>
              <BasicInfoSection
                data={{
                  name: formData.name,
                  phone: formData.phone,
                  phoneVerified: formData.phoneVerified,
                  email: formData.email,
                  emailVerified: formData.emailVerified,
                  profilePhoto: formData.profilePhoto,
                  country: formData.country,
                  city: formData.city,
                }}
                onChange={(data) => updateFormData("basicInfo", data)}
                errors={errors}
              />
            </CardContent>
          </Card>

          {/* Social Links Section */}
          <Card>
            <CardHeader>
              <CardTitle>Social Media Profiles</CardTitle>
            </CardHeader>
            <CardContent>
              <SocialLinksSection
                data={{
                  socialLinks: formData.socialLinks,
                }}
                onChange={(data) => updateFormData("socialLinks", data)}
                errors={errors}
              />
            </CardContent>
          </Card>

          {/* Categories & Interests Section */}
          <Card>
            <CardHeader>
              <CardTitle>Categories & Interests</CardTitle>
            </CardHeader>
            <CardContent>
              <CategoryInterestsSection
                data={{
                  categories: formData.categories,
                  customInterests: formData.customInterests,
                  niche: formData.niche,
                }}
                onChange={(data) => updateFormData("categories", data)}
                errors={errors}
              />
            </CardContent>
          </Card>

          {/* About Me Section */}
          <Card>
            <CardHeader>
              <CardTitle>About Me</CardTitle>
            </CardHeader>
            <CardContent>
              <AboutMeSection
                data={{
                  bio: formData.bio,
                  experience: formData.experience,
                  audienceReach: formData.audienceReach,
                  language: formData.language,
                }}
                onChange={(data) => updateFormData("aboutMe", data)}
                errors={errors}
              />
            </CardContent>
          </Card>

          {/* Verification Section */}
          <Card>
            <CardHeader>
              <CardTitle>Verification & Documents</CardTitle>
            </CardHeader>
            <CardContent>
              <VerificationSection
                data={formData.verification}
                onChange={(data) => updateFormData("verification", data)}
                errors={errors}
              />
            </CardContent>
          </Card>
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end gap-4 pt-6 border-t">
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={loading}>
            {loading ? "Saving..." : "Save Influencer Profile"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProfileForm;
