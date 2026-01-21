import React, { useState, useEffect } from 'react';
import {
    ArrowLeft,
    MapPin,
    FileText,
    Download,
    CheckCircle,
    XCircle,
    RefreshCw,
    UserCircle,
    Camera,
    Clock
} from 'lucide-react';
import Loader from '../components/Loader';
import Sidebar from './Sidebar';
import Header from '../components/Header';

export default function ApplicationDetail({ applicationId, user, onLogout, onBack }) {
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('Details');
    const [remarks, setRemarks] = useState('');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Mock data
    const applicationData = {
        id: applicationId || 'NOC2026001',
        submittedOn: '10 January 2026',
        status: 'UNDER REVIEW',
        applicantName: 'Vikram Singh',
        organizationType: 'Government PSU',
        nocType: 'Utility',
        nocNature: 'Planned',
        zone: 'z1',
        ward: 'w2',
        roadName: 'Sadar Bazaar Main Road',
        workDescription: 'Installation of new fiber optic cables for broadband expansion',
        impactDescription: 'Road width will be reduced by 30% for 2 weeks',
        coordinates: '29.016700, 77.708300',
        documents: [
            { name: 'Execution Plan.pdf', uploadedOn: '10 Jan 2026', size: '2.4 MB' },
            { name: 'Site Layout.dwg', uploadedOn: '10 Jan 2026', size: '5.1 MB' }
        ],
        workflow: [
            {
                action: 'Submitted',
                by: 'Vikram Singh (Applicant)',
                date: '10 Jan 2026 16:00',
                remarks: 'Initial submission for fiber optic cable installation'
            }
        ]
    };

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 500);
        return () => clearTimeout(timer);
    }, []);

    const handleApprove = () => alert(`Application ${applicationId} approved!`);
    const handleRequestRevision = () => alert(`Revision requested for ${applicationId}`);
    const handleReject = () => alert(`Application ${applicationId} rejected!`);

    const tabs = ['Details', 'Location', 'Documents', 'Workflow'];

    if (loading) {
        return <Loader text="Loading Application Details..." />;
    }

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
            <Header
                userName={user?.name || "Rajesh Kumar"}
                userRole={user?.role || "Municipal Commissioner"}
                onLogout={onLogout}
                onMenuClick={() => setIsSidebarOpen(true)}
            />

            <main className="lg:pl-64 pt-16 min-h-screen">
                <div className="p-6 md:p-8 lg:p-10 space-y-6">
                    {/* Header Section */}
                    <div className="flex items-start gap-4">
                        <button
                            onClick={onBack}
                            className="mt-1 p-2.5 hover:bg-white rounded-lg transition-all border border-gray-200 hover:border-gray-300 hover:shadow-sm group"
                        >
                            <ArrowLeft className="w-5 h-5 text-gray-600 group-hover:text-gray-900" />
                        </button>

                        <div className="flex-1 flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="space-y-1">
                                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Application #{applicationData.id}</h1>
                                <p className="text-sm text-gray-600 font-medium">Submitted on {applicationData.submittedOn}</p>
                            </div>
                            <span className="px-4 py-2 rounded-lg bg-orange-50 text-orange-600 border border-orange-200 text-xs font-semibold uppercase tracking-wider shadow-sm">
                                {applicationData.status}
                            </span>
                        </div>
                    </div>

                    {/* Tab Navigation */}
                    <div className="bg-white p-1.5 rounded-xl border border-gray-200 flex gap-1 shadow-sm font-inter">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all ${activeTab === tab
                                    ? 'bg-gray-900 text-white shadow-sm'
                                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Content Section */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden font-inter">
                        <div className="p-6 md:p-8">
                            {activeTab === 'Details' && (
                                <div className="space-y-8">
                                    <h3 className="text-xl font-semibold text-gray-900">
                                        Application Information
                                    </h3>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                                        <InfoItem label="Applicant Name" value={applicationData.applicantName} />
                                        <InfoItem label="Organization Type" value={applicationData.organizationType} />
                                        <InfoItem label="NOC Type" value={applicationData.nocType} />
                                        <div className="space-y-2">
                                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">NOC Nature</p>
                                            <span className="inline-block px-3 py-1.5 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg text-xs font-semibold uppercase tracking-wide">
                                                {applicationData.nocNature}
                                            </span>
                                        </div>
                                        <InfoItem label="Zone" value={applicationData.zone} />
                                        <InfoItem label="Ward" value={applicationData.ward} />
                                        <div className="md:col-span-2 pt-6 border-t border-gray-100">
                                            <InfoItem label="Road Name" value={applicationData.roadName} />
                                        </div>
                                        <div className="md:col-span-2">
                                            <InfoItem label="Work Description" value={applicationData.workDescription} />
                                        </div>
                                        <div className="md:col-span-2">
                                            <InfoItem label="Impact Description" value={applicationData.impactDescription} />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'Location' && (
                                <div className="space-y-6">
                                    <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                                        <MapPin className="w-5 h-5 text-orange-500" />
                                        Work Location
                                    </h3>

                                    <div className="relative rounded-xl overflow-hidden border border-gray-200 shadow-sm group">
                                        <div className="h-[450px] bg-gray-100 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/77.708300,29.016700,14,0/800x400?access_token=pk.eyJ1IjoiZGV2LW1hcGJveCIsImEiOiJjbHNqN252emwwMHBmMmtueXh3eHJ4eXo0In0.zxeX8xXxF-kXv_X_X_X_Xg')] bg-cover bg-center">
                                            <div className="absolute inset-0 bg-orange-500/5 group-hover:bg-transparent transition-colors" />
                                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                                <div className="relative">
                                                    <div className="absolute -inset-4 bg-orange-500/20 rounded-full animate-ping" />
                                                    <div className="bg-orange-500 p-3 rounded-full shadow-lg border-4 border-white relative z-10">
                                                        <MapPin className="w-5 h-5 text-white" />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="absolute top-4 right-4 flex flex-col gap-2">
                                                <button className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center text-lg font-semibold text-gray-700 hover:bg-gray-50 border border-gray-200 transition-colors">+</button>
                                                <button className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center text-lg font-semibold text-gray-700 hover:bg-gray-50 border border-gray-200 transition-colors">−</button>
                                            </div>
                                        </div>
                                        <div className="absolute bottom-0 inset-x-0 p-5 bg-white/95 backdrop-blur-md border-t border-gray-200 flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="w-2.5 h-2.5 bg-orange-500 rounded-full animate-pulse" />
                                                <p className="text-sm font-semibold text-gray-700">Coordinates</p>
                                            </div>
                                            <p className="font-mono text-sm font-medium text-gray-600">{applicationData.coordinates}</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'Documents' && (
                                <div className="space-y-10">
                                    <div className="space-y-6">
                                        <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                                            <FileText className="w-5 h-5 text-orange-500" />
                                            Uploaded Documents
                                        </h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {applicationData.documents.map((doc, idx) => (
                                                <div key={idx} className="flex items-center justify-between p-5 bg-gray-50 border border-gray-200 rounded-xl hover:bg-white hover:border-orange-200 hover:shadow-sm transition-all group">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm border border-gray-100 group-hover:scale-105 transition-transform">
                                                            <FileText className="w-5 h-5 text-gray-400 group-hover:text-orange-500 transition-colors" />
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-semibold text-gray-900">{doc.name}</p>
                                                            <p className="text-xs text-gray-500 mt-1">Uploaded {doc.uploadedOn} • {doc.size}</p>
                                                        </div>
                                                    </div>
                                                    <button className="p-2.5 bg-white border border-gray-200 rounded-lg text-gray-500 hover:text-orange-600 hover:border-orange-300 hover:bg-orange-50 transition-all">
                                                        <Download className="w-5 h-5" />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-6 pt-8 border-t border-gray-100">
                                        <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                                            <Camera className="w-5 h-5 text-orange-500" />
                                            Geo-tagged Photos
                                        </h3>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-all group">
                                                <div className="aspect-video bg-gray-100 relative">
                                                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1590487988256-9ed24133863e?auto=format&fit=crop&q=80&w=400')" }} />
                                                    <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
                                                        <span className="px-2.5 py-1.5 bg-black/70 backdrop-blur-sm rounded-lg text-xs font-semibold text-white uppercase tracking-wide border border-white/20">
                                                            Before
                                                        </span>
                                                        <div className="p-2 bg-white/90 backdrop-blur-sm rounded-lg shadow-lg">
                                                            <Camera className="w-4 h-4 text-gray-900" />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="p-4 bg-gray-50">
                                                    <div className="flex items-center gap-2 text-gray-500">
                                                        <Clock className="w-4 h-4" />
                                                        <span className="text-xs font-medium">10 Jan 2026 14:30</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'Workflow' && (
                                <div className="space-y-8">
                                    <h3 className="text-xl font-semibold text-gray-900">
                                        Application Workflow History
                                    </h3>
                                    <div className="space-y-4">
                                        {applicationData.workflow.map((item, idx) => (
                                            <div key={idx} className="relative bg-gray-50 rounded-xl border border-gray-200 p-6 flex items-start gap-4 hover:bg-white hover:shadow-sm transition-all">
                                                <div className="w-11 h-11 bg-blue-50 rounded-full flex items-center justify-center shrink-0 border border-blue-100">
                                                    <UserCircle className="w-6 h-6 text-blue-600" />
                                                </div>
                                                <div className="flex-1 space-y-3">
                                                    <div className="flex items-start justify-between gap-4">
                                                        <div>
                                                            <h4 className="text-base font-semibold text-gray-900">{item.action}</h4>
                                                            <p className="text-sm text-gray-600 mt-0.5">by {item.by}</p>
                                                        </div>
                                                        <span className="text-xs font-medium text-gray-500 whitespace-nowrap">{item.date}</span>
                                                    </div>
                                                    <div className="bg-white p-4 rounded-lg text-sm text-gray-700 leading-relaxed border border-gray-100">
                                                        {item.remarks}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Persistent Municipal Actions Footer */}
                        <div className="border-t border-gray-100 p-6 md:p-8 bg-gray-50/50">
                            <div className="bg-white rounded-xl border border-orange-100 p-6 shadow-sm space-y-6">
                                <div className="flex items-center gap-2 border-b border-gray-100 pb-4">
                                    <h3 className="text-lg font-bold text-gray-900">
                                        Review & Action
                                    </h3>
                                </div>

                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Remarks / Observations</label>
                                        <textarea
                                            value={remarks}
                                            onChange={(e) => setRemarks(e.target.value)}
                                            placeholder="Enter your remarks or observations here..."
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all resize-none font-medium"
                                            rows={3}
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                                        <button
                                            onClick={handleApprove}
                                            className="flex items-center justify-center gap-2 bg-[#10b981] hover:bg-[#059669] text-white px-6 py-2.5 rounded-md transition-all font-bold text-sm uppercase tracking-wide shadow-sm"
                                        >
                                            <CheckCircle className="w-4 h-4" /> Approve
                                        </button>
                                        <button
                                            onClick={handleRequestRevision}
                                            className="flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-700 hover:text-gray-900 hover:bg-gray-50 px-6 py-2.5 rounded-md transition-all font-bold text-sm uppercase tracking-wide shadow-sm"
                                        >
                                            <RefreshCw className="w-4 h-4" /> Request Revision
                                        </button>
                                        <button
                                            onClick={handleReject}
                                            className="flex items-center justify-center gap-2 bg-[#dc2626] hover:bg-[#b91c1c] text-white px-6 py-2.5 rounded-md transition-all font-bold text-sm uppercase tracking-wide shadow-sm"
                                        >
                                            <XCircle className="w-4 h-4" /> Reject
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

function InfoItem({ label, value }) {
    return (
        <div className="space-y-2">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{label}</p>
            <p className="text-sm font-medium text-gray-900">{value}</p>
        </div>
    );
}