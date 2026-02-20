import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { 
  Upload, 
  Phone, 
  Mail, 
  CheckCircle, 
  XCircle, 
  Send, 
  MapPin,
  Trash2 
} from "lucide-react";
import "./BasicInfoSection.css";

interface BasicInfoData {
  name: string;
  phone: string;
  phoneVerified: boolean;
  email: string;
  emailVerified: boolean;
  profilePhoto: string;
  country: string;
  city: string;
}

interface BasicInfoSectionProps {
  data: BasicInfoData;
  onChange: (data: Partial<BasicInfoData>) => void;
  errors: Record<string, string>;
}

const BasicInfoSection: React.FC<BasicInfoSectionProps> = ({
  data,
  onChange,
  errors
}) => {
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const [emailVerificationSent, setEmailVerificationSent] = useState(false);

  const countries = [
    "United States", "Canada", "United Kingdom", "Australia", "Germany", 
    "France", "India", "Japan", "South Korea", "Brazil", "Mexico", 
    "Spain", "Italy", "Netherlands", "Sweden", "Norway", "Singapore"
  ];

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }

      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file');
        return;
      }

      // Convert to base64 for immediate display and storage
      const reader = new FileReader();
      reader.onload = (e) => {
        const base64 = e.target?.result as string;
        onChange({ profilePhoto: base64 });
      };
      reader.onerror = () => {
        alert('Error reading file');
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    onChange({ profilePhoto: '' });
  };

  const sendPhoneOtp = () => {
    // Simulate OTP sending
    setPhoneOtpSent(true);
    // In real app, call API to send OTP
    console.log("Sending OTP to:", data.phone);
  };

  const sendEmailVerification = () => {
    // Simulate email verification sending
    setEmailVerificationSent(true);
    // In real app, call API to send verification email
    console.log("Sending verification email to:", data.email);
  };

  return (
    <div className="basic-info-section">
      <div className="basic-info-grid">
        {/* Name Field */}
        <div className="basic-info-field">
          <Label htmlFor="name" className={errors.name ? "text-red-600" : ""}>
            Full Name *
          </Label>
          <Input
            id="name"
            type="text"
            value={data.name}
            onChange={(e) => onChange({ name: e.target.value })}
            placeholder="Enter full name"
            className={errors.name ? "border-red-500" : ""}
          />
          {errors.name && (
            <span className="text-red-500 text-sm">{errors.name}</span>
          )}
        </div>

        {/* Phone Field with OTP */}
        <div className="basic-info-field">
          <Label htmlFor="phone" className={errors.phone ? "text-red-600" : ""}>
            Phone Number *
          </Label>
          <div className="flex gap-2">
            <Input
              id="phone"
              type="tel"
              value={data.phone}
              onChange={(e) => onChange({ phone: e.target.value })}
              placeholder="+91 7483868010"
              className={`flex-1 ${errors.phone ? "border-red-500" : ""}`}
            />
            {data.phone && !data.phoneVerified && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={sendPhoneOtp}
                disabled={phoneOtpSent}
              >
                <Send className="h-4 w-4 mr-1" />
                {phoneOtpSent ? "OTP Sent" : "Send OTP"}
              </Button>
            )}
          </div>
          <div className="flex items-center gap-2 mt-1">
            {data.phoneVerified ? (
              <Badge className="bg-green-100 text-green-800">
                <CheckCircle className="h-3 w-3 mr-1" />
                Verified
              </Badge>
            ) : (
              <Badge className="bg-orange-100 text-orange-800">
                <XCircle className="h-3 w-3 mr-1" />
                Not Verified
              </Badge>
            )}
          </div>
          {errors.phone && (
            <span className="text-red-500 text-sm">{errors.phone}</span>
          )}
        </div>

        {/* Email Field with Verification */}
        <div className="basic-info-field">
          <Label htmlFor="email" className={errors.email ? "text-red-600" : ""}>
            Email Address *
          </Label>
          <div className="flex gap-2">
            <Input
              id="email"
              type="email"
              value={data.email}
              onChange={(e) => onChange({ email: e.target.value })}
              placeholder="your.email@example.com"
              className={`flex-1 ${errors.email ? "border-red-500" : ""}`}
            />
            {data.email && !data.emailVerified && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={sendEmailVerification}
                disabled={emailVerificationSent}
              >
                <Mail className="h-4 w-4 mr-1" />
                {emailVerificationSent ? "Email Sent" : "Verify"}
              </Button>
            )}
          </div>
          <div className="flex items-center gap-2 mt-1">
            {data.emailVerified ? (
              <Badge className="bg-green-100 text-green-800">
                <CheckCircle className="h-3 w-3 mr-1" />
                Verified
              </Badge>
            ) : (
              <Badge className="bg-orange-100 text-orange-800">
                <XCircle className="h-3 w-3 mr-1" />
                Not Verified
              </Badge>
            )}
          </div>
          {errors.email && (
            <span className="text-red-500 text-sm">{errors.email}</span>
          )}
        </div>

        {/* Country Field */}
        <div className="basic-info-field">
          <Label htmlFor="country" className={errors.country ? "text-red-600" : ""}>
            Country *
          </Label>
          <select
            id="country"
            value={data.country}
            onChange={(e) => onChange({ country: e.target.value })}
            className={`w-full p-2 border rounded-md ${errors.country ? "border-red-500" : "border-gray-300"}`}
          >
            <option value="">Select Country</option>
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
          {errors.country && (
            <span className="text-red-500 text-sm">{errors.country}</span>
          )}
        </div>

        {/* City Field */}
        <div className="basic-info-field">
          <Label htmlFor="city" className={errors.city ? "text-red-600" : ""}>
            City *
          </Label>
          <Input
            id="city"
            type="text"
            value={data.city}
            onChange={(e) => onChange({ city: e.target.value })}
            placeholder="Enter city"
            className={errors.city ? "border-red-500" : ""}
          />
          {errors.city && (
            <span className="text-red-500 text-sm">{errors.city}</span>
          )}
        </div>

        {/* Profile Photo Upload */}
        <div className="basic-info-field basic-info-photo-upload">
          <Label htmlFor="profilePhoto">Profile Photo</Label>
          <div className="profile-photo-container">
            {data.profilePhoto ? (
              <div className="profile-photo-preview">
                <img
                  src={data.profilePhoto}
                  alt="Profile"
                  className="w-32 h-32 rounded-full object-cover border-4 border-gray-200 shadow-lg"
                  onError={(e) => {
                    console.error('Image failed to load:', data.profilePhoto);
                    e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik02NCA4NEM3Ni44MTA3IDg0IDg3LjIgNzMuNjEwNyA4Ny4yIDYwLjhDODcuMiA0Ny45ODkzIDc2LjgxMDcgMzcuNiA2NCAzNy42QzUxLjE4OTMgMzcuNiA0MC44IDQ3Ljk4OTMgNDAuOCA2MC44QzQwLjggNzMuNjEwNyA1MS4xODkzIDg0IDY0IDg0WiIgZmlsbD0iIzlDQTNBRiIvPgo8cGF0aCBkPSJNMjAgMTAwLjhDMjAgODguNTMzMyAzMC41MzMzIDc4IDQyLjggNzhIODUuMkM5Ny40NjY3IDc4IDEwOCA4OC41MzMzIDEwOCAxMDAuOFYxMjhIMjBWMTAwLjhaIiBmaWxsPSIjOUNBM0FGIi8+Cjwvc3ZnPgo=';
                  }}
                />
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => document.getElementById('photo-upload')?.click()}
                  >
                    <Upload className="h-4 w-4 mr-1" />
                    Change Photo
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={removePhoto}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4 mr-1" />
                    Remove
                  </Button>
                </div>
              </div>
            ) : (
              <div className="profile-photo-upload-area">
                <div className="upload-placeholder">
                  <Upload className="h-8 w-8 text-gray-400 mb-2" />
                  <p className="text-sm text-gray-600 mb-2">Upload Profile Photo</p>
                  <p className="text-xs text-gray-500 mb-3">JPG, PNG or GIF, max 5MB</p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => document.getElementById('photo-upload')?.click()}
                  >
                    Choose File
                  </Button>
                </div>
              </div>
            )}
            <input
              id="photo-upload"
              type="file"
              accept="image/jpeg,image/png,image/gif,image/webp"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Recommended: Square image, at least 200x200px, max 5MB
          </p>
        </div>
      </div>

      {/* OTP Verification Modal (if needed) */}
      {phoneOtpSent && !data.phoneVerified && (
        <div className="otp-verification">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
            <h4 className="font-medium text-blue-800 mb-2">Phone Verification</h4>
            <p className="text-sm text-blue-600 mb-3">
              Enter the 6-digit code sent to {data.phone}
            </p>
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Enter OTP"
                maxLength={6}
                className="flex-1"
              />
              <Button size="sm" onClick={() => onChange({ phoneVerified: true })}>
                Verify
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Email Verification Notice */}
      {emailVerificationSent && !data.emailVerified && (
        <div className="email-verification">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-4">
            <h4 className="font-medium text-green-800 mb-2">Email Verification</h4>
            <p className="text-sm text-green-600">
              Verification email sent to {data.email}. Please check your inbox and click the verification link.
            </p>
            <Button
              size="sm"
              variant="outline"
              className="mt-2"
              onClick={() => onChange({ emailVerified: true })}
            >
              Mark as Verified (Demo)
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BasicInfoSection;
