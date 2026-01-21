import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Header from '../components/Header';
import Loader from '../components/Loader';
import StatCard from '../components/StatCard';
import { FileText, CheckCircle, DollarSign, AlertTriangle } from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
    Legend
} from 'recharts';

export default function ZonalDashboard({ user, onLogout }) {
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
        // const response = await fetch('/api/dashboard/zonal-overview');
        // const data = await response.json();

        // Simulated data structure (API-ready format)
        const mockData = {
            stats: [
                {
                    title: 'Total Applications',
                    value: '178',
                    unit: '',
                    trend: 'up',
                    trendValue: 12,
                    target: '200',
                    icon: FileText,
                },
                {
                    title: 'Compliance Rate',
                    value: '91',
                    unit: '%',
                    trend: 'up',
                    trendValue: 3,
                    target: '95%',
                    icon: CheckCircle,
                },
                {
                    title: 'Revenue (Month)',
                    value: '₹2.9',
                    unit: 'L',
                    trend: 'up',
                    trendValue: 15,
                    target: '3.5L',
                    icon: DollarSign,
                },
                {
                    title: 'Active Violations',
                    value: '7',
                    unit: '',
                    trend: 'down',
                    trendValue: 22,
                    target: '0',
                    icon: AlertTriangle,
                },
            ],
            wardPerformanceData: [
                { ward: 'Ward 1', applications: 45 },
                { ward: 'Ward 2', applications: 42 },
                { ward: 'Ward 3', applications: 38 },
                { ward: 'Ward 4', applications: 35 },
            ],
            revenueTrendData: [
                { month: 'Oct', fees: 195000, penalties: 45000 },
                { month: 'Nov', fees: 205000, penalties: 35000 },
                { month: 'Dec', fees: 220000, penalties: 28000 },
                { month: 'Jan', fees: 235000, penalties: 52000 },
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
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} activeItem="Dashboard" />

            {/* Header */}
            <Header userName={user?.name || "Priya Sharma"} userRole={user?.role || "Zonal Officer"} onLogout={onLogout} onMenuClick={() => setIsSidebarOpen(true)} />

            {/* Main Content Area */}
            <main className="lg:pl-64 pt-16 min-h-screen">
                {loading ? (
                    <Loader text="Initializing Zonal Panel..." />
                ) : (
                    <div className="p-6 md:p-8 lg:p-10 space-y-8">
                        {/* Page Title & Subtitle */}
                        <div className="space-y-1">
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Zonal Officer Dashboard - North Zone</h1>
                            <p className="text-sm text-gray-600 font-medium">Monitor zone performance and compliance</p>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {dashboardData?.stats.map((stat, index) => (
                                <StatCard key={index} {...stat} />
                            ))}
                        </div>

                        {/* Charts Grid */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                            {/* Ward-wise Performance */}
                            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                                <h3 className="text-gray-700 font-semibold mb-6">Ward-wise Performance</h3>
                                <div className="h-72">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={dashboardData?.wardPerformanceData} barSize={40}>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                            <XAxis dataKey="ward" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                                            <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                                            <Bar dataKey="applications" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* Revenue Trend */}
                            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                                <h3 className="text-gray-700 font-semibold mb-6">Revenue Trend</h3>
                                <div className="h-72">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={dashboardData?.revenueTrendData}>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                                            <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                                            <Legend iconType="circle" verticalAlign="bottom" height={36} />
                                            <Line type="monotone" dataKey="fees" stroke="#3B82F6" strokeWidth={2} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} name="Fees" />
                                            <Line type="monotone" dataKey="penalties" stroke="#EF4444" strokeWidth={2} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} name="Penalties" />
                                        </LineChart>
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