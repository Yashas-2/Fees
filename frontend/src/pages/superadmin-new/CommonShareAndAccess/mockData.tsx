// This file contains all the mock data for the ShareModal component

// Mock Hierarchies
export const mockHierarchies = [
  {
    id: 'k12_principal',
    name: 'K12 - Principal Office',
    type: 'K12',
    users: 45,
  },
  {
    id: 'k12_academic',
    name: 'K12 - Academic Department',
    type: 'K12',
    users: 156,
  },
  {
    id: 'k12_mathematics',
    name: 'K12 - Mathematics Department',
    type: 'K12',
    users: 23,
  },
  {
    id: 'k12_science',
    name: 'K12 - Science Department',
    type: 'K12',
    users: 34,
  },
  {
    id: 'corp_ceo',
    name: 'Corporate - CEO Office',
    type: 'Corporate',
    users: 12,
  },
  {
    id: 'corp_hr',
    name: 'Corporate - HR Department',
    type: 'Corporate',
    users: 67,
  },
  {
    id: 'corp_training',
    name: 'Corporate - Training Division',
    type: 'Corporate',
    users: 89,
  },
  {
    id: 'univ_admin',
    name: 'University - Administration',
    type: 'University',
    users: 78,
  },
  {
    id: 'univ_research',
    name: 'University - Research Department',
    type: 'University',
    users: 134,
  },
  {
    id: 'univ_graduate',
    name: 'University - Graduate School',
    type: 'University',
    users: 245,
  },
];

// Mock Organizations
export const mockOrganizations = [
  {
    id: 'org_1',
    name: 'Springfield Elementary',
    type: 'k12',
    totalUsers: 450,
    totalCourses: 78,
    subscription: 'Premium',
    country: 'United States',
  },
  {
    id: 'org_2',
    name: 'TechCorp Inc.',
    type: 'corporate',
    totalUsers: 2500,
    totalCourses: 125,
    subscription: 'Enterprise',
    country: 'United States',
  },
  {
    id: 'org_3',
    name: 'State University',
    type: 'university',
    totalUsers: 12000,
    totalCourses: 560,
    subscription: 'Enterprise',
    country: 'United States',
  },
  {
    id: 'org_4',
    name: 'Global Education Ltd',
    type: 'k12',
    totalUsers: 850,
    totalCourses: 92,
    subscription: 'Premium',
    country: 'United Kingdom',
  },
  {
    id: 'org_5',
    name: 'Innovations Pty Ltd',
    type: 'corporate',
    totalUsers: 750,
    totalCourses: 45,
    subscription: 'Standard',
    country: 'Australia',
  },
  {
    id: 'org_6',
    name: 'Pacific College',
    type: 'university',
    totalUsers: 5600,
    totalCourses: 230,
    subscription: 'Premium',
    country: 'Canada',
  },
  {
    id: 'org_7',
    name: 'Future Academy',
    type: 'k12',
    totalUsers: 1200,
    totalCourses: 65,
    subscription: 'Standard',
    country: 'Singapore',
  },
];

// Mock Users
export const mockUsers = [
  {
    id: 1,
    name: 'John Smith',
    email: 'john.smith@springfield.edu',
    role: 'Teacher',
    org: 'Springfield Elementary',
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    email: 'sarah.j@techcorp.com',
    role: 'Manager',
    org: 'TechCorp Inc.',
  },
  

];
