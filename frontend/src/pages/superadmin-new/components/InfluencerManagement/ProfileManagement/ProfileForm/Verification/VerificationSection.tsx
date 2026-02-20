import React, { useState, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  Upload, 
  FileText, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Eye,
  X,
  IdCard,
  Home,
  CreditCard
} from "lucide-react";
import "./VerificationSection.css";

interface VerificationDocument {
  type: "identity" | "address" | "tax";
  file: File | null;
  fileName: string;
  status: "pending" | "verified" | "rejected";
  uploadDate: string;
  rejectionReason?: string;
}

interface VerificationData {
  kycStatus: "not_started" | "pending" | "verified" | "rejected";
  documents: VerificationDocument[];
  taxId: string;
  businessRegistration: string;
  verificationNotes: string;
}

interface VerificationSectionProps {
  data: VerificationData;
  onChange: (data: VerificationData) => void;
  errors: Record<string, string>;
}

const VerificationSection: React.FC<VerificationSectionProps> = ({
  data,
  onChange,
  errors
}) => {
  const [dragOver, setDragOver] = useState<string | null>(null);
  const fileInputRefs = {
    identity: useRef<HTMLInputElement>(null),
    address: useRef<HTMLInputElement>(null),
    tax: useRef<HTMLInputElement>(null)
  };

  const documentTypes = [
    {
      type: "identity" as const,
      title: "Identity Verification",
      icon: <IdCard className="h-5 w-5" />,
      description: "Government-issued photo ID (Passport, Driver's License, National ID)",
      required: true,
      acceptedFormats: ".jpg,.jpeg,.png,.pdf",
      maxSize: "5MB"
    },
    {
      type: "address" as const,
      title: "Address Verification",
      icon: <Home className="h-5 w-5" />,
      description: "Utility bill, bank statement, or official document with your address",
      required: true,
      acceptedFormats: ".jpg,.jpeg,.png,.pdf",
      maxSize: "5MB"
    },
    {
      type: "tax" as const,
      title: "Tax Information",
      icon: <CreditCard className="h-5 w-5" />,
      description: "Tax ID document or business registration (if applicable)",
      required: false,
      acceptedFormats: ".jpg,.jpeg,.png,.pdf",
      maxSize: "5MB"
    }
  ];

  const updateField = (field: keyof VerificationData, value: any) => {
    console.log("Updating verification field:", field, value);
    onChange({
      ...data,
      [field]: value
    });
  };

  const handleFileUpload = (type: "identity" | "address" | "tax", file: File) => {
    console.log("File upload initiated:", type, file.name);
    
    if (file.size > 5 * 1024 * 1024) { // 5MB limit
      alert("File size must be less than 5MB");
      return;
    }

    const newDocument: VerificationDocument = {
      type,
      file,
      fileName: file.name,
      status: "pending",
      uploadDate: new Date().toISOString(),
    };

    const updatedDocuments = data.documents.filter(doc => doc.type !== type);
    updatedDocuments.push(newDocument);

    console.log("Updating documents:", updatedDocuments);
    updateField('documents', updatedDocuments);
    
    // Update KYC status
    if (data.kycStatus === "not_started") {
      updateField('kycStatus', "pending");
    }
  };

  const removeDocument = (type: "identity" | "address" | "tax") => {
    const updatedDocuments = data.documents.filter(doc => doc.type !== type);
    updateField('documents', updatedDocuments);
  };

  const handleDragOver = (e: React.DragEvent, type: string) => {
    e.preventDefault();
    setDragOver(type);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(null);
  };

  const handleDrop = (e: React.DragEvent, type: "identity" | "address" | "tax") => {
    e.preventDefault();
    setDragOver(null);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(type, files[0]);
    }
  };

  const getDocumentByType = (type: "identity" | "address" | "tax") => {
    return data.documents.find(doc => doc.type === type);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle2 className="h-4 w-4 text-green-600" />;
      case "pending":
        return <Clock className="h-4 w-4 text-orange-600" />;
      case "rejected":
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      default:
        return <FileText className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
        return "bg-green-100 text-green-800 border-green-200";
      case "pending":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "rejected":
        return "bg-red-100 text-red-800 border-red-200";
      case "not_verified":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getOverallStatus = () => {
    if (data.kycStatus === "not_started" || data.documents.length === 0) {
      return "not_verified";
    }
    
    const requiredDocs = data.documents.filter(doc => 
      documentTypes.find(type => type.type === doc.type)?.required
    );
    
    if (requiredDocs.length === 0) return "not_verified";
    if (requiredDocs.every(doc => doc.status === "verified")) return "verified";
    if (requiredDocs.some(doc => doc.status === "rejected")) return "rejected";
    return "pending";
  };

  const calculateProgress = () => {
    const requiredTypes = documentTypes.filter(type => type.required).length;
    const uploadedRequired = data.documents.filter(doc => 
      documentTypes.find(type => type.type === doc.type && type.required)
    ).length;
    
    return Math.round((uploadedRequired / requiredTypes) * 100);
  };

  return (
    <div className="verification-section">
      {/* Verification Status Header */}
      <div className="verification-header">
        <div className="status-overview">
          <div className="status-icon">
            <Shield className="h-6 w-6" />
          </div>
          <div className="status-content">
            <h3 className="text-lg font-semibold">Account Verification</h3>
            <p className="text-sm text-gray-600">
              Complete your verification to access all platform features and increase trust with brands.
            </p>
          </div>
          <div className="status-badge">
            <Badge className={getStatusColor(getOverallStatus())}>
              {getStatusIcon(getOverallStatus())}
              <span className="ml-1 capitalize">
                {getOverallStatus() === "not_verified" ? "Not Verified" : 
                 getOverallStatus().replace('_', ' ')}
              </span>
            </Badge>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="progress-container">
          <div className="progress-header">
            <span className="text-sm font-medium">Verification Progress</span>
            <span className="text-sm text-gray-600">{calculateProgress()}% Complete</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${calculateProgress()}%` }}
            />
          </div>
        </div>
      </div>

      {/* Document Upload Sections */}
      <div className="documents-grid">
        {documentTypes.map((docType) => {
          const document = getDocumentByType(docType.type);
          const isDraggedOver = dragOver === docType.type;

          return (
            <div key={docType.type} className="document-upload-card">
              <div className="document-header">
                <div className="document-title">
                  {docType.icon}
                  <span>{docType.title}</span>
                  {docType.required && <span className="text-red-500">*</span>}
                </div>
                {document && (
                  <div className="document-status">
                    {getStatusIcon(document.status)}
                  </div>
                )}
              </div>

              <p className="document-description">{docType.description}</p>

              {!document ? (
                <div
                  className={`upload-area ${isDraggedOver ? 'drag-over' : ''}`}
                  onDragOver={(e) => handleDragOver(e, docType.type)}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, docType.type)}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    fileInputRefs[docType.type]?.current?.click();
                  }}
                >
                  <Upload className="h-8 w-8 text-gray-400 mb-2" />
                  <div className="upload-text">
                    <span className="font-medium">Click to upload</span> or drag and drop
                  </div>
                  <div className="upload-requirements">
                    {docType.acceptedFormats} • Max {docType.maxSize}
                  </div>
                  
                  <input
                    ref={fileInputRefs[docType.type]}
                    type="file"
                    accept={docType.acceptedFormats}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleFileUpload(docType.type, file);
                    }}
                    className="hidden"
                  />
                </div>
              ) : (
                <div className="uploaded-document">
                  <div className="document-info">
                    <FileText className="h-5 w-5 text-blue-600" />
                    <div className="document-details">
                      <div className="document-name">{document.fileName}</div>
                      <div className="document-meta">
                        Uploaded on {new Date(document.uploadDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  
                  <div className="document-actions">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        removeDocument(docType.type);
                      }}
                    >
                      <X className="h-4 w-4 mr-1" />
                      Remove
                    </Button>
                  </div>

                  {document.status === "rejected" && document.rejectionReason && (
                    <div className="rejection-notice">
                      <AlertCircle className="h-4 w-4 text-red-600" />
                      <span className="text-sm text-red-600">{document.rejectionReason}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Additional Information */}
      <div className="additional-info">
        <div className="info-grid">
          <div className="info-field">
            <Label htmlFor="tax-id">Tax ID / SSN (Optional)</Label>
            <Input
              id="tax-id"
              value={data.taxId}
              onChange={(e) => updateField('taxId', e.target.value)}
              placeholder="XXX-XX-XXXX"
              className={errors.taxId ? "border-red-500" : ""}
            />
            <p className="text-xs text-gray-500 mt-1">
              Required for tax reporting on earnings above $600
            </p>
          </div>

          <div className="info-field">
            <Label htmlFor="business-reg">Business Registration (Optional)</Label>
            <Input
              id="business-reg"
              value={data.businessRegistration}
              onChange={(e) => updateField('businessRegistration', e.target.value)}
              placeholder="Business registration number"
              className={errors.businessRegistration ? "border-red-500" : ""}
            />
            <p className="text-xs text-gray-500 mt-1">
              For business influencers or content creators
            </p>
          </div>
        </div>

        <div className="notes-field">
          <Label htmlFor="verification-notes">Additional Notes (Optional)</Label>
          <textarea
            id="verification-notes"
            value={data.verificationNotes}
            onChange={(e) => updateField('verificationNotes', e.target.value)}
            placeholder="Any additional information for the verification team..."
            className="w-full p-3 border border-gray-300 rounded-md resize-none"
            rows={3}
          />
        </div>
      </div>

      {/* Processing Timeline */}
      {data.documents.length > 0 && (
        <div className="processing-timeline">
          <h4 className="font-medium mb-3">What's Next?</h4>
          <div className="timeline-steps">
            <div className="timeline-step completed">
              <div className="step-icon">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div className="step-content">
                <div className="font-medium">Documents Uploaded</div>
                <div className="text-sm text-gray-600">Your documents have been received</div>
              </div>
            </div>
            <div className={`timeline-step ${getOverallStatus() !== 'pending' ? 'completed' : 'active'}`}>
              <div className="step-icon">
                {getOverallStatus() !== 'pending' ? 
                  <CheckCircle2 className="h-4 w-4" /> : 
                  <Clock className="h-4 w-4" />
                }
              </div>
              <div className="step-content">
                <div className="font-medium">Under Review</div>
                <div className="text-sm text-gray-600">We're verifying your documents (1-3 business days)</div>
              </div>
            </div>
            <div className={`timeline-step ${getOverallStatus() === 'verified' ? 'completed' : ''}`}>
              <div className="step-icon">
                {getOverallStatus() === 'verified' ? 
                  <CheckCircle2 className="h-4 w-4" /> : 
                  <Clock className="h-4 w-4" />
                }
              </div>
              <div className="step-content">
                <div className="font-medium">Verification Complete</div>
                <div className="text-sm text-gray-600">Your account will be fully verified</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VerificationSection;
