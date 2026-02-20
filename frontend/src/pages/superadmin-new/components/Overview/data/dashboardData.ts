/**
 * Dashboard Data
 * Contains all dummy data for the overview dashboard
 */

import { 
  Users, 
  BookOpen, 
  Award, 
  ShoppingCart, 
  TrendingUp, 
  DollarSign,
  GraduationCap,
  FileText,
  Activity,
  Star,
  Clock,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Globe,
  Target,
  Calendar,
  BarChart3,
  Settings
} from 'lucide-react';

export interface MetricData {
  id: string;
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: any;
  color: string;
  trend: number[];
}

export interface ActivityData {
  id: string;
  title: string;
  description: string;
  time: string;
  status: 'success' | 'warning' | 'error' | 'info';
  user?: string;
  avatar?: string;
}

export interface ChartData {
  name: string;
  value: number;
  color?: string;
}

export interface RevenueData {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
}

export interface UserGrowthData {
  month: string;
  users: number;
  activeUsers: number;
}

// Main Metrics Data
export const metricsData: MetricData[] = [
  {
    id: 'total-users',
    title: 'Total Users',
    value: '24,847',
    change: '+12.5%',
    changeType: 'positive',
    icon: Users,
    color: 'blue',
    trend: [20, 25, 22, 28, 30, 35, 40]
  },
  {
    id: 'active-courses',
    title: 'Active Courses',
    value: '1,247',
    change: '+8.2%',
    changeType: 'positive',
    icon: BookOpen,
    color: 'green',
    trend: [15, 18, 20, 25, 22, 28, 30]
  },
  {
    id: 'total-revenue',
    title: 'Total Revenue',
    value: '$847,692',
    change: '+23.1%',
    changeType: 'positive',
    icon: DollarSign,
    color: 'purple',
    trend: [100, 120, 115, 140, 135, 160, 180]
  },
  {
    id: 'certificates-issued',
    title: 'Certificates Issued',
    value: '8,394',
    change: '+15.7%',
    changeType: 'positive',
    icon: Award,
    color: 'orange',
    trend: [50, 55, 52, 60, 58, 65, 70]
  },
  {
    id: 'completion-rate',
    title: 'Course Completion',
    value: '89.2%',
    change: '+4.3%',
    changeType: 'positive',
    icon: Target,
    color: 'cyan',
    trend: [80, 82, 85, 87, 86, 88, 89]
  },
  {
    id: 'active-sessions',
    title: 'Active Sessions',
    value: '2,847',
    change: '-2.1%',
    changeType: 'negative',
    icon: Activity,
    color: 'red',
    trend: [300, 290, 285, 280, 275, 270, 285]
  }
];

// Recent Activities Data
export const recentActivities: ActivityData[] = [
  {
    id: '1',
    title: 'New Course Published',
    description: 'Advanced React Development course by Dr. Sarah Johnson',
    time: '2 minutes ago',
    status: 'success',
    user: 'Dr. Sarah Johnson',
    avatar: 'SJ'
  },
  {
    id: '2',
    title: 'System Maintenance Completed',
    description: 'Database optimization and security updates deployed',
    time: '15 minutes ago',
    status: 'info',
    user: 'System Admin',
    avatar: 'SA'
  },
  {
    id: '3',
    title: 'Payment Gateway Issues',
    description: 'Multiple failed payment attempts detected for premium subscriptions',
    time: '1 hour ago',
    status: 'warning',
    user: 'Payment System',
    avatar: 'PS'
  },
  {
    id: '4',
    title: 'High Traffic Alert',
    description: 'Server load increased by 40% due to new course launch',
    time: '2 hours ago',
    status: 'warning',
    user: 'Monitoring System',
    avatar: 'MS'
  },
  {
    id: '5',
    title: 'User Registration Spike',
    description: '247 new users registered in the last hour',
    time: '3 hours ago',
    status: 'success',
    user: 'Registration System',
    avatar: 'RS'
  },
  {
    id: '6',
    title: 'Certificate Generation Error',
    description: 'Failed to generate certificates for 12 completed courses',
    time: '4 hours ago',
    status: 'error',
    user: 'Certificate Service',
    avatar: 'CS'
  }
];

// Revenue Chart Data
export const revenueData: RevenueData[] = [
  { month: 'Jan', revenue: 65000, expenses: 45000, profit: 20000 },
  { month: 'Feb', revenue: 72000, expenses: 48000, profit: 24000 },
  { month: 'Mar', revenue: 68000, expenses: 46000, profit: 22000 },
  { month: 'Apr', revenue: 85000, expenses: 52000, profit: 33000 },
  { month: 'May', revenue: 92000, expenses: 55000, profit: 37000 },
  { month: 'Jun', revenue: 95000, expenses: 58000, profit: 37000 },
  { month: 'Jul', revenue: 105000, expenses: 62000, profit: 43000 },
  { month: 'Aug', revenue: 110000, expenses: 65000, profit: 45000 },
  { month: 'Sep', revenue: 102000, expenses: 60000, profit: 42000 },
  { month: 'Oct', revenue: 118000, expenses: 68000, profit: 50000 },
  { month: 'Nov', revenue: 125000, expenses: 72000, profit: 53000 },
  { month: 'Dec', revenue: 135000, expenses: 75000, profit: 60000 }
];

