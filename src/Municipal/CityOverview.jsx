import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import {
    FileText,
    Clock,
    CheckCircle,
    XCircle,
    PlayCircle,
    CheckCircle2,
    AlertTriangle,
    DollarSign
} from 'lucide-react';
import Sidebar from './Sidebar';
import Header from '../components/Header';
import Loader from '../components/Loader';
import StatCard from '../components/StatCard';

export default function CityOverview({ user, onLogout }) {
    // API-ready state management
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Simulated API data fetch
    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        setLoading(true);

        // TODO: Replace with actual API call
        // const response = await fetch('/api/dashboard/city-overview');
        // const data = await response.json();

        // Simulated data structure (API-ready format)
        const mockData = {
            stats: {
                totalApplications: 245,
                pendingApprovals: 18,
                approved: 156,
                rejected: 12,
                inProgress: 42,
                completed: 17,
                emergencyNOCs: 8,
                penaltyCollected: 12.50
            },
            zoneWiseStatus: [
                { zone: 'Zone 1', applications: 45, approved: 32, pending: 13 },
                { zone: 'Zone 2', applications: 38, approved: 25, pending: 13 },
                { zone: 'Zone 3', applications: 42, approved: 30, pending: 12 },
                { zone: 'Zone 4', applications: 30, approved: 20, pending: 10 }
            ],
            statusDistribution: [
                { name: 'Approved', value: 68, count: 156 },
                { name: 'Pending', value: 15, count: 35 },
                { name: 'Rejected', value: 10, count: 23 },
                { name: 'In Progress', value: 7, count: 16 }
            ]
        };

        // Simulate API latency
        setTimeout(() => {
            setDashboardData(mockData);
            setLoading(false);
        }, 500);
    };

    const statCards = [
        {
            title: 'Total Applications',
            value: dashboardData?.stats.totalApplications || 0,
            icon: FileText,
            color: 'blue'
        },
        {
            title: 'Pending Approvals',
            value: dashboardData?.stats.pendingApprovals || 0,
            icon: Clock,
            color: 'yellow'
        },
        {
            title: 'Approved',
            value: dashboardData?.stats.approved || 0,
            icon: CheckCircle,
            color: 'green'
        },
        {
            title: 'Rejected',
            value: dashboardData?.stats.rejected || 0,
            icon: XCircle,
            color: 'red'
        },
        {
            title: 'In Progress',
            value: dashboardData?.stats.inProgress || 0,
            icon: PlayCircle,
            color: 'purple'
        },
        {
            title: 'Completed',
            value: dashboardData?.stats.completed || 0,
            icon: CheckCircle2,
            color: 'teal'
        },
        {
            title: 'Emergency NOCs',
            value: dashboardData?.stats.emergencyNOCs || 0,
            icon: AlertTriangle,
            color: 'orange'
        },
        {
            title: 'Penalty Collected',
            value: `₹${dashboardData?.stats.penaltyCollected || 0}L`,
            icon: DollarSign,
            color: 'indigo'
        }
    ];

    const COLORS = {
        'Approved': '#10b981',
        'Pending': '#f59e0b',
        'Rejected': '#ef4444',
        'In Progress': '#8b5cf6'
    };

    const renderCustomLabel = (entry) => {
        return `${entry.value}%`;
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Sidebar */}
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

            {/* Header */}
            <Header userName={user?.name || "Rajesh Kumar"} userRole={user?.role || "Municipal Commissioner"} onLogout={onLogout} onMenuClick={() => setIsSidebarOpen(true)} />

            {/* Main Content Area */}
            <main className="lg:pl-64 pt-16 min-h-screen font-inter">
                {loading ? (
                    <Loader text="Analyzing City Data..." />
                ) : (
                    <div className="p-6 md:p-8 lg:p-10 space-y-8">
                        {/* Welcome Section */}
                        <div className="space-y-1">
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">City Overview</h1>
                            <p className="text-sm text-gray-600 font-medium">Current status of all municipal NOC activities</p>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                            {statCards.map((stat, index) => (
                                <StatCard
                                    key={index}
                                    title={stat.title}
                                    value={stat.value}
                                    icon={stat.icon}
                                    trend="up"
                                    trendValue={10}
                                />
                            ))}
                        </div>

                        {/* Charts Section */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Zone-wise Application Status */}
                            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-100">
                                <h3 className="text-xl font-semibold text-gray-900 mb-6">Zone-wise Application Status</h3>
                                <div className="h-[300px] w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart
                                            data={dashboardData?.zoneWiseStatus || []}
                                            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                                        >
                                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                                            <XAxis
                                                dataKey="zone"
                                                axisLine={false}
                                                tickLine={false}
                                                tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }}
                                            />
                                            <YAxis
                                                axisLine={false}
                                                tickLine={false}
                                                tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }}
                                                domain={[0, 60]}
                                                ticks={[0, 15, 30, 45, 60]}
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
                                                cursor={{ fill: 'rgba(249, 115, 22, 0.05)' }}
                                            />
                                            <Bar
                                                dataKey="approved"
                                                fill="#10b981"
                                                radius={[6, 6, 0, 0]}
                                                barSize={40}
                                                name="Approved"
                                            />
                                            <Bar
                                                dataKey="pending"
                                                fill="#f59e0b"
                                                radius={[6, 6, 0, 0]}
                                                barSize={40}
                                                name="Pending"
                                            />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* Application Status Distribution */}
                            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-100">
                                <h3 className="text-xl font-semibold text-gray-900 mb-6">Application Status Distribution</h3>
                                <div className="h-[300px] w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={dashboardData?.statusDistribution || []}
                                                cx="50%"
                                                cy="50%"
                                                labelLine={false}
                                                label={renderCustomLabel}
                                                outerRadius={100}
                                                fill="#8884d8"
                                                dataKey="value"
                                            >
                                                {dashboardData?.statusDistribution.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={COLORS[entry.name]} />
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
                                                formatter={(value, name, props) => [`${props.payload.count} (${value}%)`, name]}
                                            />
                                            <Legend
                                                verticalAlign="bottom"
                                                iconType="circle"
                                                wrapperStyle={{ paddingTop: '20px' }}
                                                formatter={(value, entry) => (
                                                    <span style={{ color: '#64748b', fontSize: '12px', fontWeight: 500 }}>
                                                        {value}
                                                    </span>
                                                )}
                                            />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </div>

                        {/* Data Source Info */}
                        <div className="p-5 bg-blue-50 border border-blue-200 rounded-xl">
                            <p className="text-sm text-blue-800 leading-relaxed">
                                <span className="font-semibold">API Ready:</span> This page is designed to fetch data from backend APIs.
                                Update the <code className="bg-blue-100 px-2 py-1 rounded text-xs font-mono">fetchDashboardData()</code> function
                                to connect to your actual API endpoint.
                            </p>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}