import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Header from '../components/Header';
import Loader from '../components/Loader';
import StatCard from '../components/StatCard';
import ZoneChart from '../components/ZoneChart';
import { Clock, TrendingUp, DollarSign, Zap } from 'lucide-react';

export default function MunicipalDashboard({ user, onLogout }) {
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
        // const response = await fetch('/api/dashboard/overview');
        // const data = await response.json();

        // Simulated data structure (API-ready format)
        const mockData = {
            stats: [
                {
                    title: 'Avg Approval Time',
                    value: '3.9',
                    unit: 'days',
                    trend: 'up',
                    trendValue: 12,
                    target: '4 days',
                    icon: Clock,
                },
                {
                    title: 'Compliance Rate',
                    value: '94',
                    unit: '%',
                    trend: 'up',
                    trendValue: 3,
                    target: '95%',
                    icon: TrendingUp,
                },
                {
                    title: 'Revenue Collection',
                    value: '₹8.45',
                    unit: 'L',
                    trend: 'up',
                    trendValue: 22,
                    target: '10L',
                    icon: DollarSign,
                },
                {
                    title: 'Emergency Response',
                    value: '1.8',
                    unit: 'hrs',
                    trend: 'up',
                    trendValue: 15,
                    target: '2 hrs',
                    icon: Zap,
                },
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
            <Header userName={user?.name || "Rajesh Kumar"} userRole={user?.role || "Municipal Commissioner"} onLogout={onLogout} onMenuClick={() => setIsSidebarOpen(true)} />

            {/* Main Content Area */}
            <main className="lg:pl-64 pt-16 min-h-screen">
                {loading ? (
                    <Loader text="Initializing Municipal Panel..." />
                ) : (
                    <div className="p-6 md:p-8 lg:p-10 space-y-8">
                        {/* Page Title & Subtitle */}
                        <div className="space-y-1">
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Municipal Commissioner Dashboard</h1>
                            <p className="text-sm text-gray-600 font-medium">City-wide overview and strategic insights</p>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {dashboardData?.stats.map((stat, index) => (
                                <StatCard key={index} {...stat} />
                            ))}
                        </div>

                        {/* Zone Chart */}
                        <ZoneChart />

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