// User Growth Data
export const userGrowthData: UserGrowthData[] = [
  { month: 'Jan', users: 18500, activeUsers: 12400 },
  { month: 'Feb', users: 19200, activeUsers: 13100 },
  { month: 'Mar', users: 19800, activeUsers: 13600 },
  { month: 'Apr', users: 20500, activeUsers: 14200 },
  { month: 'May', users: 21200, activeUsers: 14800 },
  { month: 'Jun', users: 21900, activeUsers: 15300 },
  { month: 'Jul', users: 22600, activeUsers: 15900 },
  { month: 'Aug', users: 23300, activeUsers: 16400 },
  { month: 'Sep', users: 23900, activeUsers: 16800 },
  { month: 'Oct', users: 24400, activeUsers: 17200 },
  { month: 'Nov', users: 24700, activeUsers: 17500 },
  { month: 'Dec', users: 24847, activeUsers: 17690 }
];

// Course Categories Distribution
export const courseCategoriesData: ChartData[] = [
  { name: 'Technology', value: 35, color: '#3B82F6' },
  { name: 'Business', value: 25, color: '#10B981' },
  { name: 'Design', value: 20, color: '#8B5CF6' },
  { name: 'Marketing', value: 12, color: '#F59E0B' },
  { name: 'Others', value: 8, color: '#EF4444' }
];

// Top Performing Courses
export const topCoursesData = [
  {
    id: '1',
    title: 'Complete React Development Bootcamp',
    instructor: 'Dr. Sarah Johnson',
    students: 2847,
    rating: 4.9,
    revenue: '$52,340',
    growth: '+15%',
    thumbnail: '📚'
  },
  {
    id: '2',
    title: 'Advanced Python for Data Science',
    instructor: 'Prof. Michael Chen',
    students: 2156,
    rating: 4.8,
    revenue: '$41,230',
    growth: '+12%',
    thumbnail: '🐍'
  },
  {
    id: '3',
    title: 'UI/UX Design Masterclass',
    instructor: 'Jessica Williams',
    students: 1943,
    rating: 4.9,
    revenue: '$38,860',
    growth: '+18%',
    thumbnail: '🎨'
  },
  {
    id: '4',
    title: 'Digital Marketing Strategy',
    instructor: 'Robert Davis',
    students: 1785,
    rating: 4.7,
    revenue: '$35,700',
    growth: '+8%',
    thumbnail: '📈'
  },
  {
    id: '5',
    title: 'Machine Learning Fundamentals',
    instructor: 'Dr. Emily Rodriguez',
    students: 1654,
    rating: 4.8,
    revenue: '$33,080',
    growth: '+22%',
    thumbnail: '🤖'
  }
];

// System Performance Data
export const systemPerformanceData = {
  uptime: '99.8%',
  responseTime: '120ms',
  activeConnections: 3847,
  serverLoad: 68,
  memoryUsage: 74,
  diskUsage: 52,
  networkTraffic: {
    incoming: '1.2 GB/s',
    outgoing: '850 MB/s'
  }
};

// Quick Actions Data
export const quickActionsData = [
  {
    id: 'create-course',
    title: 'Create New Course',
    description: 'Start building a new course',
    icon: BookOpen,
    color: 'blue',
    action: '/course/create'
  },
  {
    id: 'add-user',
    title: 'Add New User',
    description: 'Invite or register new users',
    icon: Users,
    color: 'green',
    action: '/users/add'
  },
  {
    id: 'generate-report',
    title: 'Generate Report',
    description: 'Create comprehensive analytics',
    icon: BarChart3,
    color: 'purple',
    action: '/reports/generate'
  },
  {
    id: 'system-settings',
    title: 'System Settings',
    description: 'Configure platform settings',
    icon: Settings,
    color: 'orange',
    action: '/settings'
  }
];

// Notifications Data
export const notificationsData = [
  {
    id: '1',
    type: 'success',
    title: 'Backup Completed',
    message: 'Daily system backup completed successfully',
    time: '5 minutes ago',
    read: false
  },
  {
    id: '2',
    type: 'warning',
    title: 'Storage Alert',
    message: 'Storage usage is at 85% capacity',
    time: '1 hour ago',
    read: false
  },
  {
    id: '3',
    type: 'info',
    title: 'New Feature Available',
    message: 'AI-powered course recommendations are now live',
    time: '2 hours ago',
    read: true
  },
  {
    id: '4',
    type: 'error',
    title: 'Payment Failed',
    message: 'Unable to process payment for user subscription',
    time: '3 hours ago',
    read: true
  }
];
