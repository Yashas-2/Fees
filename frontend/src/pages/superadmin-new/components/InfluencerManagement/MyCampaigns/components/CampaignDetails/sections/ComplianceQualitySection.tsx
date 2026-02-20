import React, { useState } from 'react';
import { MyCampaign } from '../../../types';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../../../../ui/card';
import { Button } from '../../../../../../../ui/button';
import { Badge } from '../../../../../../../ui/badge';
import { Progress } from '../../../../../../../ui/progress';
import { Textarea } from '../../../../../../../ui/textarea';
import { 
  Shield, 
  CheckCircle, 
  AlertTriangle, 
  FileCheck, 
  Zap,
  Scale,
  Eye,
  Star,
  TrendingUp,
  Award,
  Users,
  Target,
  BookOpen,
  MessageSquare,
  ThumbsUp,
  Search,
  Filter,
  Download,
  Upload,
  RefreshCw,
  Calendar,
  Clock,
  Info
} from 'lucide-react';

interface ComplianceQualitySectionProps {
  campaign: MyCampaign;
  onUpdate: (campaign: MyCampaign) => void;
}

export const ComplianceQualitySection: React.FC<ComplianceQualitySectionProps> = ({
  campaign,
  onUpdate
}) => {
  const [selectedCheck, setSelectedCheck] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('');

  // Compliance checklist with detailed requirements
  const complianceChecks = [
    {
      id: 'disclosure',
      category: 'FTC Compliance',
      title: 'Proper Disclosure',
      description: 'All sponsored content must include proper #ad or #sponsored disclosure',
      status: 'passed',
      lastChecked: '2025-08-27',
      requirements: [
        'Include #ad or #sponsored hashtag',
        'Disclosure must be visible without scrolling',
        'Cannot use ambiguous terms like #collab',
        'Must be in the first 3 hashtags'
      ],
      violations: [],
      score: 100
    },
    {
      id: 'brandGuidelines',
      category: 'Brand Guidelines',
      title: 'Brand Compliance',
      description: 'Content must follow brand voice, colors, and messaging guidelines',
      status: 'passed',
      lastChecked: '2025-08-27',
      requirements: [
        'Use approved brand colors',
        'Include required hashtags: #StyleHubSummer',
        'Maintain brand voice (authentic, youthful)',
        'No competitor mentions'
      ],
      violations: [],
      score: 95
    },
    {
      id: 'contentQuality',
      category: 'Content Quality',
      title: 'Quality Standards',
      description: 'Content must meet minimum quality and engagement standards',
      status: 'passed',
      lastChecked: '2025-08-27',
      requirements: [
        'High-resolution images (min 1080px)',
        'Clear product visibility',
        'Professional lighting and composition',
        'Minimum 5% engagement rate'
      ],
      violations: [],
      score: 88
    },
    {
      id: 'copyright',
      category: 'Legal Compliance',
      title: 'Copyright & Music',
      description: 'All content must use licensed music and original or permitted imagery',
      status: 'warning',
      lastChecked: '2025-08-27',
      requirements: [
        'Use only licensed music',
        'No copyrighted imagery without permission',
        'Attribute sources when required',
        'Avoid trademarked phrases'
      ],
      violations: [
        'TikTok video uses potentially copyrighted music - needs verification'
      ],
      score: 75
    },
    {
      id: 'platform',
      category: 'Platform Policies',
      title: 'Platform Compliance',
      description: 'Content must comply with platform-specific advertising policies',
      status: 'passed',
      lastChecked: '2025-08-27',
      requirements: [
        'Instagram branded content tools used',
        'TikTok creator fund compliance',
        'YouTube FTC disclosure in description',
        'No policy violations'
      ],
      violations: [],
      score: 92
    },
    {
      id: 'accessibility',
      category: 'Accessibility',
      title: 'Accessibility Standards',
      description: 'Content should be accessible to users with disabilities',
      status: 'warning',
      lastChecked: '2025-08-27',
      requirements: [
        'Alt text for images',
        'Captions for videos',
        'High contrast text',
        'Descriptive audio for visual content'
      ],
      violations: [
        'Some Instagram stories missing alt text',
        'TikTok video needs better captions'
      ],
      score: 70
    }
  ];

  // Content validation reports
  const validationReports = [
    {
      id: 'report1',
      contentId: 'content1',
      contentTitle: 'Summer Collection Launch Post',
      date: '2025-06-16',
      status: 'approved',
      overallScore: 94,
      checks: {
        disclosure: 'passed',
        brandGuidelines: 'passed',
        contentQuality: 'passed',
        copyright: 'passed',
        platform: 'passed',
        accessibility: 'warning'
      },
      feedback: 'Excellent content that meets all major compliance requirements. Consider adding alt text for better accessibility.',
      reviewer: 'Compliance Team'
    },
    {
      id: 'report2',
      contentId: 'content3',
      contentTitle: 'TikTok Dance Challenge',
      date: '2025-07-06',
      status: 'approved',
      overallScore: 87,
      checks: {
        disclosure: 'passed',
        brandGuidelines: 'passed',
        contentQuality: 'passed',
        copyright: 'warning',
        platform: 'passed',
        accessibility: 'warning'
      },
      feedback: 'Great engagement and brand alignment. Please verify music licensing and add captions for accessibility.',
      reviewer: 'Compliance Team'
    },
    {
      id: 'report3',
      contentId: 'content5',
      contentTitle: 'Behind the Scenes Reel',
      date: '2025-08-18',
      status: 'revision-needed',
      overallScore: 65,
      checks: {
        disclosure: 'warning',
        brandGuidelines: 'failed',
        contentQuality: 'passed',
        copyright: 'passed',
        platform: 'passed',
        accessibility: 'failed'
      },
      feedback: 'Content needs significant improvements. Missing brand hashtag, unclear disclosure, and no accessibility features. Please revise and resubmit.',
      reviewer: 'Compliance Team'
    }
  ];

  // Quality metrics and trends
  const qualityMetrics = {
    overallComplianceScore: 85,
    trend: '+5%',
    totalChecks: 15,
    passedChecks: 11,
    warningChecks: 3,
    failedChecks: 1,
    averageContentScore: 82,
    improvementAreas: [
      'Accessibility compliance',
      'Music licensing verification',
      'Disclosure visibility'
    ],
    strengths: [
      'Excellent brand alignment',
      'High content quality',
      'Consistent FTC compliance'
    ]
  };

  // Performance by compliance score
  const performanceByCompliance = [
    { scoreRange: '90-100%', contentCount: 8, avgViews: 45200, avgEngagement: 15.8, revenue: 5240 },
    { scoreRange: '80-89%', contentCount: 4, avgViews: 32100, avgEngagement: 12.4, revenue: 2890 },
    { scoreRange: '70-79%', contentCount: 2, avgViews: 18500, avgEngagement: 8.9, revenue: 980 },
    { scoreRange: 'Below 70%', contentCount: 1, avgViews: 8200, avgEngagement: 4.2, revenue: 180 }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'passed': return 'bg-green-100 text-green-800 border-green-200';
      case 'warning': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'failed': return 'bg-red-100 text-red-800 border-red-200';
      case 'approved': return 'bg-green-100 text-green-800 border-green-200';
      case 'revision-needed': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'passed':
      case 'approved': return CheckCircle;
      case 'warning': return AlertTriangle;
      case 'failed':
      case 'revision-needed': return AlertTriangle;
      default: return Clock;
    }
  };

  const runComplianceCheck = () => {
    console.log('Running comprehensive compliance check...');
    // Here you would trigger a backend compliance check
  };

  return (
    <div className="space-y-6">
      
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Shield className="h-6 w-6 text-blue-600" />
            Compliance & Quality
          </h2>
          <p className="text-gray-600 mt-1">
            Ensure content meets all compliance requirements and quality standards
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-1" />
            Export Report
          </Button>
          <Button size="sm" onClick={runComplianceCheck}>
            <RefreshCw className="h-4 w-4 mr-1" />
            Run Check
          </Button>
        </div>
      </div>

      {/* Compliance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Overall Score</p>
                <p className="text-2xl font-bold text-gray-900">
                  {qualityMetrics.overallComplianceScore}%
                </p>
                <p className="text-xs text-green-600 flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" />
                  {qualityMetrics.trend}
                </p>
              </div>
              <Award className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Passed Checks</p>
                <p className="text-2xl font-bold text-green-600">
                  {qualityMetrics.passedChecks}
                </p>
                <p className="text-xs text-gray-500">
                  of {qualityMetrics.totalChecks} total
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Warnings</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {qualityMetrics.warningChecks}
                </p>
                <p className="text-xs text-gray-500">Need attention</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Content Score</p>
                <p className="text-2xl font-bold text-gray-900">
                  {qualityMetrics.averageContentScore}%
                </p>
                <p className="text-xs text-gray-500">Average</p>
              </div>
              <Star className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Compliance Checklist */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileCheck className="h-5 w-5 text-blue-600" />
              Compliance Checklist
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {complianceChecks.map((check) => {
                const StatusIcon = getStatusIcon(check.status);
                const isSelected = selectedCheck === check.id;
                
                return (
                  <div 
                    key={check.id}
                    className={`border rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                      isSelected ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedCheck(isSelected ? null : check.id)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-start gap-3 flex-1">
                        <StatusIcon className={`h-5 w-5 mt-0.5 ${
                          check.status === 'passed' ? 'text-green-600' :
                          check.status === 'warning' ? 'text-yellow-600' : 'text-red-600'
                        }`} />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold text-gray-900">{check.title}</h4>
                            <Badge className={getStatusColor(check.status)}>
                              {check.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-1">{check.description}</p>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span>Category: {check.category}</span>
                            <span>Score: {check.score}%</span>
                            <span>Checked: {new Date(check.lastChecked).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {isSelected && (
                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <h5 className="font-medium text-gray-900 mb-2">Requirements</h5>
                        <ul className="space-y-1 mb-3">
                          {check.requirements.map((req, index) => (
                            <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                              <CheckCircle className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                              {req}
                            </li>
                          ))}
                        </ul>
                        
                        {check.violations.length > 0 && (
                          <div>
                            <h5 className="font-medium text-red-800 mb-2">Issues Found</h5>
                            <ul className="space-y-1">
                              {check.violations.map((violation, index) => (
                                <li key={index} className="text-sm text-red-700 flex items-start gap-2">
                                  <AlertTriangle className="h-3 w-3 text-red-500 mt-0.5 flex-shrink-0" />
                                  {violation}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Validation Reports */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Scale className="h-5 w-5 text-purple-600" />
              Validation Reports
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {validationReports.map((report) => {
                const StatusIcon = getStatusIcon(report.status);
                
                return (
                  <div key={report.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-gray-900">{report.contentTitle}</h4>
                          <Badge className={getStatusColor(report.status)}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {report.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-gray-500 mb-2">
                          <span>Reviewed: {new Date(report.date).toLocaleDateString()}</span>
                          <span>Score: {report.overallScore}%</span>
                          <span>By: {report.reviewer}</span>
                        </div>
                      </div>
                    </div>

                    {/* Check Results Grid */}
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      {Object.entries(report.checks).map(([checkType, status]) => (
                        <div key={checkType} className="flex items-center gap-2 text-xs">
                          <div className={`w-2 h-2 rounded-full ${
                            status === 'passed' ? 'bg-green-500' :
                            status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                          }`} />
                          <span className="capitalize text-gray-600">{checkType.replace(/([A-Z])/g, ' $1')}</span>
                        </div>
                      ))}
                    </div>

                    <div className="bg-gray-50 rounded p-3">
                      <p className="text-sm text-gray-700">{report.feedback}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance by Compliance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-green-600" />
            Performance by Compliance Score
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {performanceByCompliance.map((range, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="text-center mb-3">
                  <h4 className="font-semibold text-gray-900">{range.scoreRange}</h4>
                  <p className="text-sm text-gray-600">{range.contentCount} content pieces</p>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Avg Views:</span>
                    <span className="font-medium">{range.avgViews.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Engagement:</span>
                    <span className="font-medium">{range.avgEngagement}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Revenue:</span>
                    <span className="font-medium">${range.revenue.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quality Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-red-600" />
              Improvement Areas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {qualityMetrics.improvementAreas.map((area, index) => (
                <li key={index} className="flex items-start gap-3 p-3 bg-red-50 rounded-lg border border-red-200">
                  <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-sm font-medium text-red-800">{area}</span>
                    <p className="text-xs text-red-600 mt-1">
                      {area === 'Accessibility compliance' && 'Add alt text and captions to improve accessibility'}
                      {area === 'Music licensing verification' && 'Verify all music is properly licensed'}
                      {area === 'Disclosure visibility' && 'Ensure #ad tags are prominently displayed'}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5 text-green-600" />
              Strengths
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {qualityMetrics.strengths.map((strength, index) => (
                <li key={index} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-sm font-medium text-green-800">{strength}</span>
                    <p className="text-xs text-green-600 mt-1">
                      {strength === 'Excellent brand alignment' && 'Consistently follows brand guidelines and voice'}
                      {strength === 'High content quality' && 'Professional production values and composition'}
                      {strength === 'Consistent FTC compliance' && 'Proper disclosure in all sponsored content'}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Feedback Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-blue-600" />
            Compliance Feedback
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Textarea
              placeholder="Provide feedback on compliance requirements, ask questions, or report issues..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              rows={4}
            />
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">
                Your feedback helps improve compliance standards and processes.
              </p>
              <Button disabled={!feedback.trim()}>
                <Upload className="h-4 w-4 mr-1" />
                Submit Feedback
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ComplianceQualitySection;
