import React, { useState, useEffect } from 'react';
import { Search, Eye, ChevronDown } from 'lucide-react';
import ApplicationDetail from './ApplicationDetail';
import Loader from '../components/Loader';
import Sidebar from './Sidebar';
import Header from '../components/Header';

export default function Applications({ user, onLogout }) {
    // Filter states
    const [searchQuery, setSearchQuery] = useState('');
    const [typeFilter, setTypeFilter] = useState('All Types');
    const [statusFilter, setStatusFilter] = useState('All Status');
    const [sidebarOpen, setSidebarOpen] = useState(false);

    // API-ready state management
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(false);

    // Detail view state
    const [selectedApplication, setSelectedApplication] = useState(null);

    // Simulated API data fetch
    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        setLoading(true);

        // TODO: Replace with actual API call
        // const response = await fetch('/api/applications');
        // const data = await response.json();

        // Simulated data structure (API-ready format)
        const mockData = [
            {
                id: 'NOC2026001',
                applicant: 'Vikram Singh',
                organization: 'Government PSU',
                nocType: 'Utility',
                location: 'Sadar Bazaar Main Road',
                ward: 'w2 • z1',
                status: 'Under Review',
                nature: 'Planned',
                submitted: '10 Jan 2026'
            },
            {
                id: 'NOC2026002',
                applicant: 'Jal Nigam',
                organization: 'Government Department',
                nocType: 'Water Pipe',
                location: 'Shastri Nagar Road',
                ward: 'w3 • z1',
                status: 'Approved',
                nature: 'Emergency',
                submitted: '15 Jan 2026'
            },
            {
                id: 'NOC2026003',
                applicant: 'Meerut Metro Project',
                organization: 'Government Project',
                nocType: 'Road Cutting',
                location: 'Delhi Road',
                ward: 'w7 • z3',
                status: 'In Progress',
                nature: 'Planned',
                submitted: '20 Dec 2025'
            },
            {
                id: 'NOC2026004',
                applicant: 'Private Contractor - ABC Ltd',
                organization: 'Private Company',
                nocType: 'Sewer/Drainage',
                location: 'Mawana Road',
                ward: 'w11 • z3',
                status: 'Rejected',
                nature: 'Planned',
                submitted: '12 Jan 2026'
            }
        ];

        // Simulate API latency
        setTimeout(() => {
            setApplications(mockData);
            setLoading(false);
        }, 500);
    };

     const getStatusColor = (status) => {
        const colors = {
            'Under Review': 'bg-orange-50 text-orange-700 border-orange-200',
            'Approved': 'bg-green-50 text-green-700 border-green-200',
            'In Progress': 'bg-blue-50 text-blue-700 border-blue-200',
            'Rejected': 'bg-red-50 text-red-700 border-red-200'
        };
        return colors[status] || 'bg-gray-50 text-gray-700 border-gray-200';
    };

    const getNatureColor = (nature) => {
        const colors = {
            'Planned': 'bg-blue-50 text-blue-700 border-blue-200',
            'Emergency': 'bg-red-50 text-red-700 border-red-200'
        };
        return colors[nature] || 'bg-gray-50 text-gray-700 border-gray-200';
    };

    const handleViewApplication = (appId) => {
        setSelectedApplication(appId);
    };

    const handleBackToList = () => {
        setSelectedApplication(null);
    };

    const filteredApplications = applications.filter(app => {
        const matchesSearch = app.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            app.applicant.toLowerCase().includes(searchQuery.toLowerCase()) ||
            app.location.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesType = typeFilter === 'All Types' || app.nocType === typeFilter;
        const matchesStatus = statusFilter === 'All Status' || app.status === statusFilter;

        return matchesSearch && matchesType && matchesStatus;
    });

    // Show detail view if application is selected
    if (selectedApplication) {
        return (
            <ApplicationDetail
                applicationId={selectedApplication}
                user={user}
                onLogout={onLogout}
                onBack={handleBackToList}
            />
        );
    }

    return (
        <div className="flex bg-gray-50 min-h-screen font-sans">
            <Sidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
                activePage="Applications"
                user={user}
                onLogout={onLogout}
            />

            <div className="flex-1 flex flex-col min-w-0">
                <Header
                    onMenuClick={() => setSidebarOpen(true)}
                    userName={user?.name || "Rajesh Kumar"}
                    userRole={user?.role || "Municipal Commissioner"}
                    onLogout={onLogout}
                    title="Applications"
                />

                <main className="flex-1 lg:pl-64 pt-16">
                    {loading ? (
                        <Loader text="Loading applications..." />
                    ) : (
                        <div className="p-6 md:p-8 lg:p-10">
                            <div className="mb-8">
                                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">All Applications</h1>
                                <p className="text-sm text-gray-600 font-medium mt-1">Manage and review all NOC applications</p>
                            </div>

                            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                                {/* Header Section */}
                                <div className="p-6 md:p-8 border-b border-gray-100">
                                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                                        <h2 className="text-xl font-semibold text-gray-900">Application Records</h2>

                                        <div className="flex flex-col sm:flex-row gap-3">
                                            {/* Search Bar */}
                                            <div className="relative flex-1 sm:w-64">
                                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                                <input
                                                    type="text"
                                                    placeholder="Search applications..."
                                                    value={searchQuery}
                                                    onChange={(e) => setSearchQuery(e.target.value)}
                                                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm transition-all"
                                                />
                                            </div>

                                            {/* Type Filter */}
                                            <div className="relative">
                                                <select
                                                    value={typeFilter}
                                                    onChange={(e) => setTypeFilter(e.target.value)}
                                                    className="appearance-none px-4 py-2.5 pr-10 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm font-medium bg-white cursor-pointer transition-all"
                                                >
                                                    <option>All Types</option>
                                                    <option>Utility</option>
                                                    <option>Water Pipe</option>
                                                    <option>Road Cutting</option>
                                                    <option>Sewer/Drainage</option>
                                                </select>
                                                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                            </div>

                                            {/* Status Filter */}
                                            <div className="relative">
                                                <select
                                                    value={statusFilter}
                                                    onChange={(e) => setStatusFilter(e.target.value)}
                                                    className="appearance-none px-4 py-2.5 pr-10 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm font-medium bg-white cursor-pointer transition-all"
                                                >
                                                    <option>All Status</option>
                                                    <option>Under Review</option>
                                                    <option>Approved</option>
                                                    <option>In Progress</option>
                                                    <option>Rejected</option>
                                                </select>
                                                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Table */}
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="bg-gray-50 border-b border-gray-200">
                                            <tr>
                                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">NOC ID</th>
                                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Applicant</th>
                                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">NOC Type</th>
                                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Location</th>
                                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Nature</th>
                                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Submitted</th>
                                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {filteredApplications.map((app) => (
                                                <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <span className="text-sm font-semibold text-gray-900">{app.id}</span>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div>
                                                            <div className="text-sm font-medium text-gray-900">{app.applicant}</div>
                                                            <div className="text-xs text-gray-500 mt-0.5">{app.organization}</div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <span className="text-sm font-medium text-gray-900">{app.nocType}</span>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div>
                                                            <div className="text-sm font-medium text-gray-900">{app.location}</div>
                                                            <div className="text-xs text-gray-500 mt-0.5">{app.ward}</div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <span className={`inline-flex px-3 py-1.5 text-xs font-semibold rounded-lg border ${getStatusColor(app.status)} uppercase tracking-wide`}>
                                                            {app.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <span className={`inline-flex px-3 py-1.5 text-xs font-semibold rounded-lg border ${getNatureColor(app.nature)} uppercase tracking-wide`}>
                                                            {app.nature}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <span className="text-sm font-medium text-gray-900">{app.submitted}</span>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <button
                                                            onClick={() => handleViewApplication(app.id)}
                                                            className="inline-flex items-center gap-2 px-4 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 text-sm font-semibold rounded-lg transition-all border border-gray-200 hover:border-gray-300 hover:shadow-sm"
                                                        >
                                                            <Eye className="w-4 h-4" />
                                                            View
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Footer */}
                                <div className="px-6 md:px-8 py-4 border-t border-gray-200 bg-gray-50">
                                    <p className="text-sm text-gray-600 font-medium">
                                        Showing {filteredApplications.length} of {applications.length} applications
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}