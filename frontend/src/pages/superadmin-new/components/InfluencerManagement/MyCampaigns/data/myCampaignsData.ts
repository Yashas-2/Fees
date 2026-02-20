import { MyCampaign, MyCampaignsStats, AnalyticsData, PaymentRecord } from '../types';

// Sample My Campaigns Data
export const generateMyCampaigns = (): MyCampaign[] => [
  {
    id: "MC001",
    title: "Summer Fashion Collection 2025",
    brand: "StyleHub Fashion",
    category: "Fashion",
    description: "Promote our latest summer collection featuring sustainable and trendy outfits for young adults.",
    status: "Active",
    timeline: {
      startDate: "2025-06-01",
      endDate: "2025-08-31",
      applicationDeadline: "2025-05-15"
    },
    requirements: {
      minFollowers: 10000,
      platforms: ["Instagram", "TikTok", "YouTube"],
      ageRange: { min: 18, max: 35 },
      location: ["United States", "Canada"],
      contentType: ["Posts", "Stories", "Reels", "Videos"]
    },
    compensation: {
      type: "hybrid",
      amount: 500,
      commissionRate: 15,
      perks: ["Free products", "Early access to new collections"]
    },
    performance: {
      clicks: 12500,
      conversions: 187,
      impressions: 89000,
      engagement: 4200,
      reach: 67000
    },
    earnings: {
      total: 2840.50,
      pending: 450.00,
      paid: 2390.50,
      nextPaymentDate: "2025-09-15"
    },
    links: {
      affiliate: [
        "https://stylehub.com/summer2025?ref=MC001_1",
        "https://stylehub.com/summer2025?ref=MC001_2"
      ],
      tracking: [
        "https://track.stylehub.com/MC001_instagram",
        "https://track.stylehub.com/MC001_tiktok"
      ],
      social: [
        {
          platform: "Instagram",
          url: "https://instagram.com/stylehub_official",
          performance: { clicks: 8500, conversions: 123 }
        },
        {
          platform: "TikTok", 
          url: "https://tiktok.com/@stylehub",
          performance: { clicks: 4000, conversions: 64 }
        }
      ]
    },
    assets: {
      images: [
        "/assets/campaigns/MC001/hero-summer.jpg",
        "/assets/campaigns/MC001/product-grid.jpg",
        "/assets/campaigns/MC001/lifestyle-1.jpg"
      ],
      videos: [
        "/assets/campaigns/MC001/summer-collection-video.mp4",
        "/assets/campaigns/MC001/behind-scenes.mp4"
      ],
      documents: [
        "/assets/campaigns/MC001/brand-guidelines.pdf",
        "/assets/campaigns/MC001/content-brief.pdf"
      ],
      guidelines: "Focus on sustainable fashion messaging and authentic lifestyle content"
    },
    contact: {
      brandManager: "Sarah Johnson",
      email: "sarah.j@stylehub.com",
      phone: "+1-555-0123"
    },
    analytics: {
      dailyStats: [
        { date: "2025-08-25", clicks: 234, conversions: 3, earnings: 45.60 },
        { date: "2025-08-26", clicks: 189, conversions: 2, earnings: 32.40 },
        { date: "2025-08-27", clicks: 267, conversions: 4, earnings: 58.20 },
        { date: "2025-08-28", clicks: 298, conversions: 5, earnings: 67.50 }
      ],
      topPerformingContent: [
        { platform: "Instagram", contentType: "Reels", performance: 85 },
        { platform: "TikTok", contentType: "Videos", performance: 78 },
        { platform: "Instagram", contentType: "Stories", performance: 64 }
      ]
    }
  },
  {
    id: "MC002", 
    title: "Smart Home Tech Launch",
    brand: "TechNova Solutions",
    category: "Technology",
    description: "Introduce our revolutionary smart home automation system to tech-savvy audiences.",
    status: "Pending",
    timeline: {
      startDate: "2025-09-15",
      endDate: "2025-11-30",
      applicationDeadline: "2025-09-01"
    },
    requirements: {
      minFollowers: 25000,
      platforms: ["YouTube", "Instagram", "Twitter"],
      ageRange: { min: 25, max: 50 },
      location: ["United States", "United Kingdom", "Australia"],
      contentType: ["Reviews", "Tutorials", "Unboxing", "Live Demos"]
    },
    compensation: {
      type: "commission",
      commissionRate: 20,
      perks: ["Free smart home starter kit", "Technical support"]
    },
    performance: {
      clicks: 0,
      conversions: 0,
      impressions: 0,
      engagement: 0,
      reach: 0
    },
    earnings: {
      total: 0,
      pending: 0,
      paid: 0
    },
    links: {
      affiliate: [],
      tracking: [],
      social: []
    },
    assets: {
      images: [
        "/assets/campaigns/MC002/product-hero.jpg",
        "/assets/campaigns/MC002/tech-specs.jpg"
      ],
      videos: [
        "/assets/campaigns/MC002/product-demo.mp4"
      ],
      documents: [
        "/assets/campaigns/MC002/technical-specifications.pdf"
      ],
      guidelines: "Emphasize innovation and ease of use"
    },
    contact: {
      brandManager: "Michael Chen",
      email: "m.chen@technova.com",
      phone: "+1-555-0456"
    },
    analytics: {
      dailyStats: [],
      topPerformingContent: []
    }
  },
  {
    id: "MC003",
    title: "Wellness & Mindfulness App",
    brand: "ZenLife Wellness",
    category: "Lifestyle",
    description: "Share the benefits of our mindfulness and meditation app with wellness-focused communities.",
    status: "Completed",
    timeline: {
      startDate: "2025-03-01",
      endDate: "2025-05-31",
      applicationDeadline: "2025-02-15"
    },
    requirements: {
      minFollowers: 5000,
      platforms: ["Instagram", "YouTube", "TikTok"],
      ageRange: { min: 18, max: 45 },
      location: ["Global"],
      contentType: ["Educational", "Testimonials", "Guided Sessions"]
    },
    compensation: {
      type: "fixed",
      amount: 800,
      perks: ["Premium app access", "Wellness coaching session"]
    },
    performance: {
      clicks: 8900,
      conversions: 234,
      impressions: 45000,
      engagement: 2800,
      reach: 38000
    },
    earnings: {
      total: 1650.00,
      pending: 0,
      paid: 1650.00
    },
    links: {
      affiliate: [
        "https://zenlife.app/download?ref=MC003_1"
      ],
      tracking: [
        "https://track.zenlife.app/MC003_campaign"
      ],
      social: [
        {
          platform: "Instagram",
          url: "https://instagram.com/zenlife_official",
          performance: { clicks: 5400, conversions: 145 }
        },
        {
          platform: "YouTube",
          url: "https://youtube.com/zenlifewellness",
          performance: { clicks: 3500, conversions: 89 }
        }
      ]
    },
    assets: {
      images: [
        "/assets/campaigns/MC003/app-screenshots.jpg",
        "/assets/campaigns/MC003/meditation-scenes.jpg"
      ],
      videos: [
        "/assets/campaigns/MC003/app-walkthrough.mp4"
      ],
      documents: [
        "/assets/campaigns/MC003/wellness-content-guide.pdf"
      ],
      guidelines: "Promote authentic wellness and self-care messaging"
    },
    contact: {
      brandManager: "Emma Rodriguez",
      email: "emma.r@zenlife.app",
      phone: "+1-555-0789"
    },
    analytics: {
      dailyStats: [
        { date: "2025-05-28", clicks: 156, conversions: 8, earnings: 0 },
        { date: "2025-05-29", clicks: 134, conversions: 6, earnings: 0 },
        { date: "2025-05-30", clicks: 178, conversions: 9, earnings: 0 },
        { date: "2025-05-31", clicks: 201, conversions: 12, earnings: 0 }
      ],
      topPerformingContent: [
        { platform: "Instagram", contentType: "Educational", performance: 92 },
        { platform: "YouTube", contentType: "Guided Sessions", performance: 88 },
        { platform: "TikTok", contentType: "Testimonials", performance: 76 }
      ]
    }
  }
];

