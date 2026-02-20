export interface SocialLink {
  platform: string;
  url: string;
  followerCount?: number;
  verified?: boolean;
}

export interface InfluencerProfile {
  id: string;
  name: string;
  phone: string;
  phoneVerified: boolean;
  email: string;
  emailVerified: boolean;
  profilePhoto: string;
  socialLinks: SocialLink[];
  categories: string[];
  customInterests: string[];
  bio: string;
  experience: "Beginner" | "Intermediate" | "Pro";
  audienceReach: {
    youtubeSubscribers: number;
    instagramFollowers: number;
    averageViews: number;
    totalReach: number;
  };
  verification: {
    status: "Pending" | "Approved" | "Rejected";
    documentsUploaded: boolean;
    kycVerified: boolean;
    verificationDate?: string;
    rejectionReason?: string;
  };
  status: "Active" | "Inactive" | "Pending" | "Suspended";
  createdDate: string;
  lastActive: string;
  campaigns: {
    total: number;
    active: number;
    completed: number;
  };
  earnings: {
    total: number;
    pending: number;
    paid: number;
  };
  rating: number;
  country: string;
  city: string;
  language: string[];
  niche: string[];
}

// Generate realistic influencer data
export const generateDummyInfluencers = (): InfluencerProfile[] => {
  const influencers: InfluencerProfile[] = [];
  
  const firstNames = [
    "Alex", "Sarah", "Michael", "Emma", "James", "Olivia", "David", "Sophia", "Daniel", "Isabella",
    "Matthew", "Charlotte", "Christopher", "Amelia", "Andrew", "Mia", "Joshua", "Harper", "Ryan", "Evelyn",
    "Tyler", "Abigail", "Noah", "Emily", "Luke", "Madison", "Gabriel", "Scarlett", "Isaac", "Victoria",
    "Nathan", "Aria", "Caleb", "Grace", "John", "Chloe", "Samuel", "Camila", "Benjamin", "Penelope",
    "Jacob", "Riley", "Ethan", "Layla", "Alexander", "Lillian", "Nicholas", "Nora", "William", "Zoey"
  ];

  const lastNames = [
    "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez",
    "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin",
    "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson",
    "Walker", "Young", "Allen", "King", "Wright", "Scott", "Torres", "Nguyen", "Hill", "Flores",
    "Green", "Adams", "Nelson", "Baker", "Hall", "Rivera", "Campbell", "Mitchell", "Carter", "Roberts"
  ];

  const categories = [
    "Technology", "Fitness", "Education", "Fashion", "Gaming", "Food", "Travel", "Beauty", "Lifestyle",
    "Business", "Health", "Sports", "Music", "Art", "Photography", "Dance", "Comedy", "News", "Science", "DIY"
  ];

  const countries = [
    "United States", "Canada", "United Kingdom", "Australia", "Germany", "France", "India", "Japan",
    "South Korea", "Brazil", "Mexico", "Spain", "Italy", "Netherlands", "Sweden", "Norway", "Singapore"
  ];

  const cities = {
    "United States": ["New York", "Los Angeles", "Chicago", "Houston", "Miami"],
    "Canada": ["Toronto", "Vancouver", "Montreal", "Calgary", "Ottawa"],
    "United Kingdom": ["London", "Manchester", "Birmingham", "Edinburgh", "Liverpool"],
    "Australia": ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide"],
    "Germany": ["Berlin", "Munich", "Hamburg", "Frankfurt", "Cologne"],
    "France": ["Paris", "Lyon", "Marseille", "Toulouse", "Nice"],
    "India": ["Mumbai", "Delhi", "Bangalore", "Chennai", "Kolkata"],
    "Japan": ["Tokyo", "Osaka", "Kyoto", "Yokohama", "Nagoya"]
  };

  const languages = [
    "English", "Spanish", "French", "German", "Italian", "Portuguese", "Japanese", "Korean",
    "Chinese", "Hindi", "Arabic", "Russian", "Dutch", "Swedish", "Norwegian"
  ];

  const platforms = ["YouTube", "Instagram", "TikTok", "Twitter", "Blog/Website", "LinkedIn", "Facebook"];

  // Generate 150 realistic influencer profiles
  for (let i = 1; i <= 150; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const name = `${firstName} ${lastName}`;
    const country = countries[Math.floor(Math.random() * countries.length)];
    const cityList = cities[country as keyof typeof cities] || ["Unknown City"];
    const city = cityList[Math.floor(Math.random() * cityList.length)];
    
    // Generate social links
    const numPlatforms = Math.floor(Math.random() * 4) + 2; // 2-5 platforms
    const selectedPlatforms = platforms.sort(() => 0.5 - Math.random()).slice(0, numPlatforms);
    
    const socialLinks: SocialLink[] = selectedPlatforms.map(platform => {
      let followerCount = 0;
      
      switch (platform) {
        case "YouTube":
          followerCount = Math.floor(Math.random() * 500000) + 1000;
          break;
        case "Instagram":
          followerCount = Math.floor(Math.random() * 1000000) + 5000;
          break;
        case "TikTok":
          followerCount = Math.floor(Math.random() * 2000000) + 10000;
          break;
        case "Twitter":
          followerCount = Math.floor(Math.random() * 300000) + 500;
          break;
        default:
          followerCount = Math.floor(Math.random() * 100000) + 100;
      }

      return {
        platform,
        url: `https://${platform.toLowerCase().replace('/', '')}.com/${firstName.toLowerCase()}${lastName.toLowerCase()}`,
        followerCount,
        verified: Math.random() > 0.7
      };
    });

    // Generate categories and interests
    const numCategories = Math.floor(Math.random() * 3) + 2; // 2-4 categories
    const selectedCategories = categories.sort(() => 0.5 - Math.random()).slice(0, numCategories);
    const customInterests = [
      "Sustainable Living", "Mental Health", "Entrepreneurship", "Cooking", "Pets",
      "Parenting", "Finance", "Productivity", "Self-improvement", "Meditation"
    ].sort(() => 0.5 - Math.random()).slice(0, Math.floor(Math.random() * 3));

    // Generate audience reach
    const totalFollowers = socialLinks.reduce((sum, link) => sum + (link.followerCount || 0), 0);
    const youtubeLink = socialLinks.find(link => link.platform === "YouTube");
    const instagramLink = socialLinks.find(link => link.platform === "Instagram");
    
    const audienceReach = {
      youtubeSubscribers: youtubeLink?.followerCount || 0,
      instagramFollowers: instagramLink?.followerCount || 0,
      averageViews: Math.floor(totalFollowers * (Math.random() * 0.1 + 0.05)), // 5-15% engagement
      totalReach: totalFollowers
    };

    // Generate verification status
    const verificationStatuses: ("Pending" | "Approved" | "Rejected")[] = ["Pending", "Approved", "Rejected"];
    const verificationStatus = verificationStatuses[Math.floor(Math.random() * verificationStatuses.length)];
    const documentsUploaded = Math.random() > 0.2; // 80% have uploaded documents
    
    const verification = {
      status: verificationStatus,
      documentsUploaded,
      kycVerified: verificationStatus === "Approved",
      verificationDate: verificationStatus === "Approved" ? 
        new Date(Date.now() - Math.floor(Math.random() * 90) * 24 * 60 * 60 * 1000).toISOString() : undefined,
      rejectionReason: verificationStatus === "Rejected" ? 
        ["Incomplete documents", "Photo quality issues", "Information mismatch", "Age verification failed"][Math.floor(Math.random() * 4)] : undefined
    };

    // Generate status based on verification
    let status: "Active" | "Inactive" | "Pending" | "Suspended";
    if (verification.status === "Approved") {
      status = Math.random() > 0.1 ? "Active" : "Inactive";
    } else if (verification.status === "Rejected") {
      status = "Suspended";
    } else {
      status = "Pending";
    }

    // Generate campaigns and earnings
    const campaignsTotal = Math.floor(Math.random() * 50) + 1;
    const campaignsActive = Math.floor(campaignsTotal * 0.3);
    const campaignsCompleted = campaignsTotal - campaignsActive;
    
    const earningsTotal = Math.floor(Math.random() * 50000) + 500;
    const earningsPending = Math.floor(earningsTotal * 0.2);
    const earningsPaid = earningsTotal - earningsPending;

    // Generate dates
    const createdDate = new Date(Date.now() - Math.floor(Math.random() * 365) * 24 * 60 * 60 * 1000);
    const lastActive = new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000);

    // Generate niche based on categories
    const niche = selectedCategories.map(cat => {
      const niches: { [key: string]: string[] } = {
        "Technology": ["Tech Reviews", "Programming", "AI/ML", "Gaming Hardware"],
        "Fitness": ["Yoga", "Bodybuilding", "Running", "Nutrition"],
        "Fashion": ["Streetwear", "Luxury", "Sustainable Fashion", "Vintage"],
        "Food": ["Vegan", "Baking", "International Cuisine", "Food Reviews"],
        "Travel": ["Budget Travel", "Luxury Travel", "Adventure", "Cultural"]
      };
      const categoryNiches = niches[cat] || [cat];
      return categoryNiches[Math.floor(Math.random() * categoryNiches.length)];
    });

    const influencer: InfluencerProfile = {
      id: `inf_${String(i).padStart(3, '0')}`,
      name,
      phone: `+1${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      phoneVerified: Math.random() > 0.3,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${['gmail.com', 'yahoo.com', 'outlook.com', 'icloud.com'][Math.floor(Math.random() * 4)]}`,
      emailVerified: Math.random() > 0.1,
      profilePhoto: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
      socialLinks,
      categories: selectedCategories,
      customInterests,
      bio: `Passionate ${selectedCategories.join(' & ')} content creator with ${audienceReach.totalReach.toLocaleString()} followers. Creating authentic content that inspires and educates my audience. Always looking for meaningful brand partnerships.`,
      experience: ["Beginner", "Intermediate", "Pro"][Math.floor(Math.random() * 3)] as "Beginner" | "Intermediate" | "Pro",
      audienceReach,
      verification,
      status,
      createdDate: createdDate.toISOString(),
      lastActive: lastActive.toISOString(),
      campaigns: {
        total: campaignsTotal,
        active: campaignsActive,
        completed: campaignsCompleted
      },
      earnings: {
        total: earningsTotal,
        pending: earningsPending,
        paid: earningsPaid
      },
      rating: Math.round((Math.random() * 2 + 3) * 10) / 10, // 3.0 - 5.0 rating
      country,
      city,
      language: languages.sort(() => 0.5 - Math.random()).slice(0, Math.floor(Math.random() * 3) + 1),
      niche
    };

    influencers.push(influencer);
  }

  return influencers;
};

