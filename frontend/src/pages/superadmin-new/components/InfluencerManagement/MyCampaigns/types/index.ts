// Core Campaign Interface
export interface MyCampaign {
  id: string;
  title: string;
  brand: string;
  category: string;
  description: string;
  status: 'Active' | 'Pending' | 'Paused' | 'Completed' | 'Rejected' | 'Approved';
  timeline: {
    startDate: string;
    endDate: string;
    applicationDeadline?: string;
  };
  requirements: {
    minFollowers?: number;
    platforms: string[];
    ageRange?: {
      min: number;
      max: number;
    };
    location?: string[];
    contentType: string[];
  };
  compensation: {
    type: 'fixed' | 'commission' | 'hybrid';
    amount?: number;
    commissionRate?: number;
    perks?: string[];
  };
  performance: {
    clicks: number;
    conversions: number;
    impressions: number;
    engagement: number;
    reach: number;
  };
  earnings: {
    total: number;
    pending: number;
    paid: number;
    nextPaymentDate?: string;
  };
  links: {
    affiliate: string[];
    tracking: string[];
    social: {
      platform: string;
      url: string;
      performance?: {
        clicks: number;
        conversions: number;
      };
    }[];
  };
  assets: {
    images: string[];
    videos: string[];
    documents: string[];
    guidelines?: string;
  };
  contact: {
    brandManager: string;
    email: string;
    phone?: string;
  };
  analytics: {
    dailyStats: {
      date: string;
      clicks: number;
      conversions: number;
      earnings: number;
    }[];
    topPerformingContent: {
      platform: string;
      contentType: string;
      performance: number;
    }[];
  };
}

// Dashboard Statistics Interface
export interface MyCampaignsStats {
  totalCampaigns: number;
  activeCampaigns: number;
  completedCampaigns: number;
  pendingApplications: number;
  totalEarnings: number;
  pendingEarnings: number;
  paidEarnings: number;
  thisMonthEarnings: number;
  totalClicks: number;
  totalConversions: number;
  averageConversionRate: number;
  topPerformingCategory: string;
  insights: {
    title: string;
    description: string;
    type: 'positive' | 'negative' | 'neutral';
    trend?: number;
  }[];
}

// Analytics Data Interface
export interface AnalyticsData {
  overview: {
    totalClicks: number;
    totalConversions: number;
    totalEarnings: number;
    conversionRate: number;
    averageOrderValue: number;
    topTrafficSource: string;
  };
  timeSeriesData: {
    date: string;
    clicks: number;
    conversions: number;
    earnings: number;
    impressions: number;
  }[];
  platformBreakdown: {
    platform: string;
    clicks: number;
    conversions: number;
    earnings: number;
    conversionRate: number;
  }[];
  topPerformingCampaigns: {
    campaignId: string;
    campaignTitle: string;
    clicks: number;
    conversions: number;
    earnings: number;
  }[];
  contentPerformance: {
    contentType: string;
    engagement: number;
    reach: number;
    conversions: number;
  }[];
  audienceInsights: {
    demographics: {
      ageGroup: string;
      percentage: number;
    }[];
    interests: {
      category: string;
      affinity: number;
    }[];
    geographics: {
      country: string;
      percentage: number;
    }[];
  };
}

// Payment & Earnings Interface
export interface PaymentRecord {
  id: string;
  campaignId: string;
  campaignTitle: string;
  amount: number;
  type: 'commission' | 'fixed' | 'bonus';
  status: 'pending' | 'processing' | 'paid' | 'failed';
  dueDate: string;
  paidDate?: string;
  paymentMethod: string;
  transactionId?: string;
  taxInfo?: {
    taxRate: number;
    taxAmount: number;
    netAmount: number;
  };
}

// Social Sharing Interface
export interface SocialShareData {
  campaignId: string;
  platforms: {
    platform: 'facebook' | 'twitter' | 'instagram' | 'linkedin' | 'tiktok' | 'youtube';
    enabled: boolean;
    customMessage?: string;
    hashtags?: string[];
    scheduledTime?: string;
  }[];
  customContent: {
    images: string[];
    videos: string[];
    captions: string[];
  };
  trackingParams: {
    utm_source: string;
    utm_medium: string;
    utm_campaign: string;
    utm_content?: string;
  };
}

// Referral System Interface
export interface ReferralData {
  referralCode: string;
  referralLink: string;
  referredUsers: {
    id: string;
    name: string;
    email: string;
    signupDate: string;
    status: 'active' | 'inactive';
    earnings: number;
  }[];
  commissionStructure: {
    tier: number;
    minReferrals: number;
    commissionRate: number;
  }[];
  totalReferrals: number;
  totalCommission: number;
  pendingCommission: number;
}

// Quick Action Types
export type QuickActionType = 
  | 'generate-links' 
  | 'share' 
  | 'analytics' 
  | 'download-assets'
  | 'pause-campaign'
  | 'resume-campaign'
  | 'apply-campaign'
  | 'withdraw-application';

// Filter and Search Types
export interface CampaignFilters {
  status?: string;
  category?: string;
  minEarnings?: number;
  maxEarnings?: number;
  dateRange?: {
    start: string;
    end: string;
  };
  platform?: string;
  compensationType?: string;
}

export interface CampaignSearchParams {
  query: string;
  filters: CampaignFilters;
  sortBy: 'title' | 'brand' | 'status' | 'earnings' | 'performance' | 'endDate';
  sortOrder: 'asc' | 'desc';
  page: number;
  limit: number;
}
