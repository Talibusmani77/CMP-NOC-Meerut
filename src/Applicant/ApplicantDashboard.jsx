import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    FileText,
    CheckCircle,
    Clock,
    TrendingUp,
    PlusCircle,
    Search,
    CheckSquare,
    ChevronRight,
    Loader2
} from 'lucide-react';
import {
    PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
    LineChart, Line, XAxis, YAxis, CartesianGrid
} from 'recharts';
import Sidebar from './Sidebar';
import Header from '../components/Header';
import Loader from '../components/Loader';

import StatusCard from '../components/StatusCard';
import QuickActionCard from '../components/QuickActionCard';

export default function ApplicantDashboard({ user, onLogout }) {
    const [loading, setLoading] = useState(true);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [dashboardData, setDashboardData] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            // Simulate API call
            setTimeout(() => {
                setDashboardData({
                    stats: {
                        total: 18,
                        approved: 12,
                        pending: 5,
                        successRate: 94
                    },
                    statusData: [
                        { name: 'Approved', value: 12, color: '#3b82f6' },
                        { name: 'Pending', value: 3, color: '#10b981' },
                        { name: 'In Review', value: 2, color: '#f59e0b' },
                        { name: 'Rejected', value: 1, color: '#ef4444' },
                    ],
                    timelineData: [
                        { name: 'Aug', submitted: 2, approved: 1 },
                        { name: 'Sep', submitted: 3, approved: 2 },
                        { name: 'Oct', submitted: 4, approved: 3 },
                        { name: 'Nov', submitted: 2, approved: 2 },
                        { name: 'Dec', submitted: 3, approved: 2 },
                        { name: 'Jan', submitted: 4, approved: 2 },
                    ]
                });
                setLoading(false);
            }, 800);
        };
        fetchData();
    }, []);


    return (
        <div className="min-h-screen bg-gray-50">
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

            <Header
                userName={user?.name || "Vikram Singh"}
                userRole={user?.role || "Applicant / Utility Agency"}
                onLogout={onLogout}
                onMenuClick={() => setIsSidebarOpen(true)}
            />

            <main className="lg:pl-64 pt-16 min-h-screen">
                {loading ? (
                    <Loader text="Initializing Dashboard..." />
                ) : (
                    <div className="p-6 md:p-8 lg:p-10 space-y-8">
                        {/* Page Title */}
                        <div className="space-y-1">
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">My Applications Dashboard</h1>
                            <p className="text-sm text-gray-600 font-medium">Track and manage your NOC applications</p>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            <StatusCard title="Total Applications" value={dashboardData?.stats.total || 0} color="blue" icon={FileText} />
                            <StatusCard title="Approved" value={dashboardData?.stats.approved || 0} color="green" icon={CheckCircle} />
                            <StatusCard title="Pending" value={dashboardData?.stats.pending || 0} color="orange" icon={Clock} />
                            <StatusCard title="Success Rate" value={dashboardData?.stats.successRate || 0} color="indigo" icon={TrendingUp} percentage="%" />
                        </div>

                        {/* Charts Grid */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Status Distribution */}
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-base font-semibold text-gray-900 mb-6">Application Status Distribution</h3>
                                <div className="w-full relative overflow-hidden" style={{ height: '320px', minWidth: 0 }}>
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={dashboardData?.statusData || []}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={60}
                                                outerRadius={100}
                                                paddingAngle={5}
                                                dataKey="value"
                                            >
                                                {dashboardData?.statusData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                                ))}
                                            </Pie>
                                            <Tooltip
                                                contentStyle={{
                                                    borderRadius: '8px',
                                                    border: 'none',
                                                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                                                    fontSize: '14px',
                                                    fontWeight: 500
                                                }}
                                            />
                                            <Legend
                                                verticalAlign="bottom"
                                                height={36}
                                                wrapperStyle={{
                                                    fontSize: '13px',
                                                    fontWeight: 500
                                                }}
                                            />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* Timeline Chart */}
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-base font-semibold text-gray-900 mb-6">Application Timeline (Last 6 Months)</h3>
                                <div className="w-full relative overflow-hidden" style={{ height: '320px', minWidth: 0 }}>
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={dashboardData?.timelineData || []}>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                            <XAxis
                                                dataKey="name"
                                                axisLine={false}
                                                tickLine={false}
                                                tick={{ fill: '#64748b', fontSize: 13, fontWeight: 500 }}
                                                dy={10}
                                            />
                                            <YAxis
                                                axisLine={false}
                                                tickLine={false}
                                                tick={{ fill: '#64748b', fontSize: 13, fontWeight: 500 }}
                                            />
                                            <Tooltip
                                                contentStyle={{
                                                    borderRadius: '8px',
                                                    border: 'none',
                                                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                                                    fontSize: '14px',
                                                    fontWeight: 500
                                                }}
                                            />
                                            <Legend
                                                verticalAlign="bottom"
                                                height={36}
                                                wrapperStyle={{
                                                    fontSize: '13px',
                                                    fontWeight: 500
                                                }}
                                            />
                                            <Line
                                                type="monotone"
                                                dataKey="submitted"
                                                stroke="#3b82f6"
                                                strokeWidth={3}
                                                dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }}
                                                activeDot={{ r: 6, strokeWidth: 0 }}
                                                name="Submitted"
                                            />
                                            <Line
                                                type="monotone"
                                                dataKey="approved"
                                                stroke="#10b981"
                                                strokeWidth={3}
                                                dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }}
                                                activeDot={{ r: 6, strokeWidth: 0 }}
                                                name="Approved"
                                            />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="text-base font-semibold text-gray-900 mb-6">Quick Actions</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                <QuickActionCard title="New Application" icon={PlusCircle} color="dark" onClick={() => navigate('/new-application')} />
                                <QuickActionCard title="Track Status" icon={Search} color="white" onClick={() => navigate('/my-applications')} />
                                <QuickActionCard title="Report Completion" icon={CheckSquare} color="white" onClick={() => navigate('/work-completion')} />
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}