import React, { useState, useEffect } from 'react';
import {
    AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import {
    FileText, CheckCircle, Clock, DollarSign, Download, ChevronDown, AlertCircle
} from 'lucide-react';
import StatCard from '../StatCard';
import Loader from '../Loader';

export default function SharedReports({ user }) {
    // API-ready state management
    const [reportsData, setReportsData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('Emergency vs Planned');
    const [timePeriod, setTimePeriod] = useState('Monthly');

    // Simulated API data fetch
    useEffect(() => {
        fetchReportsData();
    }, [timePeriod]);

    const fetchReportsData = async () => {
        setLoading(true);

        // TODO: Replace with actual API call
        // const response = await fetch(`/api/reports/analytics?period=${timePeriod}`);
        // const data = await response.json();

        // Simulated data structure (API-ready format)
        const mockData = {
            stats: {
                totalApplications: 653,
                totalApplicationsChange: 15, // percentage increase
                approvalRate: 81,
                approvalRateChange: 3, // percentage improvement
                avgProcessingTime: 3.9,
                avgProcessingTimeChange: -1.2, // negative means faster (improvement)
                revenueCollected: 8.45, // in lakhs
                revenueCollectedChange: 22 // percentage increase
            },
            emergencyVsPlanned: [
                { month: 'Jul', emergency: 12, planned: 58 },
                { month: 'Aug', emergency: 15, planned: 62 },
                { month: 'Sep', emergency: 10, planned: 55 },
                { month: 'Oct', emergency: 18, planned: 68 },
                { month: 'Nov', emergency: 14, planned: 65 },
                { month: 'Dec', emergency: 16, planned: 72 },
                { month: 'Jan', emergency: 14, planned: 78 }
            ],
            nocTypeDistribution: [
                { name: 'Road', value: 28, color: '#3b82f6' },
                { name: 'Utility', value: 30, color: '#10b981' },
                { name: 'Water', value: 23, color: '#f59e0b' },
                { name: 'Sewer/Drainage', value: 23, color: '#ef4444' },
                { name: 'Other', value: 8, color: '#8b5cf6' }
            ],
            emergencyStats: {
                totalEmergencyNOCs: 99,
                emergencyPercentage: 15,
                avgApprovalTime: 1.8, // in hours
                emergencyApprovalRate: 92
            }
        };

        // Simulate API latency
        setTimeout(() => {
            setReportsData(mockData);
            setLoading(false);
        }, 500);
    };

    const handleExport = () => {
        // TODO: Implement actual export functionality
        // This would typically generate a PDF or Excel file
        console.log('Exporting report for period:', timePeriod);
        alert(`Report export initiated for ${timePeriod} period`);
    };

    const stats = [
        {
            title: 'Total Applications',
            value: reportsData?.stats.totalApplications || 0,
            change: reportsData?.stats.totalApplicationsChange || 0,
            changeLabel: 'vs last period',
            icon: FileText,
            iconColor: 'text-blue-600',
            bgColor: 'bg-blue-50',
            borderColor: 'border-blue-200'
        },
        {
            title: 'Approval Rate',
            value: `${reportsData?.stats.approvalRate || 0}%`,
            change: reportsData?.stats.approvalRateChange || 0,
            changeLabel: 'improvement',
            icon: CheckCircle,
            iconColor: 'text-green-600',
            bgColor: 'bg-green-50',
            borderColor: 'border-green-200'
        },
        {
            title: 'Avg Processing Time',
            value: reportsData?.stats.avgProcessingTime || 0,
            unit: 'days',
            change: reportsData?.stats.avgProcessingTimeChange || 0,
            changeLabel: 'days faster',
            icon: Clock,
            iconColor: 'text-orange-600',
            bgColor: 'bg-orange-50',
            borderColor: 'border-orange-200'
        },
        {
            title: 'Revenue Collected',
            value: `₹${reportsData?.stats.revenueCollected || 0}L`,
            change: reportsData?.stats.revenueCollectedChange || 0,
            changeLabel: 'increase',
            icon: DollarSign,
            iconColor: 'text-purple-600',
            bgColor: 'bg-purple-50',
            borderColor: 'border-purple-200'
        }
    ];

    const tabs = ['Emergency vs Planned', 'Zone-wise Analysis', 'Ward Performance', 'Compliance', 'Revenue'];

    if (loading) {
        return (
            <Loader text="Generating Analytics Report..." />
        );
    }

    return (
        <div className="p-6 md:p-8 lg:p-10">
            {/* Page Title with Controls */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Reports & Analytics</h1>
                    <p className="text-sm text-gray-600 font-medium mt-1">Comprehensive MIS reports and data visualization</p>
                </div>
                <div className="flex items-center gap-3">
                    {/* Time Period Selector */}
                    <div className="relative">
                        <select
                            value={timePeriod}
                            onChange={(e) => setTimePeriod(e.target.value)}
                            className="appearance-none bg-white border border-gray-200 rounded-lg px-4 py-2.5 pr-10 text-sm font-medium text-gray-700 hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 cursor-pointer transition-all"
                        >
                            <option value="Weekly">Weekly</option>
                            <option value="Monthly">Monthly</option>
                            <option value="Quarterly">Quarterly</option>
                            <option value="Yearly">Yearly</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>

                    {/* Export Button */}
                    <button
                        onClick={handleExport}
                        className="flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 rounded-lg hover:bg-gray-800 transition-all font-semibold text-sm shadow-sm hover:shadow-md"
                    >
                        <Download className="w-4 h-4" />
                        Export Report
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                {stats.map((stat, index) => (
                    <StatCard
                        key={index}
                        title={stat.title}
                        value={stat.value}
                        unit={stat.unit}
                        icon={stat.icon}
                        trend={stat.change >= 0 ? 'up' : 'down'}
                        trendValue={Math.abs(stat.change)}
                    />
                ))}
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6 font-inter">
                <div className="border-b border-gray-100">
                    <div className="flex gap-8 px-6 md:px-8 overflow-x-auto">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`py-4 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${activeTab === tab
                                    ? 'border-orange-600 text-orange-600'
                                    : 'border-transparent text-gray-600 hover:text-gray-900'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Tab Content */}
                <div className="p-6 md:p-8">
                    {activeTab === 'Emergency vs Planned' && (
                        <div className="space-y-8">
                            {/* Charts Row */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {/* Emergency vs Planned NOCs Area Chart */}
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-6">Emergency vs Planned NOCs (Trend)</h3>
                                    <div className="w-full" style={{ height: '300px' }}>
                                        <ResponsiveContainer width="100%" height="100%">
                                            <AreaChart
                                                data={reportsData?.emergencyVsPlanned || []}
                                                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                                            >
                                                <defs>
                                                    <linearGradient id="colorEmergency" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                                                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1} />
                                                    </linearGradient>
                                                    <linearGradient id="colorPlanned" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1} />
                                                    </linearGradient>
                                                </defs>
                                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                                <XAxis
                                                    dataKey="month"
                                                    axisLine={false}
                                                    tickLine={false}
                                                    tick={{ fill: '#64748b', fontSize: 12 }}
                                                />
                                                <YAxis
                                                    axisLine={false}
                                                    tickLine={false}
                                                    tick={{ fill: '#64748b', fontSize: 12 }}
                                                    domain={[0, 100]}
                                                    ticks={[0, 25, 50, 75, 100]}
                                                />
                                                <Tooltip
                                                    contentStyle={{
                                                        backgroundColor: 'white',
                                                        border: '1px solid #e5e7eb',
                                                        borderRadius: '8px',
                                                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                                                        fontSize: '13px',
                                                        fontWeight: 500
                                                    }}
                                                />
                                                <Legend
                                                    iconType="square"
                                                    wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }}
                                                />
                                                <Area
                                                    type="monotone"
                                                    dataKey="emergency"
                                                    stroke="#ef4444"
                                                    strokeWidth={2}
                                                    fill="url(#colorEmergency)"
                                                    name="Emergency"
                                                />
                                                <Area
                                                    type="monotone"
                                                    dataKey="planned"
                                                    stroke="#3b82f6"
                                                    strokeWidth={2}
                                                    fill="url(#colorPlanned)"
                                                    name="Planned"
                                                />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>

                                {/* NOC Type Distribution Pie Chart */}
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-6">NOC Type Distribution</h3>
                                    <div className="w-full" style={{ height: '300px' }}>
                                        <ResponsiveContainer width="100%" height="100%">
                                            <PieChart>
                                                <Pie
                                                    data={reportsData?.nocTypeDistribution || []}
                                                    cx="50%"
                                                    cy="50%"
                                                    labelLine={false}
                                                    label={({ name, value }) => `${name}: ${value}%`}
                                                    outerRadius={100}
                                                    fill="#8884d8"
                                                    dataKey="value"
                                                >
                                                    {reportsData?.nocTypeDistribution.map((entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                                    ))}
                                                </Pie>
                                                <Tooltip
                                                    contentStyle={{
                                                        backgroundColor: 'white',
                                                        border: '1px solid #e5e7eb',
                                                        borderRadius: '8px',
                                                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                                                        fontSize: '13px',
                                                        fontWeight: 500
                                                    }}
                                                />
                                                <Legend
                                                    iconType="circle"
                                                    wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }}
                                                />
                                            </PieChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                            </div>

                            {/* Emergency NOC Statistics */}
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-6">Emergency NOC Statistics</h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                    {/* Total Emergency NOCs */}
                                    <div className="bg-white rounded-xl p-6 border border-red-200 hover:shadow-sm transition-all">
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="bg-red-50 rounded-full p-2 border border-red-100">
                                                <AlertCircle className="w-5 h-5 text-red-600" />
                                            </div>
                                            <p className="text-sm text-gray-600 font-semibold">Total Emergency NOCs</p>
                                        </div>
                                        <h3 className="text-3xl font-bold text-gray-900 mb-2">
                                            {reportsData?.emergencyStats.totalEmergencyNOCs || 0}
                                        </h3>
                                        <p className="text-xs text-gray-500 font-medium">
                                            {reportsData?.emergencyStats.emergencyPercentage}% of total applications
                                        </p>
                                    </div>

                                    {/* Avg Approval Time */}
                                    <div className="bg-white rounded-xl p-6 border border-orange-200 hover:shadow-sm transition-all">
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="bg-orange-50 rounded-full p-2 border border-orange-100">
                                                <Clock className="w-5 h-5 text-orange-600" />
                                            </div>
                                            <p className="text-sm text-gray-600 font-semibold">Avg Approval Time</p>
                                        </div>
                                        <div className="flex items-baseline gap-1 mb-2">
                                            <h3 className="text-3xl font-bold text-gray-900">
                                                {reportsData?.emergencyStats.avgApprovalTime || 0}
                                            </h3>
                                            <span className="text-base text-gray-600 font-medium">hrs</span>
                                        </div>
                                        <p className="text-xs text-gray-500 font-medium">Fast-track processing</p>
                                    </div>

                                    {/* Approval Rate */}
                                    <div className="bg-white rounded-xl p-6 border border-green-200 hover:shadow-sm transition-all">
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="bg-green-50 rounded-full p-2 border border-green-100">
                                                <CheckCircle className="w-5 h-5 text-green-600" />
                                            </div>
                                            <p className="text-sm text-gray-600 font-semibold">Approval Rate</p>
                                        </div>
                                        <h3 className="text-3xl font-bold text-gray-900 mb-2">
                                            {reportsData?.emergencyStats.emergencyApprovalRate || 0}%
                                        </h3>
                                        <p className="text-xs text-gray-500 font-medium">High approval for emergencies</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {(activeTab === 'Zone-wise Analysis' || activeTab === 'Ward Performance' || activeTab === 'Compliance' || activeTab === 'Revenue') && (
                        <div className="text-center py-12 px-6">
                            <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                <FileText className="w-8 h-8 text-gray-400" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">{activeTab} Tab</h3>
                            <p className="text-sm text-gray-600">This view is ready for implementation with API data</p>
                            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg inline-block">
                                <p className="text-sm text-blue-800">
                                    Connect to <code className="bg-blue-100 px-2 py-0.5 rounded text-xs">
                                        /api/reports/{activeTab.toLowerCase().replace(/ /g, '-')}
                                    </code> endpoint
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* API Info */}
            <div className="p-5 bg-blue-50 border border-blue-200 rounded-xl font-inter">
                <p className="text-sm text-blue-800 leading-relaxed">
                    <span className="font-semibold">API Ready:</span> This page is designed to fetch data from backend APIs.
                    Update the <code className="bg-blue-100 px-2 py-1 rounded text-xs font-mono">fetchReportsData()</code> function
                    to connect to your actual API endpoint. The time period selector triggers data refresh automatically.
                </p>
            </div>
        </div>
    );
}
