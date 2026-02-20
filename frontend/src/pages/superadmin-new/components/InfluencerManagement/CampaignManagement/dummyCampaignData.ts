export interface Campaign {
  id: string;
  title: string;
  brand: {
    name: string;
    logo: string;
    verified: boolean;
  };
  description: string;
  category: string;
  type: "Sponsored Post" | "Product Review" | "Story Mention" | "Video Content" | "Live Stream" | "Long-term Partnership";
  budget: {
    min: number;
    max: number;
    currency: "USD" | "EUR" | "GBP";
  };
  requirements: {
    minFollowers: number;
    platforms: string[];
    demographics: string[];
    location: string[];
    language: string[];
  };
  deliverables: string[];
  duration: {
    startDate: string;
    endDate: string;
    timeline: string;
  };
  status: "Active" | "Draft" | "Completed" | "Cancelled" | "Full";
  applications: {
    current: number;
    max: number;
  };
  engagement: {
    views: number;
    clicks: number;
    applications: number;
  };
  tags: string[];
  priority: "High" | "Medium" | "Low";
  createdDate: string;
  updatedDate: string;
  campaignDetails: {
    objectives: string[];
    targetAudience: string;
    keyMessages: string[];
    guidelines: string[];
    prohibitions: string[];
  };
  compensation: {
    type: "Fixed" | "Performance" | "Hybrid";
    baseAmount?: number;
    performanceBonus?: {
      metric: string;
      threshold: number;
      bonus: number;
    };
  };
  contact: {
    name: string;
    email: string;
    phone?: string;
  };
}

const generateDummyCampaigns = (): Campaign[] => {
  const brands = [
    { name: "TechGlow", logo: "🔥", verified: true },
    { name: "StyleMaven", logo: "👗", verified: true },
    { name: "FitLife Pro", logo: "💪", verified: false },
    { name: "GourmetDelight", logo: "🍽️", verified: true },
    { name: "TravelEase", logo: "✈️", verified: true },
    { name: "BeautyBloom", logo: "💄", verified: false },
    { name: "GamingZone", logo: "🎮", verified: true },
    { name: "EcoGreen", logo: "🌱", verified: true },
    { name: "FinanceWise", logo: "💰", verified: true },
    { name: "HealthFirst", logo: "🏥", verified: false }
  ];

  const categories = [
    "Technology", "Fashion", "Fitness", "Food & Beverage", "Travel", 
    "Beauty", "Gaming", "Lifestyle", "Finance", "Health"
  ];

  const platforms = ["Instagram", "YouTube", "TikTok", "Twitter", "LinkedIn", "Facebook"];
  const locations = ["United States", "United Kingdom", "Canada", "Australia", "Germany", "France", "Global"];
  const languages = ["English", "Spanish", "French", "German", "Italian", "Portuguese"];

  const campaigns: Campaign[] = [];

  for (let i = 1; i <= 25; i++) {
    const brand = brands[Math.floor(Math.random() * brands.length)];
    const category = categories[Math.floor(Math.random() * categories.length)];
    const campaignTypes = ["Sponsored Post", "Product Review", "Story Mention", "Video Content", "Live Stream", "Long-term Partnership"];
    const type = campaignTypes[Math.floor(Math.random() * campaignTypes.length)] as Campaign["type"];
    
    const minBudget = Math.floor(Math.random() * 1000) + 100;
    const maxBudget = minBudget + Math.floor(Math.random() * 2000) + 500;
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() + Math.floor(Math.random() * 30));
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + Math.floor(Math.random() * 60) + 7);

    const maxApplications = Math.floor(Math.random() * 50) + 5;
    const currentApplications = Math.floor(Math.random() * maxApplications);

    campaigns.push({
      id: `camp_${i.toString().padStart(3, '0')}`,
      title: generateCampaignTitle(brand.name, category, type),
      brand,
      description: generateCampaignDescription(brand.name, category, type),
      category,
      type,
      budget: {
        min: minBudget,
        max: maxBudget,
        currency: "USD"
      },
      requirements: {
        minFollowers: Math.floor(Math.random() * 50000) + 1000,
        platforms: platforms.slice(0, Math.floor(Math.random() * 3) + 1),
        demographics: ["18-35", "Female", "Male"][Math.floor(Math.random() * 3)] === "18-35" ? ["18-35"] : 
                     Math.random() > 0.5 ? ["Female"] : ["Male"],
        location: locations.slice(0, Math.floor(Math.random() * 3) + 1),
        language: languages.slice(0, Math.floor(Math.random() * 2) + 1)
      },
      deliverables: generateDeliverables(type),
      duration: {
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        timeline: `${Math.floor((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))} days`
      },
      status: ["Active", "Active", "Active", "Draft", "Full"][Math.floor(Math.random() * 5)] as Campaign["status"],
      applications: {
        current: currentApplications,
        max: maxApplications
      },
      engagement: {
        views: Math.floor(Math.random() * 10000) + 500,
        clicks: Math.floor(Math.random() * 1000) + 50,
        applications: currentApplications
      },
      tags: generateTags(category, type),
      priority: ["High", "Medium", "Low"][Math.floor(Math.random() * 3)] as Campaign["priority"],
      createdDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      updatedDate: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
      campaignDetails: {
        objectives: generateObjectives(type),
        targetAudience: generateTargetAudience(category),
        keyMessages: generateKeyMessages(brand.name, category),
        guidelines: generateGuidelines(type),
        prohibitions: generateProhibitions()
      },
      compensation: {
        type: ["Fixed", "Performance", "Hybrid"][Math.floor(Math.random() * 3)] as Campaign["compensation"]["type"],
        baseAmount: minBudget,
        performanceBonus: Math.random() > 0.5 ? {
          metric: "Engagement Rate",
          threshold: Math.floor(Math.random() * 5) + 2,
          bonus: Math.floor(Math.random() * 500) + 100
        } : undefined
      },
      contact: {
        name: generateContactName(),
        email: `${brand.name.toLowerCase().replace(/\s+/g, '')}@${brand.name.toLowerCase()}.com`,
        phone: Math.random() > 0.5 ? `+1 ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}` : undefined
      }
    });
  }

  return campaigns;
};