// Dashboard Statistics
export const generateMyCampaignsStats = (): MyCampaignsStats => ({
  totalCampaigns: 3,
  activeCampaigns: 1,
  completedCampaigns: 1,
  pendingApplications: 1,
  totalEarnings: 4490.50,
  pendingEarnings: 450.00,
  paidEarnings: 4040.50,
  thisMonthEarnings: 1203.70,
  totalClicks: 21400,
  totalConversions: 421,
  averageConversionRate: 1.97,
  topPerformingCategory: "Fashion",
  insights: [
    {
      title: "Strong Performance in Fashion",
      description: "Your fashion campaigns are performing 23% above average",
      type: "positive",
      trend: 23
    },
    {
      title: "Opportunity in Tech",
      description: "Tech campaigns show high engagement potential",
      type: "neutral"
    },
    {
      title: "Payment Processing",
      description: "$450 pending payment will be processed on Sept 15th",
      type: "neutral"
    }
  ]
});

// Analytics Data
export const generateAnalyticsData = (): AnalyticsData => ({
  overview: {
    totalClicks: 21400,
    totalConversions: 421,
    totalEarnings: 4490.50,
    conversionRate: 1.97,
    averageOrderValue: 10.67,
    topTrafficSource: "Instagram"
  },
  timeSeriesData: [
    { date: "2025-08-22", clicks: 445, conversions: 8, earnings: 89.40, impressions: 2300 },
    { date: "2025-08-23", clicks: 523, conversions: 12, earnings: 134.50, impressions: 2800 },
    { date: "2025-08-24", clicks: 398, conversions: 6, earnings: 67.20, impressions: 2100 },
    { date: "2025-08-25", clicks: 234, conversions: 3, earnings: 45.60, impressions: 1800 },
    { date: "2025-08-26", clicks: 189, conversions: 2, earnings: 32.40, impressions: 1500 },
    { date: "2025-08-27", clicks: 267, conversions: 4, earnings: 58.20, impressions: 1900 },
    { date: "2025-08-28", clicks: 298, conversions: 5, earnings: 67.50, impressions: 2200 }
  ],
  platformBreakdown: [
    { platform: "Instagram", clicks: 12800, conversions: 268, earnings: 2890.40, conversionRate: 2.09 },
    { platform: "TikTok", clicks: 4000, conversions: 64, earnings: 720.30, conversionRate: 1.60 },
    { platform: "YouTube", clicks: 3500, conversions: 89, earnings: 879.80, conversionRate: 2.54 },
    { platform: "Twitter", clicks: 1100, conversions: 0, earnings: 0, conversionRate: 0 }
  ],
  topPerformingCampaigns: [
    { campaignId: "MC001", campaignTitle: "Summer Fashion Collection 2025", clicks: 12500, conversions: 187, earnings: 2840.50 },
    { campaignId: "MC003", campaignTitle: "Wellness & Mindfulness App", clicks: 8900, conversions: 234, earnings: 1650.00 },
    { campaignId: "MC002", campaignTitle: "Smart Home Tech Launch", clicks: 0, conversions: 0, earnings: 0 }
  ],
  contentPerformance: [
    { contentType: "Reels", engagement: 4200, reach: 67000, conversions: 123 },
    { contentType: "Videos", engagement: 2800, reach: 45000, conversions: 89 },
    { contentType: "Posts", engagement: 1900, reach: 32000, conversions: 64 },
    { contentType: "Stories", engagement: 1500, reach: 28000, conversions: 45 }
  ],
  audienceInsights: {
    demographics: [
      { ageGroup: "18-24", percentage: 35 },
      { ageGroup: "25-34", percentage: 45 },
      { ageGroup: "35-44", percentage: 15 },
      { ageGroup: "45+", percentage: 5 }
    ],
    interests: [
      { category: "Fashion", affinity: 92 },
      { category: "Technology", affinity: 78 },
      { category: "Wellness", affinity: 85 },
      { category: "Lifestyle", affinity: 73 }
    ],
    geographics: [
      { country: "United States", percentage: 65 },
      { country: "Canada", percentage: 20 },
      { country: "United Kingdom", percentage: 10 },
      { country: "Australia", percentage: 5 }
    ]
  }
});

// Payment Records
export const generatePaymentRecords = (): PaymentRecord[] => [
  {
    id: "PAY001",
    campaignId: "MC001",
    campaignTitle: "Summer Fashion Collection 2025",
    amount: 450.00,
    type: "commission",
    status: "pending",
    dueDate: "2025-09-15",
    paymentMethod: "Bank Transfer",
    taxInfo: {
      taxRate: 0.24,
      taxAmount: 108.00,
      netAmount: 342.00
    }
  },
  {
    id: "PAY002",
    campaignId: "MC001",
    campaignTitle: "Summer Fashion Collection 2025",
    amount: 500.00,
    type: "fixed",
    status: "paid",
    dueDate: "2025-08-15",
    paidDate: "2025-08-15",
    paymentMethod: "PayPal",
    transactionId: "TXN123456789"
  },
  {
    id: "PAY003",
    campaignId: "MC003",
    campaignTitle: "Wellness & Mindfulness App",
    amount: 800.00,
    type: "fixed",
    status: "paid",
    dueDate: "2025-06-15",
    paidDate: "2025-06-15",
    paymentMethod: "Bank Transfer",
    transactionId: "TXN987654321"
  }
];
