import React, { useState, useEffect } from 'react';
import {
    AlertTriangle, DollarSign, FileText, Eye, CheckCircle, Plus, X, ChevronDown
} from 'lucide-react';
import StatCard from '../StatCard';
import Loader from '../Loader';

export default function SharedPenalties({ user }) {
    // API-ready state management
    const [penaltiesData, setPenaltiesData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        applicationId: '',
        violationType: '',
        amount: '',
        reason: ''
    });

    // Simulated API data fetch
    useEffect(() => {
        fetchPenaltiesData();
    }, []);

    const fetchPenaltiesData = async () => {
        setLoading(true);

        // TODO: Replace with actual API call
        // const response = await fetch('/api/penalties');
        // const data = await response.json();

        // Simulated data structure (API-ready format)
        const mockData = {
            stats: {
                pendingPenalties: 50000,
                collected: 25000,
                totalPenalties: 2
            },
            penalties: [
                {
                    id: 'pen001',
                    nocApplication: 'NOCX205998',
                    reason: 'Work commenced without NOC approval',
                    amount: 50000,
                    dueDate: '01 Feb 2026',
                    status: 'Pending'
                },
                {
                    id: 'pen002',
                    nocApplication: 'NOCX205998',
                    reason: 'SLA breach - work not completed within approved timeline',
                    amount: 25000,
                    dueDate: '25 Jan 2026',
                    status: 'Paid'
                }
            ]
        };

        // Simulate API latency
        setTimeout(() => {
            setPenaltiesData(mockData);
            setLoading(false);
        }, 500);
    };

    const handleIssuePenalty = () => {
        setIsModalOpen(true);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleIssueNotice = (e) => {
        e.preventDefault();
        // TODO: Implement actual API call to save penalty
        console.log('Issuing penalty notice:', formData);

        // Simulated success
        alert(`Penalty notice issued for application ${formData.applicationId}`);
        setIsModalOpen(false);
        setFormData({
            applicationId: '',
            violationType: '',
            amount: '',
            reason: ''
        });

        // Refresh data (in a real app, the API would return updated data or you'd fetch again)
        fetchPenaltiesData();
    };

    const handleViewPenalty = (penaltyId) => {
        // TODO: Implement view penalty details
        console.log('View penalty:', penaltyId);
        alert(`View details for penalty: ${penaltyId}`);
    };

    const handleMarkPaid = (penaltyId) => {
        // TODO: Implement mark as paid functionality
        console.log('Mark as paid:', penaltyId);
        alert(`Mark penalty ${penaltyId} as paid`);
    };

    const stats = [
        {
            title: 'Pending Penalties',
            value: `₹${(penaltiesData?.stats.pendingPenalties || 0).toLocaleString('en-IN')}`,
            icon: AlertTriangle,
            iconColor: 'text-yellow-600',
            bgColor: 'bg-yellow-50',
            borderColor: 'border-yellow-200'
        },
        {
            title: 'Collected',
            value: `₹${(penaltiesData?.stats.collected || 0).toLocaleString('en-IN')}`,
            icon: DollarSign,
            iconColor: 'text-green-600',
            bgColor: 'bg-green-50',
            borderColor: 'border-green-200'
        },
        {
            title: 'Total Penalties',
            value: penaltiesData?.stats.totalPenalties || 0,
            icon: FileText,
            iconColor: 'text-blue-600',
            bgColor: 'bg-blue-50',
            borderColor: 'border-blue-200'
        }
    ];

    if (loading) {
        return (
            <Loader text="Collecting Penalty Data..." />
        );
    }

    return (
        <div className="p-6 md:p-8 lg:p-10">
            {/* Page Title Section */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Penalty Management</h1>
                    <p className="text-sm text-gray-600 font-medium mt-1">Enforcement and compliance tracking</p>
                </div>
                <button
                    onClick={handleIssuePenalty}
                    className="flex items-center gap-2 bg-orange-600 text-white px-5 py-2.5 rounded-lg hover:bg-orange-700 transition-all font-semibold text-sm shadow-sm hover:shadow-md"
                >
                    <Plus className="w-4 h-4" />
                    Issue New Penalty
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
                {stats.map((stat, index) => (
                    <StatCard
                        key={index}
                        title={stat.title}
                        value={stat.value}
                        icon={stat.icon}
                        trend="up"
                        trendValue={0}
                    />
                ))}
            </div>

            {/* Penalty Records Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6 font-inter">
                <div className="p-6 md:p-8 border-b border-gray-100">
                    <h2 className="text-xl font-semibold text-gray-900">Penalty Records</h2>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Penalty ID</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">NOC Application</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Reason</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Due Date</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {penaltiesData?.penalties.map((penalty) => (
                                <tr key={penalty.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <span className="text-sm font-semibold text-gray-900">{penalty.id}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm font-medium text-gray-900">{penalty.nocApplication}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm font-medium text-gray-900 max-w-md block truncate" title={penalty.reason}>
                                            {penalty.reason}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm font-semibold text-gray-900">
                                            ₹{penalty.amount.toLocaleString('en-IN')}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm font-medium text-gray-900">{penalty.dueDate}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span
                                            className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold border uppercase tracking-wide ${penalty.status === 'Pending'
                                                ? 'bg-yellow-50 text-yellow-700 border-yellow-200'
                                                : penalty.status === 'Paid'
                                                    ? 'bg-green-50 text-green-700 border-green-200'
                                                    : 'bg-gray-50 text-gray-700 border-gray-200'
                                                }`}
                                        >
                                            {penalty.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => handleViewPenalty(penalty.id)}
                                                className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all border border-transparent hover:border-blue-200"
                                                title="View Details"
                                            >
                                                <Eye className="w-4 h-4" />
                                            </button>
                                            {penalty.status === 'Pending' && (
                                                <button
                                                    onClick={() => handleMarkPaid(penalty.id)}
                                                    className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all border border-transparent hover:border-green-200"
                                                    title="Mark as Paid"
                                                >
                                                    <CheckCircle className="w-4 h-4" />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Empty State */}
                {(!penaltiesData?.penalties || penaltiesData.penalties.length === 0) && (
                    <div className="text-center py-12">
                        <AlertTriangle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                        <p className="text-sm text-gray-600">No penalties found</p>
                    </div>
                )}
            </div>

            {/* Enforcement Policy Info */}
            <div className="bg-red-50 border border-red-200 rounded-xl p-5">
                <div className="flex items-start gap-3">
                    <div className="bg-red-100 rounded-full p-2 flex-shrink-0 border border-red-200">
                        <AlertTriangle className="w-5 h-5 text-red-600" />
                    </div>
                    <div className="font-inter">
                        <h3 className="text-base font-semibold text-red-900 mb-1">Enforcement Policy</h3>
                        <p className="text-sm text-red-800 leading-relaxed">
                            Applicants with pending penalties exceeding ₹50,000 or more than 30 days overdue will be blocked from submitting new NOC applications until clearance.
                        </p>
                    </div>
                </div>
            </div>

            {/* API Info */}
            <div className="mt-6 p-5 bg-blue-50 border border-blue-200 rounded-xl font-inter">
                <p className="text-sm text-blue-800 leading-relaxed">
                    <span className="font-semibold">API Ready:</span> This page is designed to fetch data from backend APIs.
                    Update the <code className="bg-blue-100 px-2 py-1 rounded text-xs font-mono">fetchPenaltiesData()</code> function
                    to connect to your actual API endpoint for penalty management.
                </p>
            </div>

            {/* Issue Penalty Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                        onClick={() => setIsModalOpen(false)}
                    ></div>

                    {/* Modal Content */}
                    <div className="relative bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden font-inter">
                        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-semibold text-gray-900">Issue New Penalty</h2>
                                <p className="text-gray-600 text-sm mt-0.5">Issue a penalty notice for violations or SLA breaches</p>
                            </div>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                <X className="w-5 h-5 text-gray-500" />
                            </button>
                        </div>

                        <form onSubmit={handleIssueNotice} className="p-6 space-y-5">
                            {/* Select Application */}
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Select Application</label>
                                <div className="relative">
                                    <select
                                        name="applicationId"
                                        required
                                        value={formData.applicationId}
                                        onChange={handleInputChange}
                                        className="w-full pl-4 pr-10 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all appearance-none text-sm font-medium text-gray-900"
                                    >
                                        <option value="" disabled>Choose NOC application</option>
                                        <option value="NOC2025999">NOC2025999</option>
                                        <option value="NOC2025998">NOC2025998</option>
                                        <option value="NOC2025997">NOC2025997</option>
                                    </select>
                                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                </div>
                            </div>

                            {/* Violation Type */}
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Violation Type</label>
                                <div className="relative">
                                    <select
                                        name="violationType"
                                        required
                                        value={formData.violationType}
                                        onChange={handleInputChange}
                                        className="w-full pl-4 pr-10 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all appearance-none text-sm font-medium text-gray-900"
                                    >
                                        <option value="" disabled>Select violation type</option>
                                        <option value="SLA Breach">SLA Breach</option>
                                        <option value="Unauthorized Work">Unauthorized Work</option>
                                        <option value="Safety Violation">Safety Violation</option>
                                        <option value="Environmental Non-compliance">Environmental Non-compliance</option>
                                    </select>
                                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                </div>
                            </div>

                            {/* Penalty Amount */}
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Penalty Amount (₹)</label>
                                <input
                                    type="number"
                                    name="amount"
                                    required
                                    placeholder="Enter penalty amount"
                                    value={formData.amount}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all text-sm font-medium text-gray-900"
                                />
                            </div>

                            {/* Penalty Reason */}
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Penalty Reason</label>
                                <textarea
                                    name="reason"
                                    required
                                    rows="4"
                                    placeholder="Describe the violation and justification for penalty..."
                                    value={formData.reason}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all resize-none text-sm font-medium text-gray-900"
                                ></textarea>
                            </div>

                            <div className="flex items-center justify-end gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-5 py-2.5 border border-gray-200 text-gray-700 font-semibold text-sm rounded-lg hover:bg-gray-50 transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-5 py-2.5 bg-orange-600 text-white font-semibold text-sm rounded-lg hover:bg-orange-700 transition-all shadow-sm hover:shadow-md"
                                >
                                    Issue Penalty Notice
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
