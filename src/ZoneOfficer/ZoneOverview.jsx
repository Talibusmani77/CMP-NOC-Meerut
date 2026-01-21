import React, { useState, useEffect } from 'react';
import {
    FileText,
    Clock,
    CheckCircle,
    XCircle,
    PlayCircle,
    CheckSquare,
    AlertTriangle,
    IndianRupee
} from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend
} from 'recharts';
import Sidebar from './Sidebar';
import Header from '../components/Header';
import Loader from '../components/Loader';
import StatCard from '../components/StatCard';

export default function ZoneOverview({ user, onLogout }) {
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
        // const response = await fetch('/api/dashboard/zone-overview');
        // const data = await response.json();

        // Simulated data structure (API-ready format)
        const mockData = {
            stats: [
                {
                    title: 'Total Applications',
                    value: '245',
                    unit: '',
                    trend: 'up',
                    trendValue: 8,
                    target: '300',
                    icon: FileText,
                },
                {
                    title: 'Pending Approvals',
                    value: '18',
                    unit: '',
                    trend: 'down',
                    trendValue: 15,
                    target: '10',
                    icon: Clock,
                },
                {
                    title: 'Approved',
                    value: '156',
                    unit: '',
                    trend: 'up',
                    trendValue: 12,
                    target: '200',
                    icon: CheckCircle,
                },
                {
                    title: 'Rejected',
                    value: '12',
                    unit: '',
                    trend: 'down',
                    trendValue: 5,
                    target: '5',
                    icon: XCircle,
                },
                {
                    title: 'In Progress',
                    value: '42',
                    unit: '',
                    trend: 'up',
                    trendValue: 10,
                    target: '50',
                    icon: PlayCircle,
                },
                {
                    title: 'Completed',
                    value: '17',
                    unit: '',
                    trend: 'up',
                    trendValue: 20,
                    target: '25',
                    icon: CheckSquare,
                },
                {
                    title: 'Emergency NOCs',
                    value: '8',
                    unit: '',
                    trend: 'up',
                    trendValue: 3,
                    target: '5',
                    icon: AlertTriangle,
                },
                {
                    title: 'Penalty Collected',
                    value: '₹12.50',
                    unit: 'L',
                    trend: 'up',
                    trendValue: 18,
                    target: '15L',
                    icon: IndianRupee,
                },
            ],
            zoneStatusData: [
                { zone: 'Zone 1 - North', Approved: 45, Pending: 12, SLABreached: 2 },
                { zone: 'Zone 2 - South', Approved: 38, Pending: 8, SLABreached: 1 },
                { zone: 'Zone 3 - East', Approved: 42, Pending: 5, SLABreached: 0 },
                { zone: 'Zone 4 - West', Approved: 32, Pending: 4, SLABreached: 1 },
            ],
            distributionData: [
                { name: 'Approved', value: 68, color: '#10B981' },
                { name: 'In Progress', value: 18, color: '#8B5CF6' },
                { name: 'Pending', value: 8, color: '#F59E0B' },
                { name: 'Rejected', value: 5, color: '#EF4444' },
            ]
        };

        // Simulate API latency
        setTimeout(() => {
            setDashboardData(mockData);
            setLoading(false);
        }, 500);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Sidebar */}
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} activeItem="Zone Overview" />

            {/* Header */}
            <Header userName={user?.name || "Priya Sharma"} userRole={user?.role || "Zonal Officer"} onLogout={onLogout} onMenuClick={() => setIsSidebarOpen(true)} />

            {/* Main Content Area */}
            <main className="lg:pl-64 pt-16 min-h-screen">
                {loading ? (
                    <Loader text="Loading Zone Overview..." />
                ) : (
                    <div className="p-6 md:p-8 lg:p-10 space-y-8">
                        {/* Page Title & Subtitle */}
                        <div className="space-y-1">
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Zone Overview - North Zone</h1>
                            <p className="text-sm text-gray-600 font-medium">Comprehensive zone performance metrics</p>
                        </div>

                        {/* Stats Grid - 4 Columns x 2 Rows */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {dashboardData?.stats.map((stat, index) => (
                                <StatCard key={index} {...stat} />
                            ))}
                        </div>

                        {/* Charts Grid */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                            {/* Zone-wise Status */}
                            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                                <h3 className="text-gray-700 font-semibold mb-6">Zone-wise Application Status</h3>
                                <div className="h-72">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={dashboardData?.zoneStatusData} barSize={20}>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                            <XAxis dataKey="zone" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 10 }} dy={10} />
                                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                                            <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                                            <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                                            <Bar dataKey="Approved" fill="#10B981" radius={[4, 4, 0, 0]} name="Approved" />
                                            <Bar dataKey="Pending" fill="#F59E0B" radius={[4, 4, 0, 0]} name="Pending" />
                                            <Bar dataKey="SLABreached" fill="#EF4444" radius={[4, 4, 0, 0]} name="SLA Breached" />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* Status Distribution */}
                            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                                <h3 className="text-gray-700 font-semibold mb-6">Application Status Distribution</h3>
                                <div className="h-72">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={dashboardData?.distributionData}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={60}
                                                outerRadius={90}
                                                paddingAngle={5}
                                                dataKey="value"
                                                label={({ name, value }) => `${name} ${value}%`}
                                                labelLine={{ stroke: '#94A3B8', strokeWidth: 1 }}
                                            >
                                                {dashboardData?.distributionData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                                ))}
                                            </Pie>
                                            <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                                            <Legend 
                                                iconType="circle" 
                                                verticalAlign="bottom" 
                                                height={36}
                                                formatter={(value, entry) => `${value} (${entry.payload.value}%)`}
                                            />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </div>

                        {/* API Info */}
                        <div className="p-5 bg-blue-50 border border-blue-200 rounded-xl">
                            <p className="text-sm text-blue-800 leading-relaxed">
                                <span className="font-semibold">API Ready:</span> This dashboard is designed to fetch data from backend APIs.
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