// Export the generated dummy data
export const dummyInfluencers = generateDummyInfluencers();

// Statistical helpers for components
export const getInfluencerStats = (influencers: InfluencerProfile[]) => {
  const total = influencers.length;
  const active = influencers.filter(inf => inf.status === 'Active').length;
  const inactive = influencers.filter(inf => inf.status === 'Inactive').length;
  const pending = influencers.filter(inf => inf.status === 'Pending').length;
  const suspended = influencers.filter(inf => inf.status === 'Suspended').length;
  
  const verified = influencers.filter(inf => inf.verification.status === 'Approved').length;
  const pendingVerification = influencers.filter(inf => inf.verification.status === 'Pending').length;
  const rejectedVerification = influencers.filter(inf => inf.verification.status === 'Rejected').length;
  
  const totalReach = influencers.reduce((sum, inf) => sum + inf.audienceReach.totalReach, 0);
  const totalEarnings = influencers.reduce((sum, inf) => sum + inf.earnings.total, 0);
  const totalCampaigns = influencers.reduce((sum, inf) => sum + inf.campaigns.total, 0);
  
  const beginners = influencers.filter(inf => inf.experience === 'Beginner').length;
  const intermediate = influencers.filter(inf => inf.experience === 'Intermediate').length;
  const pros = influencers.filter(inf => inf.experience === 'Pro').length;

  return {
    total,
    active,
    inactive,
    pending,
    suspended,
    verified,
    pendingVerification,
    rejectedVerification,
    totalReach,
    avgReach: total > 0 ? Math.round(totalReach / total) : 0,
    totalEarnings,
    avgEarnings: total > 0 ? Math.round(totalEarnings / total) : 0,
    totalCampaigns,
    avgCampaigns: total > 0 ? Math.round(totalCampaigns / total) : 0,
    beginners,
    intermediate,
    pros
  };
};

