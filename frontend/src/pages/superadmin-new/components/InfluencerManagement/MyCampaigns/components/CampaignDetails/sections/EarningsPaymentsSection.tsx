import React, { useState } from 'react';
import { MyCampaign } from '../../../types';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../../../../ui/card';
import { Button } from '../../../../../../../ui/button';
import { Badge } from '../../../../../../../ui/badge';
import { 
  DollarSign, 
  TrendingUp, 
  Calendar, 
  CreditCard, 
  Download,
  Eye,
  Clock,
  CheckCircle,
  AlertCircle,
  Filter,
  Receipt,
  Banknote,
  PiggyBank,
  Target,
  Award,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

interface EarningsPaymentsSectionProps {
  campaign: MyCampaign;
  onUpdate: (campaign: MyCampaign) => void;
}

export const EarningsPaymentsSection: React.FC<EarningsPaymentsSectionProps> = ({
  campaign,
  onUpdate
}) => {
  const [selectedPeriod, setSelectedPeriod] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  // Sample affiliate commission data
  const commissionTracking = {
    totalEarned: campaign.earnings.total,
    currentMonthEarnings: 1203.70,
    lastMonthEarnings: 987.45,
    averageDaily: 42.15,
    commissionRate: campaign.compensation.commissionRate || 15,
    totalCommissions: 187,
    pendingCommissions: 23,
    paidCommissions: 164
  };

  // Payment history data
  const paymentHistory = [
    {
      id: 'PAY001',
      date: '2025-08-15',
      amount: 500.00,
      type: 'Fixed Payment',
      status: 'paid',
      method: 'PayPal',
      transactionId: 'TXN123456789',
      campaignPeriod: 'Aug 1-15, 2025'
    },
    {
      id: 'PAY002',
      date: '2025-07-31',
      amount: 234.50,
      type: 'Commission',
      status: 'paid',
      method: 'Bank Transfer',
      transactionId: 'TXN987654321',
      campaignPeriod: 'July 2025'
    },
    {
      id: 'PAY003',
      date: '2025-09-15',
      amount: 450.00,
      type: 'Commission',
      status: 'pending',
      method: 'PayPal',
      transactionId: null,
      campaignPeriod: 'Aug 16-31, 2025'
    },
    {
      id: 'PAY004',
      date: '2025-07-15',
      amount: 189.75,
      type: 'Bonus',
      status: 'paid',
      method: 'Bank Transfer',
      transactionId: 'TXN555666777',
      campaignPeriod: 'June 2025'
    },
    {
      id: 'PAY005',
      date: '2025-06-30',
      amount: 345.20,
      type: 'Commission',
      status: 'paid',
      method: 'PayPal',
      transactionId: 'TXN111222333',
      campaignPeriod: 'June 2025'
    }
  ];

  // Performance analytics with earnings correlation
  const performanceAnalytics = {
    clicksToEarningsRatio: 0.254,
    conversionValue: 15.25,
    topPerformingDays: [
      { day: 'Tuesday', earnings: 67.50, conversions: 5 },
      { day: 'Wednesday', earnings: 58.20, conversions: 4 },
      { day: 'Saturday', earnings: 45.60, conversions: 3 }
    ],
    monthlyTrend: [
      { month: 'May', earnings: 892.30, growth: 12.5 },
      { month: 'June', earnings: 1156.75, growth: 29.6 },
      { month: 'July', earnings: 987.45, growth: -14.6 },
      { month: 'August', earnings: 1203.70, growth: 21.9 }
    ],
    earningsBreakdown: [
      { source: 'Direct Affiliate Links', amount: 1240.50, percentage: 43.7 },
      { source: 'Social Media Shares', amount: 890.25, percentage: 31.3 },
      { source: 'Email Campaign Links', amount: 425.75, percentage: 15.0 },
      { source: 'QR Code Conversions', amount: 184.00, percentage: 6.5 },
      { source: 'Referral Bonuses', amount: 100.00, percentage: 3.5 }
    ]
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800 border-green-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'processing': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'failed': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return CheckCircle;
      case 'pending': return Clock;
      case 'processing': return TrendingUp;
      case 'failed': return AlertCircle;
      default: return Clock;
    }
  };

  const filteredPayments = paymentHistory.filter(payment => {
    if (filterStatus !== 'all' && payment.status !== filterStatus) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <DollarSign className="h-6 w-6 text-green-600" />
            Earnings & Payments
          </h2>
          <p className="text-gray-600 mt-1">
            Track your affiliate commissions, payment history, and performance analytics
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select 
            value={selectedPeriod} 
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md bg-white text-sm"
          >
            <option value="all">All Time</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="year">This Year</option>
          </select>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-1" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Earnings Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-r from-green-50 to-emerald-100 border-green-200">
          <CardContent className="p-4 text-center">
            <PiggyBank className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-900">
              ${commissionTracking.totalEarned.toFixed(2)}
            </div>
            <div className="text-sm text-green-600">Total Earnings</div>
            <div className="text-xs text-green-500 mt-1 flex items-center justify-center gap-1">
              <ArrowUpRight className="h-3 w-3" />
              +21.9% this month
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-blue-50 to-cyan-100 border-blue-200">
          <CardContent className="p-4 text-center">
            <Banknote className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-blue-900">
              ${commissionTracking.currentMonthEarnings.toFixed(2)}
            </div>
            <div className="text-sm text-blue-600">This Month</div>
            <div className="text-xs text-blue-500 mt-1">${commissionTracking.averageDaily.toFixed(2)}/day avg</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-purple-50 to-violet-100 border-purple-200">
          <CardContent className="p-4 text-center">
            <Target className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-purple-900">
              {commissionTracking.commissionRate}%
            </div>
            <div className="text-sm text-purple-600">Commission Rate</div>
            <div className="text-xs text-purple-500 mt-1">{commissionTracking.totalCommissions} total commissions</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-orange-50 to-amber-100 border-orange-200">
          <CardContent className="p-4 text-center">
            <Award className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-orange-900">
              ${campaign.earnings.pending.toFixed(2)}
            </div>
            <div className="text-sm text-orange-600">Pending Payment</div>
            <div className="text-xs text-orange-500 mt-1">Due: {campaign.earnings.nextPaymentDate ? new Date(campaign.earnings.nextPaymentDate).toLocaleDateString() : 'TBD'}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Affiliate Commission Tracking */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Receipt className="h-5 w-5 text-green-600" />
              Commission Tracking
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            
            {/* Commission Stats */}
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <div className="text-xl font-bold text-green-700">{commissionTracking.totalCommissions}</div>
                <div className="text-xs text-green-600">Total</div>
              </div>
              <div className="text-center p-3 bg-yellow-50 rounded-lg">
                <div className="text-xl font-bold text-yellow-700">{commissionTracking.pendingCommissions}</div>
                <div className="text-xs text-yellow-600">Pending</div>
              </div>
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <div className="text-xl font-bold text-blue-700">{commissionTracking.paidCommissions}</div>
                <div className="text-xs text-blue-600">Paid</div>
              </div>
            </div>

            {/* Earnings Breakdown */}
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-900">Earnings Breakdown</h4>
              {performanceAnalytics.earningsBreakdown.map((source, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-900">{source.source}</span>
                      <span className="text-sm text-gray-500">{source.percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${source.percentage}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-500 mt-1 font-medium">
                      ${source.amount.toFixed(2)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Performance Analytics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              Performance Analytics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            
            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-blue-50 rounded-lg text-center">
                <div className="text-lg font-bold text-blue-700">
                  ${performanceAnalytics.clicksToEarningsRatio.toFixed(3)}
                </div>
                <div className="text-xs text-blue-600">Earnings per Click</div>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg text-center">
                <div className="text-lg font-bold text-purple-700">
                  ${performanceAnalytics.conversionValue.toFixed(2)}
                </div>
                <div className="text-xs text-purple-600">Avg. Conversion Value</div>
              </div>
            </div>

            {/* Monthly Trend */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Monthly Earnings Trend</h4>
              <div className="space-y-2">
                {performanceAnalytics.monthlyTrend.map((month, index) => (
                  <div key={index} className="flex items-center justify-between p-2 border border-gray-200 rounded">
                    <span className="text-sm font-medium">{month.month}</span>
                    <div className="text-right">
                      <div className="text-sm font-semibold">${month.earnings.toFixed(2)}</div>
                      <div className={`text-xs flex items-center gap-1 ${
                        month.growth >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {month.growth >= 0 ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                        {Math.abs(month.growth).toFixed(1)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Performing Days */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Best Performing Days</h4>
              <div className="space-y-2">
                {performanceAnalytics.topPerformingDays.map((day, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span className="text-sm font-medium">{day.day}</span>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-green-600">${day.earnings.toFixed(2)}</div>
                      <div className="text-xs text-gray-500">{day.conversions} conversions</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payment History */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-purple-600" />
              Payment History
            </CardTitle>
            <div className="flex items-center gap-2">
              <select 
                value={filterStatus} 
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md bg-white text-sm"
              >
                <option value="all">All Status</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="failed">Failed</option>
              </select>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-1" />
                Filter
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-3 text-sm font-medium text-gray-600">Date</th>
                  <th className="text-left py-3 px-3 text-sm font-medium text-gray-600">Amount</th>
                  <th className="text-left py-3 px-3 text-sm font-medium text-gray-600">Type</th>
                  <th className="text-left py-3 px-3 text-sm font-medium text-gray-600">Status</th>
                  <th className="text-left py-3 px-3 text-sm font-medium text-gray-600">Method</th>
                  <th className="text-left py-3 px-3 text-sm font-medium text-gray-600">Period</th>
                  <th className="text-left py-3 px-3 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPayments.map((payment) => {
                  const StatusIcon = getStatusIcon(payment.status);
                  return (
                    <tr key={payment.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-3 text-sm">{new Date(payment.date).toLocaleDateString()}</td>
                      <td className="py-4 px-3 text-sm font-semibold text-green-600">
                        ${payment.amount.toFixed(2)}
                      </td>
                      <td className="py-4 px-3 text-sm">{payment.type}</td>
                      <td className="py-4 px-3">
                        <Badge className={getStatusColor(payment.status)}>
                          <StatusIcon className="h-3 w-3 mr-1" />
                          {payment.status}
                        </Badge>
                      </td>
                      <td className="py-4 px-3 text-sm">{payment.method}</td>
                      <td className="py-4 px-3 text-sm text-gray-600">{payment.campaignPeriod}</td>
                      <td className="py-4 px-3">
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="sm">
                            <Eye className="h-3 w-3 mr-1" />
                            View
                          </Button>
                          {payment.transactionId && (
                            <Button variant="outline" size="sm">
                              <Receipt className="h-3 w-3 mr-1" />
                              Receipt
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EarningsPaymentsSection;
