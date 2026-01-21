import React, { useState, useEffect } from 'react';
import {
    Search,
    Filter,
    Eye,
    Loader2
} from 'lucide-react';
import Sidebar from './Sidebar';
import Header from '../components/Header';
import Loader from '../components/Loader';
import ApplicationDetail from './ApplicationDetail';

const StatusBadge = ({ status }) => {
    const statusStyles = {
        'Under Review': 'bg-yellow-50 text-yellow-700 border-yellow-200',
        'Approved': 'bg-green-50 text-green-700 border-green-200',
        'In Progress': 'bg-purple-50 text-purple-700 border-purple-200',
        'Rejected': 'bg-red-50 text-red-700 border-red-200',
    };

    return (
        <span className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${statusStyles[status] || 'bg-gray-50 text-gray-700 border-gray-200'}`}>
            {status}
        </span>
    );
};

const NatureBadge = ({ nature }) => {
    const natureStyles = {
        'Planned': 'bg-blue-50 text-blue-700 border-blue-200',
        'Emergency': 'bg-red-50 text-red-700 border-red-200',
    };

    return (
        <span className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${natureStyles[nature] || 'bg-gray-50 text-gray-700 border-gray-200'}`}>
            {nature}
        </span>
    );
};

export default function MyApplications({ user, onLogout }) {
    const [loading, setLoading] = useState(true);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All Status');
    const [typeFilter, setTypeFilter] = useState('All Types');
    const [selectedApplicationId, setSelectedApplicationId] = useState(null);
    const [applications, setApplications] = useState([]);

    useEffect(() => {
        const fetchApplications = async () => {
            setLoading(true);
            // Simulate API call
            setTimeout(() => {
                setApplications([
                    {
                        id: 'NOC2026001',
                        applicant: 'Vikram Singh',
                        orgType: 'Government PSU',
                        type: 'Utility',
                        location: 'Sadar Bazaar Main Road',
                        subLocation: 'w2 • z1',
                        status: 'Under Review',
                        nature: 'Planned',
                        submittedDate: '10 Jan 2026',
                    },
                    {
                        id: 'NOC2026002',
                        applicant: 'Jal Nigam',
                        orgType: 'Government Department',
                        type: 'Water Pipe',
                        location: 'Shastri Nagar Road',
                        subLocation: 'w3 • z1',
                        status: 'Approved',
                        nature: 'Emergency',
                        submittedDate: '15 Jan 2026',
                    },
                    {
                        id: 'NOC2026003',
                        applicant: 'Meerut Metro Project',
                        orgType: 'Government Project',
                        type: 'Road Cutting',
                        location: 'Delhi Road',
                        subLocation: 'w7 • z2',
                        status: 'In Progress',
                        nature: 'Planned',
                        submittedDate: '20 Dec 2025',
                    },
                    {
                        id: 'NOC2026004',
                        applicant: 'Private Contractor - ABC Ltd',
                        orgType: 'Private Company',
                        type: 'Sewer/Drainage',
                        location: 'Mawana Road',
                        subLocation: 'w11 • z3',
                        status: 'Rejected',
                        nature: 'Planned',
                        submittedDate: '12 Jan 2026',
                    },
                ]);
                setLoading(false);
            }, 600);
        };
        fetchApplications();
    }, []);

    const filteredApplications = applications.filter(app => {
        const matchesSearch = app.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            app.location.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'All Status' || app.status === statusFilter;
        const matchesType = typeFilter === 'All Types' || app.type === typeFilter;
        return matchesSearch && matchesStatus && matchesType;
    });

    if (selectedApplicationId) {
        return (
            <ApplicationDetail
                applicationId={selectedApplicationId}
                user={user}
                onLogout={onLogout}
                onBack={() => setSelectedApplicationId(null)}
            />
        );
    }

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
                    <Loader text="Loading your applications..." />
                ) : (
                    <div className="p-6 md:p-8 lg:p-10 space-y-6">
                        {/* Header with Search and Filters */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div>
                                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">My Applications</h1>
                                <p className="text-sm text-gray-600 font-medium mt-1">View and manage your submitted NOC applications</p>
                            </div>

                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                                <div className="relative w-full sm:w-72">
                                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Search applications..."
                                        className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-300 transition-all"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </div>

                                <div className="flex items-center gap-2">
                                    <div className="p-2 bg-gray-100 rounded-lg">
                                        <Filter className="w-4 h-4 text-gray-600" />
                                    </div>
                                    <select
                                        className="px-3.5 py-2.5 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-300 cursor-pointer transition-all"
                                        value={typeFilter}
                                        onChange={(e) => setTypeFilter(e.target.value)}
                                    >
                                        <option>All Types</option>
                                        <option>Utility</option>
                                        <option>Water Pipe</option>
                                        <option>Road Cutting</option>
                                        <option>Sewer/Drainage</option>
                                    </select>
                                    <select
                                        className="px-3.5 py-2.5 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-300 cursor-pointer transition-all"
                                        value={statusFilter}
                                        onChange={(e) => setStatusFilter(e.target.value)}
                                    >
                                        <option>All Status</option>
                                        <option>Under Review</option>
                                        <option>Approved</option>
                                        <option>In Progress</option>
                                        <option>Rejected</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Table Section */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-gray-50 border-b border-gray-200">
                                        <tr>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">NOC ID</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Type</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Location</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Submitted Date</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                                            <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {filteredApplications.map((app) => (
                                            <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className="text-sm font-semibold text-gray-900">{app.id}</span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className="text-sm font-medium text-gray-700">{app.type}</span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex flex-col gap-0.5">
                                                        <span className="text-sm font-medium text-gray-900">{app.location}</span>
                                                        <span className="text-xs font-medium text-gray-500">{app.subLocation}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className="text-sm font-medium text-gray-600">{app.submittedDate}</span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <StatusBadge status={app.status} />
                                                </td>
                                                <td className="px-6 py-4 text-right whitespace-nowrap">
                                                    <button
                                                        onClick={() => setSelectedApplicationId(app.id)}
                                                        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all group"
                                                    >
                                                        <Eye className="w-4 h-4 group-hover:text-orange-600" />
                                                        View
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Summary Section */}
                            <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between bg-gray-50">
                                <p className="text-sm font-medium text-gray-600">
                                    Showing {filteredApplications.length} of {applications.length} applications
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}