// Categories for forms
export const influencerCategories = [
  "Technology", "Fitness", "Education", "Fashion", "Gaming", "Food", "Travel", "Beauty", 
  "Lifestyle", "Business", "Health", "Sports", "Music", "Art", "Photography", "Dance", 
  "Comedy", "News", "Science", "DIY", "Parenting", "Finance", "Cooking", "Pets"
];

// Experience levels
export const experienceLevels = [
  { label: "Beginner", value: "Beginner", description: "New to influencer marketing (0-1 years)" },
  { label: "Intermediate", value: "Intermediate", description: "Some experience (1-3 years)" },
  { label: "Professional", value: "Pro", description: "Experienced influencer (3+ years)" }
];

// Social platforms
export const socialPlatforms = [
  { name: "YouTube", placeholder: "https://youtube.com/@username", required: true },
  { name: "Instagram", placeholder: "https://instagram.com/username", required: true },
  { name: "TikTok", placeholder: "https://tiktok.com/@username", required: false },
  { name: "Twitter", placeholder: "https://twitter.com/username", required: false },
  { name: "Blog/Website", placeholder: "https://yourblog.com", required: false },
  { name: "LinkedIn", placeholder: "https://linkedin.com/in/username", required: false },
  { name: "Facebook", placeholder: "https://facebook.com/username", required: false }
];

export const customInterestsTags = [
  "Photography", "Travel", "Food", "Fashion", "Gaming", "Technology", "Music", 
  "Art", "Design", "Writing", "Cooking", "Fitness", "Yoga", "Meditation",
  "DIY", "Crafts", "Makeup", "Skincare", "Parenting", "Education", "Business",
  "Finance", "Real Estate", "Cars", "Sports", "Outdoors", "Adventure", "Nature",
  "Sustainability", "Wellness", "Mental Health", "Spirituality", "Culture",
  "History", "Science", "Books", "Movies", "TV Shows", "Anime", "Comics"
];
