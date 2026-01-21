import React, { useState, useEffect } from 'react';
import {
    LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import {
    Clock, AlertTriangle, CheckCircle2, Timer
} from 'lucide-react';
import StatCard from '../StatCard';
import Loader from '../Loader';

export default function SharedPendency({ user }) {
    // API-ready state management
    const [pendencyData, setPendencyData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('Overview');

    // Simulated API data fetch
    useEffect(() => {
        fetchPendencyData();
    }, []);

    const fetchPendencyData = async () => {
        setLoading(true);

        // TODO: Replace with actual API call
        // const response = await fetch('/api/pendency/tracking');
        // const data = await response.json();

        // Simulated data structure (API-ready format)
        const mockData = {
            stats: {
                totalPending: 109,
                totalPendingChange: -12, // negative means decrease
                overdue: 23,
                overdueChange: 5, // positive means increase
                avgResolutionTime: 4.2,
                avgResolutionChange: -0.3, // negative means improvement
                clearedThisMonth: 142,
                clearedChange: 15
            },
            pendencyTrend: [
                { month: 'Jul', pending: 130, cleared: 95, overdue: 25 },
                { month: 'Aug', pending: 120, cleared: 105, overdue: 22 },
                { month: 'Sep', pending: 110, cleared: 125, overdue: 20 },
                { month: 'Oct', pending: 105, cleared: 140, overdue: 18 },
                { month: 'Nov', pending: 98, cleared: 155, overdue: 15 },
                { month: 'Dec', pending: 85, cleared: 162, overdue: 12 },
                { month: 'Jan', pending: 109, cleared: 142, overdue: 23 }
            ],
            pendencyByNOCType: [
                { type: 'Road Cutting', pending: 35, cleared: 98 },
                { type: 'Utility', pending: 28, cleared: 115 },
                { type: 'Water Pipe', pending: 22, cleared: 87 },
                { type: 'Sewer/Drainage', pending: 18, cleared: 92 },
                { type: 'Other', pending: 6, cleared: 32 }
            ],
            zoneWisePendency: [
                { zone: 'North', pending: 32, cleared: 145 },
                { zone: 'South', pending: 28, cleared: 132 },
                { zone: 'East', pending: 24, cleared: 128 },
                { zone: 'West', pending: 25, cleared: 118 }
            ]
        };

        // Simulate API latency
        setTimeout(() => {
            setPendencyData(mockData);
            setLoading(false);
        }, 500);
    };

    const stats = [
        {
            title: 'Total Pending',
            value: pendencyData?.stats.totalPending || 0,
            change: pendencyData?.stats.totalPendingChange || 0,
            changeLabel: 'from last month',
            icon: Clock,
            bgColor: 'bg-orange-50',
            iconColor: 'text-orange-600',
            borderColor: 'border-orange-200'
        },
        {
            title: 'Overdue',
            value: pendencyData?.stats.overdue || 0,
            change: pendencyData?.stats.overdueChange || 0,
            changeLabel: 'from last month',
            icon: AlertTriangle,
            bgColor: 'bg-red-50',
            iconColor: 'text-red-600',
            borderColor: 'border-red-200'
        },
        {
            title: 'Avg Resolution Time',
            value: `${pendencyData?.stats.avgResolutionTime || 0}`,
            unit: 'days',
            change: pendencyData?.stats.avgResolutionChange || 0,
            changeLabel: 'days improvement',
            icon: Timer,
            bgColor: 'bg-blue-50',
            iconColor: 'text-blue-600',
            borderColor: 'border-blue-200'
        },
        {
            title: 'Cleared This Month',
            value: pendencyData?.stats.clearedThisMonth || 0,
            change: pendencyData?.stats.clearedChange || 0,
            changeLabel: 'increase',
            icon: CheckCircle2,
            bgColor: 'bg-green-50',
            iconColor: 'text-green-600',
            borderColor: 'border-green-200'
        }
    ];

    const tabs = ['Overview', 'By Role', 'By Zone', 'Aging Analysis'];

    if (loading) {
        return (
            <Loader text="Scanning Pendency Records..." />
        );
    }

    return (
        <div className="p-6 md:p-8 lg:p-10">
            {/* Page Title */}
            <div className="mb-8">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Pendency Tracking & Analysis</h1>
                <p className="text-sm text-gray-600 font-medium mt-1">Real-time monitoring of pending NOC applications</p>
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
                        percentage={stat.changeLabel}
                    />
                ))}
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
                <div className="border-b border-gray-100">
                    <div className="flex gap-8 px-6 md:px-8">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`py-4 text-sm font-semibold border-b-2 transition-colors ${activeTab === tab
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
                    {activeTab === 'Overview' && (
                        <div className="space-y-8">
                            {/* First Row: Pendency Trend and NOC Type */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {/* Pendency Trend Chart */}
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-6">Pendency Trend (Last 7 Months)</h3>
                                    <div className="w-full" style={{ height: '300px' }}>
                                        <ResponsiveContainer width="100%" height="100%">
                                            <LineChart
                                                data={pendencyData?.pendencyTrend || []}
                                                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                                            >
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
                                                    domain={[0, 180]}
                                                    ticks={[0, 40, 80, 120, 160]}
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
                                                    iconType="line"
                                                    wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }}
                                                />
                                                <Line
                                                    type="monotone"
                                                    dataKey="pending"
                                                    stroke="#f97316"
                                                    strokeWidth={2}
                                                    dot={{ fill: '#f97316', r: 3 }}
                                                    name="Pending"
                                                />
                                                <Line
                                                    type="monotone"
                                                    dataKey="cleared"
                                                    stroke="#10b981"
                                                    strokeWidth={2}
                                                    dot={{ fill: '#10b981', r: 3 }}
                                                    name="Cleared"
                                                />
                                                <Line
                                                    type="monotone"
                                                    dataKey="overdue"
                                                    stroke="#ef4444"
                                                    strokeWidth={2}
                                                    dot={{ fill: '#ef4444', r: 3 }}
                                                    name="Overdue"
                                                />
                                            </LineChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>

                                {/* Pendency by NOC Type */}
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-6">Pendency by NOC Type</h3>
                                    <div className="w-full" style={{ height: '300px' }}>
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart
                                                data={pendencyData?.pendencyByNOCType || []}
                                                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                                            >
                                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                                                <XAxis
                                                    dataKey="type"
                                                    axisLine={false}
                                                    tickLine={false}
                                                    tick={{ fill: '#64748b', fontSize: 11 }}
                                                    interval={0}
                                                />
                                                <YAxis
                                                    axisLine={false}
                                                    tickLine={false}
                                                    tick={{ fill: '#64748b', fontSize: 12 }}
                                                    domain={[0, 120]}
                                                    ticks={[0, 30, 60, 90, 120]}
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
                                                <Bar
                                                    dataKey="pending"
                                                    fill="#f97316"
                                                    radius={[6, 6, 0, 0]}
                                                    barSize={40}
                                                    name="Pending"
                                                />
                                                <Bar
                                                    dataKey="cleared"
                                                    fill="#10b981"
                                                    radius={[6, 6, 0, 0]}
                                                    barSize={40}
                                                    name="Cleared"
                                                />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                            </div>

                            {/* Second Row: Zone-wise Pendency Distribution */}
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-6">Zone-wise Pendency Distribution</h3>
                                <div className="w-full" style={{ height: '300px' }}>
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart
                                            data={pendencyData?.zoneWisePendency || []}
                                            layout="vertical"
                                            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                                        >
                                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                                            <XAxis
                                                type="number"
                                                axisLine={false}
                                                tickLine={false}
                                                tick={{ fill: '#64748b', fontSize: 12 }}
                                                domain={[0, 160]}
                                                ticks={[0, 40, 80, 120, 160]}
                                            />
                                            <YAxis
                                                type="category"
                                                dataKey="zone"
                                                axisLine={false}
                                                tickLine={false}
                                                tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }}
                                                width={60}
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
                                            <Bar
                                                dataKey="pending"
                                                fill="#f97316"
                                                radius={[0, 6, 6, 0]}
                                                barSize={30}
                                                name="Pending"
                                            />
                                            <Bar
                                                dataKey="cleared"
                                                fill="#10b981"
                                                radius={[0, 6, 6, 0]}
                                                barSize={30}
                                                name="Cleared"
                                            />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'By Zone' && (
                        <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-6">Zone-wise Pendency Distribution</h3>
                            <div className="w-full" style={{ height: '350px' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart
                                        data={pendencyData?.zoneWisePendency || []}
                                        layout="vertical"
                                        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                                    >
                                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                                        <XAxis
                                            type="number"
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: '#64748b', fontSize: 12 }}
                                            domain={[0, 160]}
                                            ticks={[0, 40, 80, 120, 160]}
                                        />
                                        <YAxis
                                            type="category"
                                            dataKey="zone"
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }}
                                            width={60}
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
                                        <Bar
                                            dataKey="pending"
                                            fill="#f97316"
                                            radius={[0, 6, 6, 0]}
                                            barSize={30}
                                            name="Pending"
                                        />
                                        <Bar
                                            dataKey="cleared"
                                            fill="#10b981"
                                            radius={[0, 6, 6, 0]}
                                            barSize={30}
                                            name="Cleared"
                                        />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    )}

                    {(activeTab === 'By Role' || activeTab === 'Aging Analysis') && (
                        <div className="text-center py-12">
                            <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                <Clock className="w-8 h-8 text-gray-400" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">{activeTab} Tab</h3>
                            <p className="text-sm text-gray-600">This view is ready for implementation with API data</p>
                            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg inline-block">
                                <p className="text-sm text-blue-800">
                                    Connect to <code className="bg-blue-100 px-2 py-0.5 rounded text-xs">
                                        /api/pendency/{activeTab.toLowerCase().replace(' ', '-')}
                                    </code> endpoint
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* API Info */}
            <div className="p-5 bg-blue-50 border border-blue-200 rounded-xl">
                <p className="text-sm text-blue-800 leading-relaxed">
                    <span className="font-semibold">API Ready:</span> This page is designed to fetch data from backend APIs.
                    Update the <code className="bg-blue-100 px-2 py-1 rounded text-xs font-mono">fetchPendencyData()</code> function
                    to connect to your actual API endpoint.
                </p>
            </div>
        </div>
    );
}