// Helper functions
const generateCampaignTitle = (brand: string, category: string, type: string): string => {
  const titles = [
    `${brand} ${type} Campaign`,
    `Promote ${brand}'s Latest ${category} Collection`,
    `${brand} Brand Ambassador Program`,
    `${category} Campaign with ${brand}`,
    `${brand} ${type} - ${category} Focus`,
    `Exclusive ${brand} Partnership Opportunity`,
    `${brand} Product Launch Campaign`,
    `${category} Influencer Campaign by ${brand}`
  ];
  return titles[Math.floor(Math.random() * titles.length)];
};

const generateCampaignDescription = (brand: string, category: string, type: string): string => {
  return `Join ${brand}'s exciting ${type.toLowerCase()} campaign in the ${category.toLowerCase()} space. We're looking for authentic creators to showcase our products and connect with their audience in meaningful ways. This campaign offers great exposure and competitive compensation for the right influencers.`;
};

const generateDeliverables = (type: string): string[] => {
  const baseDeliverables = {
    "Sponsored Post": ["1 Instagram post", "Story mentions", "Caption with hashtags"],
    "Product Review": ["Unboxing video", "Detailed review", "Before/after content"],
    "Story Mention": ["3 Instagram stories", "Swipe-up links", "Behind-the-scenes content"],
    "Video Content": ["30-60 second video", "High-quality footage", "Brand integration"],
    "Live Stream": ["30-minute live session", "Q&A segment", "Product demonstration"],
    "Long-term Partnership": ["Monthly content", "Brand ambassador status", "Exclusive access"]
  };
  return baseDeliverables[type as keyof typeof baseDeliverables] || ["Custom deliverables"];
};

const generateTags = (category: string, type: string): string[] => {
  const baseTags = [category.toLowerCase(), type.toLowerCase().replace(/\s+/g, '')];
  const additionalTags = ["trending", "collaboration", "partnership", "authentic", "creative", "engaging"];
  return [...baseTags, ...additionalTags.slice(0, Math.floor(Math.random() * 3) + 1)];
};

const generateObjectives = (type: string): string[] => {
  const objectives = [
    "Increase brand awareness",
    "Drive product sales",
    "Build authentic connections",
    "Showcase product features",
    "Generate user-generated content",
    "Expand target audience reach"
  ];
  return objectives.slice(0, Math.floor(Math.random() * 3) + 2);
};

const generateTargetAudience = (category: string): string => {
  const audiences = {
    "Technology": "Tech enthusiasts, early adopters, professionals aged 25-45",
    "Fashion": "Style-conscious individuals, fashion lovers aged 18-35",
    "Fitness": "Health and fitness enthusiasts, active lifestyle advocates",
    "Food & Beverage": "Food lovers, cooking enthusiasts, lifestyle consumers",
    "Travel": "Travel enthusiasts, adventure seekers, digital nomads",
    "Beauty": "Beauty and skincare enthusiasts, makeup lovers aged 16-40",
    "Gaming": "Gamers, esports fans, tech-savvy individuals aged 16-35",
    "Lifestyle": "General lifestyle audience, family-oriented consumers",
    "Finance": "Professionals, entrepreneurs, financially conscious individuals",
    "Health": "Health-conscious consumers, wellness enthusiasts"
  };
  return audiences[category as keyof typeof audiences] || "General audience";
};

const generateKeyMessages = (brand: string, category: string): string[] => {
  return [
    `${brand} is the leading choice in ${category.toLowerCase()}`,
    "Quality and innovation you can trust",
    "Authentic experiences with real results",
    "Join thousands of satisfied customers"
  ];
};

const generateGuidelines = (type: string): string[] => {
  return [
    "Maintain authentic voice and style",
    "Disclose partnership clearly",
    "Use provided hashtags",
    "Tag brand account",
    "Follow platform guidelines",
    "Submit content for approval before posting"
  ];
};

const generateProhibitions = (): string[] => {
  return [
    "No competitor mentions",
    "No controversial content",
    "No misleading claims",
    "No unauthorized modifications to brand assets"
  ];
};

const generateContactName = (): string => {
  const firstNames = ["Sarah", "Mike", "Emma", "David", "Lisa", "Chris", "Anna", "John", "Maria", "Alex"];
  const lastNames = ["Johnson", "Smith", "Brown", "Davis", "Wilson", "Miller", "Taylor", "Anderson", "Thomas", "Jackson"];
  return `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`;
};

export const dummyCampaigns = generateDummyCampaigns();
