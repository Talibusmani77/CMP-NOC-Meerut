import React, { useState, useEffect } from 'react';
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
    ChevronLeft
} from 'lucide-react';
import Sidebar from '../Sidebar';
import Header from '../../components/Header';
import Loader from '../../components/Loader';

export default function WorkCompletionLayout({ user, onLogout }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [applicationData, setApplicationData] = useState(null);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            // Simulate API call
            setTimeout(() => {
                setApplicationData({
                    nocId: 'NOC2025001',
                    status: 'Under Inspection'
                });
                setLoading(false);
            }, 500);
        };
        fetchData();
    }, []);

    const tabs = [
        { label: 'Completion Report', path: '/work-completion/report' },
        { label: 'Site Inspection', path: '/work-completion/inspection' },
        { label: 'Restoration Verification', path: '/work-completion/verification' },
        { label: 'Digital Certificate', path: '/work-completion/certificate' },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

            <Header
                userName={user?.name || "Vikram Singh"}
                userRole={user?.role || "Applicant / Utility Agency"}
                onLogout={onLogout}
                onMenuClick={() => setIsSidebarOpen(true)}
            />

            <main className="lg:pl-64 pt-16 min-h-screen flex flex-col">
                {loading ? (
                    <Loader text="Loading Work Details..." />
                ) : (
                    <div className="flex-1 p-6 md:p-8 lg:p-10 space-y-6">
                        {/* Page Header */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div>
                                <button
                                    onClick={() => navigate('/applicant-dashboard')}
                                    className="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-orange-600 transition-colors mb-3"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                    Back to Dashboard
                                </button>
                                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">Work Completion & Inspection</h1>
                                <p className="text-sm text-gray-600 font-medium">NOC ID: {applicationData?.nocId}</p>
                            </div>
                            <div className="self-start md:self-center">
                                <span className="px-4 py-2 bg-[#f05a28] text-white rounded-lg text-xs font-semibold uppercase tracking-wide shadow-md">
                                    {applicationData?.status}
                                </span>
                            </div>
                        </div>

                        {/* Tab Navigation */}
                        <div className="bg-white p-1.5 rounded-xl border border-gray-200 flex gap-1 shadow-sm overflow-x-auto">
                            {tabs.map(tab => (
                                <NavLink
                                    key={tab.path}
                                    to={tab.path}
                                    className={({ isActive }) => `
                                    px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 whitespace-nowrap
                                    ${isActive
                                            ? 'bg-gray-900 text-white shadow-sm'
                                            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'}
                                `}
                                >
                                    {tab.label}
                                </NavLink>
                            ))}
                        </div>

                        {/* Content Area */}
                        <div className="max-w-6xl">
                            <Outlet />
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}