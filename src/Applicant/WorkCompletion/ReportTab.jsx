import React, { useState } from 'react';
import {
    Upload,
    Camera,
    Calendar,
    Info,
    XCircle,
    CheckCircle2,
    Loader2
} from 'lucide-react';

const InfoItem = ({ label, value }) => (
    <div className="space-y-1">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{label}</p>
        <p className="font-semibold text-gray-900 text-sm">{value}</p>
    </div>
);

const PhotoUploadSlot = ({ label }) => (
    <div className="flex flex-col items-center justify-center p-8 rounded-xl border-2 border-dashed border-gray-300 bg-white hover:border-orange-400 hover:bg-orange-50/30 transition-all cursor-pointer group w-full">
        <div className="bg-gray-100 p-3 rounded-xl mb-4 group-hover:scale-105 transition-transform">
            <Camera className="w-6 h-6 text-gray-500 group-hover:text-orange-500" />
        </div>
        <p className="text-sm font-semibold text-gray-700 mb-3">{label}</p>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors">
            <Upload className="w-4 h-4" />
            Upload Photo
        </button>
    </div>
);

export default function ReportTab() {
    const [submitting, setSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        completionDate: '12-01-2025',
        workSummary: '',
        restorationMethod: '',
    });

    const handleApprove = async () => {
        setSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setSubmitting(false);
            alert('Completion report approved and submitted!');
        }, 1500);
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-20">
            {/* Declaration Section */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <h3 className="text-base font-semibold text-gray-900 mb-6">Work Completion Declaration</h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    <InfoItem label="Application Date" value="15 Dec 2024" />
                    <InfoItem label="Approval Date" value="18 Dec 2024" />
                    <InfoItem label="Work Start Date" value="20 Dec 2024" />
                    <InfoItem label="Expected Completion" value="05 Jan 2025" />
                </div>
            </div>

            {/* Details Section */}
            <div className="bg-white p-8 md:p-10 rounded-2xl border border-gray-200 shadow-sm space-y-8">
                <div>
                    <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">Completion Details</h3>
                    <p className="text-sm text-gray-600">Provide necessary details about the completed work</p>
                </div>

                <div className="space-y-6">
                    <div className="max-w-md">
                        <label className="block text-sm font-semibold text-gray-700 mb-3">Actual Completion Date *</label>
                        <div className="relative">
                            <input
                                type="text"
                                className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 focus:outline-none transition-all font-medium text-gray-900"
                                value={formData.completionDate}
                                onChange={(e) => setFormData({ ...formData, completionDate: e.target.value })}
                            />
                            <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">Work Summary *</label>
                        <textarea
                            placeholder="Provide brief summary of work completed..."
                            rows={5}
                            className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 focus:outline-none transition-all font-medium text-gray-900 resize-none"
                            value={formData.workSummary}
                            onChange={(e) => setFormData({ ...formData, workSummary: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">Restoration Method Used *</label>
                        <textarea
                            placeholder="Describe restoration methodology and materials used..."
                            rows={5}
                            className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 focus:outline-none transition-all font-medium text-gray-900 resize-none"
                            value={formData.restorationMethod}
                            onChange={(e) => setFormData({ ...formData, restorationMethod: e.target.value })}
                        />
                    </div>
                </div>
            </div>

            {/* Photos Section */}
            <div className="bg-white p-8 md:p-10 rounded-2xl border border-gray-200 shadow-sm space-y-6">
                <div>
                    <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">Geo-Tagged Completion Photos *</h3>
                    <p className="text-sm text-gray-600">Please upload clear photos of the completed work</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <PhotoUploadSlot label="Photo 1" />
                    <PhotoUploadSlot label="Photo 2" />
                    <PhotoUploadSlot label="Photo 3" />
                </div>

                <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg mt-6">
                    <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <p className="text-sm text-blue-800 font-medium">All photos must be geo-tagged with GPS coordinates</p>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 pb-10">
                <button
                    disabled={submitting}
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-gray-300 rounded-xl font-semibold text-sm text-gray-700 hover:bg-red-50 hover:border-red-300 hover:text-red-600 transition-all group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <XCircle className="w-5 h-5 text-gray-400 group-hover:text-red-500 transition-colors" />
                    Reject - Require Re-work
                </button>
                <button
                    onClick={handleApprove}
                    disabled={submitting}
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-green-500 text-white rounded-xl font-semibold text-sm shadow-md hover:bg-green-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {submitting ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Processing...
                        </>
                    ) : (
                        <>
                            <CheckCircle2 className="w-5 h-5" />
                            Approve Completion
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}