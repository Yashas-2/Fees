export interface ExamCardData {
  id: string;
  name: string;
  slug: string;
  conductingBody: string;
  conductingBodyAcronym: string;
  category: string;
  type: string;
  mode: 'Online' | 'Offline' | 'Hybrid';
  duration: string;
  totalPapers: number;
  totalMarks: number;
  applicationFee: {
    general: number;
    obc: number;
    scst: number;
  };
  eligibility: string;
  states: string[];
  popularityScore: number;
  upcomingDates: {
    applicationStart: string;
    applicationEnd: string;
    examDate: string;
  } | null;
  keyHighlights: string[];
  difficultyLevel: 'Easy' | 'Medium' | 'Hard';
  averageSalary: string;
  jobOpportunities: number;
  language: string[];
  negativeMarking: boolean;
  isPopular: boolean;
  isTrending: boolean;
  logo?: string;
}


export const examDummyData: ExamCardData[] = [
  {
    id: "jee-main",
    name: "JEE Main",
    slug: "jee-main",
    conductingBody: "National Testing Agency",
    conductingBodyAcronym: "NTA",
    category: "Engineering",
    type: "Entrance Exam",
    mode: "Online",
    duration: "3 hours per session",
    totalPapers: 2,
    totalMarks: 300,
    applicationFee: {
      general: 1000,
      obc: 500,
      scst: 500,
    },
    eligibility: "12th with PCM",
    states: ["All India"],
    popularityScore: 95,
    upcomingDates: {
      applicationStart: "2025-01-15",
      applicationEnd: "2025-02-15",
      examDate: "2025-04-10",
    },
    keyHighlights: [
      "Gateway to IITs, NITs, and IIITs",
      "Two sessions per year",
      "CBT mode exam",
      "Percentile based scoring"
    ],
    difficultyLevel: "Hard",
    averageSalary: "₹8-12 LPA",
    jobOpportunities: 50000,
    language: ["English", "Hindi"],
    negativeMarking: true,
    isPopular: true,
    isTrending: true,
  },
  {
    id: "neet-ug",
    name: "NEET UG",
    slug: "neet-ug",
    conductingBody: "National Testing Agency",
    conductingBodyAcronym: "NTA",
    category: "Medical",
    type: "Entrance Exam",
    mode: "Offline",
    duration: "3 hours 20 minutes",
    totalPapers: 1,
    totalMarks: 720,
    applicationFee: {
      general: 1700,
      obc: 1550,
      scst: 1000,
    },
    eligibility: "12th with PCB",
    states: ["All India"],
    popularityScore: 98,
    upcomingDates: {
      applicationStart: "2025-02-01",
      applicationEnd: "2025-03-07",
      examDate: "2025-05-05",
    },
    keyHighlights: [
      "Single gateway for MBBS/BDS",
      "Pen-paper based exam",
      "180 questions",
      "All India counselling"
    ],
    difficultyLevel: "Hard",
    averageSalary: "₹6-15 LPA",
    jobOpportunities: 80000,
    language: ["English", "Hindi", "Tamil", "Telugu", "Gujarati"],
    negativeMarking: true,
    isPopular: true,
    isTrending: true,
  },
  {
    id: "cat",
    name: "CAT",
    slug: "cat",
    conductingBody: "Indian Institute of Management",
    conductingBodyAcronym: "IIM",
    category: "Management",
    type: "Entrance Exam",
    mode: "Online",
    duration: "2 hours",
    totalPapers: 3,
    totalMarks: 198,
    applicationFee: {
      general: 2300,
      obc: 1150,
      scst: 1150,
    },
    eligibility: "Graduation in any discipline",
    states: ["All India"],
    popularityScore: 92,
    upcomingDates: {
      applicationStart: "2025-08-01",
      applicationEnd: "2025-09-15",
      examDate: "2025-11-26",
    },
    keyHighlights: [
      "Gateway to IIMs",
      "Computer-based test",
      "Three sections",
      "Sectional time limits"
    ],
    difficultyLevel: "Hard",
    averageSalary: "₹15-25 LPA",
    jobOpportunities: 12000,
    language: ["English"],
    negativeMarking: true,
    isPopular: true,
    isTrending: false,
  },
  {
    id: "upsc-cse",
    name: "UPSC Civil Services Exam",
    slug: "upsc-cse",
    conductingBody: "Union Public Service Commission",
    conductingBodyAcronym: "UPSC",
    category: "Civil Services",
    type: "Competitive Exam",
    mode: "Hybrid",
    duration: "Multiple stages",
    totalPapers: 9,
    totalMarks: 2025,
    applicationFee: {
      general: 100,
      obc: 100,
      scst: 0,
    },
    eligibility: "Graduation in any discipline",
    states: ["All India"],
    popularityScore: 90,
    upcomingDates: {
      applicationStart: "2025-02-14",
      applicationEnd: "2025-03-06",
      examDate: "2025-06-15",
    },
    keyHighlights: [
      "Three-stage examination",
      "Prelims, Mains, Interview",
      "24 services selection",
      "Most prestigious exam"
    ],
    difficultyLevel: "Hard",
    averageSalary: "₹7.5-12 LPA",
    jobOpportunities: 1000,
    language: ["English", "Hindi"],
    negativeMarking: true,
    isPopular: true,
    isTrending: false,
  },
  {
    id: "ssc-cgl",
    name: "SSC CGL",
    slug: "ssc-cgl",
    conductingBody: "Staff Selection Commission",
    conductingBodyAcronym: "SSC",
    category: "Government Jobs",
    type: "Competitive Exam",
    mode: "Online",
    duration: "Multiple tiers",
    totalPapers: 4,
    totalMarks: 800,
    applicationFee: {
      general: 100,
      obc: 100,
      scst: 0,
    },
    eligibility: "Graduation in any discipline",
    states: ["All India"],
    popularityScore: 85,
    upcomingDates: null,
    keyHighlights: [
      "Four-tier examination",
      "Group B & C posts",
      "Computer-based test",
      "Multiple job profiles"
    ],
    difficultyLevel: "Medium",
    averageSalary: "₹4-8 LPA",
    jobOpportunities: 25000,
    language: ["English", "Hindi"],
    negativeMarking: true,
    isPopular: true,
    isTrending: false,
  },
  {
    id: "gate",
    name: "GATE",
    slug: "gate",
    conductingBody: "Indian Institute of Technology",
    conductingBodyAcronym: "IIT",
    category: "Engineering",
    type: "Entrance Exam",
    mode: "Online",
    duration: "3 hours",
    totalPapers: 1,
    totalMarks: 100,
    applicationFee: {
      general: 1700,
      obc: 1250,
      scst: 850,
    },
    eligibility: "B.Tech/B.E. or equivalent",
    states: ["All India"],
    popularityScore: 88,
    upcomingDates: {
      applicationStart: "2025-08-30",
      applicationEnd: "2025-09-26",
      examDate: "2025-02-01",
    },
    keyHighlights: [
      "M.Tech admission gateway",
      "PSU recruitment",
      "23 subjects available",
      "3-year validity"
    ],
    difficultyLevel: "Hard",
    averageSalary: "₹10-18 LPA",
    jobOpportunities: 30000,
    language: ["English"],
    negativeMarking: true,
    isPopular: true,
    isTrending: true,
  },
  {
    id: "bank-po",
    name: "IBPS PO",
    slug: "ibps-po",
    conductingBody: "Institute of Banking Personnel Selection",
    conductingBodyAcronym: "IBPS",
    category: "Banking",
    type: "Competitive Exam",
    mode: "Online",
    duration: "Multiple phases",
    totalPapers: 3,
    totalMarks: 250,
    applicationFee: {
      general: 850,
      obc: 175,
      scst: 175,
    },
    eligibility: "Graduation in any discipline",
    states: ["All India"],
    popularityScore: 82,
    upcomingDates: {
      applicationStart: "2025-08-07",
      applicationEnd: "2025-08-27",
      examDate: "2025-10-19",
    },
    keyHighlights: [
      "Probationary Officer recruitment",
      "Three-phase selection",
      "Public sector banks",
      "Pan-India postings"
    ],
    difficultyLevel: "Medium",
    averageSalary: "₹4-7 LPA",
    jobOpportunities: 15000,
    language: ["English", "Hindi"],
    negativeMarking: true,
    isPopular: true,
    isTrending: false,
  },
  {
    id: "clat",
    name: "CLAT",
    slug: "clat",
    conductingBody: "Consortium of National Law Universities",
    conductingBodyAcronym: "CNLU",
    category: "Law",
    type: "Entrance Exam",
    mode: "Online",
    duration: "2 hours",
    totalPapers: 1,
    totalMarks: 150,
    applicationFee: {
      general: 4000,
      obc: 3500,
      scst: 3000,
    },
    eligibility: "12th pass (for UG)",
    states: ["All India"],
    popularityScore: 75,
    upcomingDates: {
      applicationStart: "2025-01-15",
      applicationEnd: "2025-03-31",
      examDate: "2025-05-18",
    },
    keyHighlights: [
      "Common law entrance",
      "22 NLUs participation",
      "UG & PG admissions",
      "Aptitude-based test"
    ],
    difficultyLevel: "Medium",
    averageSalary: "₹5-12 LPA",
    jobOpportunities: 5000,
    language: ["English"],
    negativeMarking: true,
    isPopular: false,
    isTrending: true,
  }
];

export const categories = [
  "All Categories",
  "Engineering",
  "Medical",
  "Management",
  "Civil Services",
  "Government Jobs",
  "Banking",
  "Law",
  "Defense"
];

export const examTypes = [
  "All Types",
  "Entrance Exam",
  "Competitive Exam",
  "Board Exam"
];

export const states = [
  "All India",
  "Andhra Pradesh",
  "Bihar",
  "Delhi",
  "Gujarat",
  "Karnataka",
  "Kerala",
  "Maharashtra",
  "Tamil Nadu",
  "Uttar Pradesh",
  "West Bengal"
];

export const educationLevels = [
  "All Levels",
  "10th Pass",
  "12th Pass",
  "Graduation",
  "Post Graduation"
];