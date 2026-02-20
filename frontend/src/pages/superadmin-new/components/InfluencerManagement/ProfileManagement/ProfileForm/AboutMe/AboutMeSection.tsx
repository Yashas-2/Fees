import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { 
  User, 
  TrendingUp, 
  Eye, 
  Users, 
  Globe,
  Plus,
  X
} from "lucide-react";
import { experienceLevels } from "../../../index";
import "./AboutMeSection.css";

interface AboutMeData {
  bio: string;
  experience: "Beginner" | "Intermediate" | "Pro";
  audienceReach: {
    youtubeSubscribers: number;
    instagramFollowers: number;
    averageViews: number;
    totalReach: number;
  };
  language: string[];
}

interface AboutMeSectionProps {
  data: AboutMeData;
  onChange: (data: AboutMeData) => void;
  errors: Record<string, string>;
}

const AboutMeSection: React.FC<AboutMeSectionProps> = ({
  data,
  onChange,
  errors
}) => {
  const [bioCharCount, setBioCharCount] = useState(data.bio.length);
  const [newLanguage, setNewLanguage] = useState("");

  const availableLanguages = [
    "English", "Spanish", "French", "German", "Italian", "Portuguese", 
    "Japanese", "Korean", "Chinese", "Hindi", "Arabic", "Russian", 
    "Dutch", "Swedish", "Norwegian", "Danish", "Finnish", "Polish"
  ];

  const maxBioLength = 500;

  useEffect(() => {
    setBioCharCount(data.bio.length);
  }, [data.bio]);

  const updateField = (field: keyof AboutMeData, value: any) => {
    onChange({
      ...data,
      [field]: value
    });
  };

  const updateAudienceReach = (field: keyof AboutMeData['audienceReach'], value: string) => {
    const numericValue = parseInt(value) || 0;
    const updatedReach = {
      ...data.audienceReach,
      [field]: numericValue
    };
    
    // Auto-calculate total reach
    updatedReach.totalReach = 
      updatedReach.youtubeSubscribers + 
      updatedReach.instagramFollowers;

    onChange({
      ...data,
      audienceReach: updatedReach
    });
  };

  const addLanguage = () => {
    console.log("Add Language clicked:", newLanguage);
    if (newLanguage && !data.language.includes(newLanguage)) {
      const updatedLanguages = [...data.language, newLanguage];
      console.log("Updating languages:", updatedLanguages);
      updateField('language', updatedLanguages);
      setNewLanguage("");
    } else {
      console.log("Language not added - either empty or already exists");
    }
  };

  const removeLanguage = (language: string) => {
    updateField('language', data.language.filter(lang => lang !== language));
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const getBioCharCountColor = () => {
    if (bioCharCount > maxBioLength) return "text-red-500";
    if (bioCharCount > maxBioLength * 0.9) return "text-orange-500";
    return "text-gray-500";
  };

  return (
    <div className="about-me-section">
      {/* Bio Section */}
      <div className="bio-section">
        <Label htmlFor="bio" className={errors.bio ? "text-red-600" : ""}>
          Bio / Description *
        </Label>
        <p className="text-sm text-gray-600 mb-3">
          Write a compelling bio that describes who you are, what you create, and what makes you unique as an influencer.
        </p>
        
        <Textarea
          id="bio"
          value={data.bio}
          onChange={(e) => updateField('bio', e.target.value)}
          placeholder="Tell your audience about yourself, your content style, your passions, and what they can expect from following you..."
          className={`min-h-32 ${errors.bio ? "border-red-500" : ""}`}
          maxLength={maxBioLength}
        />
        
        <div className="bio-footer">
          <div className={`bio-char-count ${getBioCharCountColor()}`}>
            {bioCharCount}/{maxBioLength} characters
          </div>
          {bioCharCount > maxBioLength && (
            <div className="text-red-500 text-sm">
              Bio exceeds maximum length
            </div>
          )}
        </div>
        
        {errors.bio && (
          <div className="text-red-500 text-sm mt-2">
            {errors.bio}
          </div>
        )}
      </div>

      {/* Experience Level */}
      <div className="experience-section">
        <Label htmlFor="experience">
          Experience Level *
        </Label>
        <p className="text-sm text-gray-600 mb-3">
          Select your experience level in influencer marketing and content creation.
        </p>
        
        <select
          id="experience"
          value={data.experience}
          onChange={(e) => updateField('experience', e.target.value as "Beginner" | "Intermediate" | "Pro")}
          className="w-full p-3 border border-gray-300 rounded-md bg-white"
        >
          {experienceLevels.map((level) => (
            <option key={level.value} value={level.value}>
              {level.label} - {level.description}
            </option>
          ))}
        </select>

        {/* Selected Experience Info */}
        {data.experience && (
          <div className="selected-experience-info mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="font-medium text-blue-800">
              {experienceLevels.find(level => level.value === data.experience)?.label}
            </div>
            <div className="text-sm text-blue-600">
              {experienceLevels.find(level => level.value === data.experience)?.description}
            </div>
          </div>
        )}
      </div>

      {/* Audience Reach */}
      <div className="audience-reach-section">
        <Label>Audience Reach & Engagement</Label>
        <p className="text-sm text-gray-600 mb-4">
          Provide accurate follower counts and engagement metrics. This information helps match you with relevant campaigns.
        </p>
        
        <div className="audience-metrics">
          <div className="metric-field">
            <Label htmlFor="youtube-subs">
              <Users className="h-4 w-4 inline mr-2" />
              YouTube Subscribers
            </Label>
            <Input
              id="youtube-subs"
              type="number"
              value={data.audienceReach.youtubeSubscribers || ''}
              onChange={(e) => updateAudienceReach('youtubeSubscribers', e.target.value)}
              placeholder="0"
              min="0"
            />
            <span className="metric-display">
              {formatNumber(data.audienceReach.youtubeSubscribers)}
            </span>
          </div>

          <div className="metric-field">
            <Label htmlFor="instagram-followers">
              <Users className="h-4 w-4 inline mr-2" />
              Instagram Followers
            </Label>
            <Input
              id="instagram-followers"
              type="number"
              value={data.audienceReach.instagramFollowers || ''}
              onChange={(e) => updateAudienceReach('instagramFollowers', e.target.value)}
              placeholder="0"
              min="0"
            />
            <span className="metric-display">
              {formatNumber(data.audienceReach.instagramFollowers)}
            </span>
          </div>

          <div className="metric-field">
            <Label htmlFor="avg-views">
              <Eye className="h-4 w-4 inline mr-2" />
              Average Views per Post
            </Label>
            <Input
              id="avg-views"
              type="number"
              value={data.audienceReach.averageViews || ''}
              onChange={(e) => updateAudienceReach('averageViews', e.target.value)}
              placeholder="0"
              min="0"
            />
            <span className="metric-display">
              {formatNumber(data.audienceReach.averageViews)}
            </span>
          </div>

          <div className="metric-field total-reach">
            <Label>
              <Globe className="h-4 w-4 inline mr-2" />
              Total Reach
            </Label>
            <div className="total-reach-display">
              <span className="total-reach-number">
                {formatNumber(data.audienceReach.totalReach)}
              </span>
              <span className="total-reach-label">total followers</span>
            </div>
            <span className="text-xs text-gray-500">
              Auto-calculated from YouTube + Instagram
            </span>
          </div>
        </div>

        {/* Engagement Rate Calculator */}
        {data.audienceReach.totalReach > 0 && data.audienceReach.averageViews > 0 && (
          <div className="engagement-rate">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-800 mb-2">Engagement Insights</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-blue-700">Engagement Rate:</span>
                  <div className="text-lg font-bold text-blue-900">
                    {((data.audienceReach.averageViews / data.audienceReach.totalReach) * 100).toFixed(1)}%
                  </div>
                </div>
                <div>
                  <span className="font-medium text-blue-700">Reach Quality:</span>
                  <div className="text-lg font-bold text-blue-900">
                    {((data.audienceReach.averageViews / data.audienceReach.totalReach) * 100) > 3 ? "High" :
                     ((data.audienceReach.averageViews / data.audienceReach.totalReach) * 100) > 1 ? "Good" : "Moderate"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Languages */}
      <div className="languages-section">
        <Label>Languages</Label>
        <p className="text-sm text-gray-600 mb-3">
          Select the languages you create content in. This helps brands find influencers for specific markets.
        </p>
        
        <div className="language-input">
          <div className="flex gap-2 mb-2">
            <select
              value={newLanguage}
              onChange={(e) => setNewLanguage(e.target.value)}
              className="flex-1 p-2 border rounded-md"
            >
              <option value="">Select Language</option>
              {availableLanguages
                .filter(lang => !data.language.includes(lang))
                .map((language) => (
                  <option key={language} value={language}>
                    {language}
                  </option>
                ))}
            </select>
            <Button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                addLanguage();
              }}
              disabled={!newLanguage}
            >
              <Plus className="h-4 w-4 mr-1" />
              Add
            </Button>
          </div>
          
          {/* Custom Language Input */}
          <div className="flex gap-2">
            <Input
              type="text"
              value={newLanguage}
              onChange={(e) => setNewLanguage(e.target.value)}
              placeholder="Or type a custom language..."
              className="flex-1"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addLanguage();
                }
              }}
            />
            <Button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                addLanguage();
              }}
              disabled={!newLanguage.trim()}
              variant="outline"
            >
              <Plus className="h-4 w-4 mr-1" />
              Add Custom
            </Button>
          </div>
        </div>

        {data.language.length > 0 && (
          <div className="languages-list">
            <div className="text-sm font-medium text-gray-700 mb-2">
              Content Languages:
            </div>
            <div className="flex flex-wrap gap-2">
              {data.language.map((language, index) => (
                <Badge key={index} variant="outline" className="bg-indigo-50 text-indigo-800">
                  {language}
                  <X 
                    className="h-3 w-3 ml-1 cursor-pointer" 
                    onClick={() => removeLanguage(language)}
                  />
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Profile Strength Indicator */}
      <div className="profile-strength">
        <h4 className="font-medium mb-3">Profile Completion</h4>
        <div className="strength-grid">
          <div className="strength-item">
            <div className="strength-label">Bio Quality</div>
            <div className={`strength-value ${data.bio.length >= 100 ? 'good' : data.bio.length >= 50 ? 'fair' : 'poor'}`}>
              {data.bio.length >= 100 ? 'Excellent' : data.bio.length >= 50 ? 'Good' : 'Needs Work'}
            </div>
          </div>
          <div className="strength-item">
            <div className="strength-label">Audience Size</div>
            <div className={`strength-value ${data.audienceReach.totalReach >= 10000 ? 'good' : data.audienceReach.totalReach >= 1000 ? 'fair' : 'poor'}`}>
              {data.audienceReach.totalReach >= 10000 ? 'Large' : data.audienceReach.totalReach >= 1000 ? 'Growing' : 'Small'}
            </div>
          </div>
          <div className="strength-item">
            <div className="strength-label">Engagement</div>
            <div className={`strength-value ${data.audienceReach.averageViews > 0 ? 'good' : 'poor'}`}>
              {data.audienceReach.averageViews > 0 ? 'Tracked' : 'Not Set'}
            </div>
          </div>
          <div className="strength-item">
            <div className="strength-label">Languages</div>
            <div className={`strength-value ${data.language.length >= 2 ? 'good' : data.language.length >= 1 ? 'fair' : 'poor'}`}>
              {data.language.length >= 2 ? 'Multilingual' : data.language.length >= 1 ? 'Single' : 'None Set'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutMeSection;
