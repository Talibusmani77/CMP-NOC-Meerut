import React, { useState, useEffect } from 'react';
import {
    Info,
    Camera,
    XCircle,
    CheckCircle2,
    Check,
    Loader2
} from 'lucide-react';

const CheckBoxItem = ({ label }) => (
    <label className="flex items-center gap-3 p-4 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer group border border-transparent hover:border-gray-100">
        <div className="relative flex items-center justify-center shrink-0">
            <input type="checkbox" className="peer appearance-none w-5 h-5 border-2 border-gray-300 rounded-md checked:bg-[#f05a28] checked:border-[#f05a28] transition-all cursor-pointer" />
            <Check className="absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" strokeWidth={4} />
        </div>
        <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">{label}</span>
    </label>
);

const CaptureSlot = () => (
    <div className="flex flex-col items-center justify-center p-6 bg-white border-2 border-dashed border-gray-300 rounded-xl hover:border-orange-400 hover:bg-orange-50/30 group cursor-pointer transition-all">
        <div className="w-12 h-12 bg-gray-100 rounded-xl mb-3 flex items-center justify-center group-hover:scale-105 transition-transform">
            <Camera className="w-6 h-6 text-gray-500 group-hover:text-orange-500" />
        </div>
        <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors">
            Capture Photo
        </button>
    </div>
);

export default function InspectionTab() {
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [inspectionData, setInspectionData] = useState(null);

    useEffect(() => {
        const fetchInspectionData = async () => {
            setLoading(true);
            // Simulate API call
            setTimeout(() => {
                setInspectionData({
                    scheduledDate: '13 Jan 2025',
                    scheduledTime: '10:00 AM',
                    inspector: 'Assistant Engineer'
                });
                setLoading(false);
            }, 600);
        };
        fetchInspectionData();
    }, []);

    const handleAction = async (action) => {
        setSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setSubmitting(false);
            alert(`Inspection ${action}ed successfully!`);
        }, 1500);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-orange-600" />
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-20">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900">Municipal Site Inspection</h2>

            {/* Scheduled Banner */}
            <div className="bg-blue-50 border border-blue-200 p-5 rounded-xl flex items-start gap-4">
                <div className="bg-white p-2 rounded-lg shadow-sm shrink-0">
                    <Info className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                    <h4 className="text-blue-900 font-semibold text-sm mb-1">Inspection Scheduled</h4>
                    <p className="text-blue-700 text-sm leading-relaxed">
                        {inspectionData?.inspector} will conduct physical inspection on {inspectionData?.scheduledDate} at {inspectionData?.scheduledTime}
                    </p>
                </div>
            </div>

            {/* Inspection Checklist */}
            <div className="bg-white p-8 md:p-10 rounded-2xl border border-gray-200 shadow-sm space-y-6">
                <div>
                    <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">Inspection Checklist</h3>
                    <p className="text-sm text-gray-600">Physical verification of work site indicators</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <CheckBoxItem label="Road surface properly restored" />
                    <CheckBoxItem label="No uneven patches or depression" />
                    <CheckBoxItem label="Proper compaction of backfill" />
                    <CheckBoxItem label="Drainage not obstructed" />
                    <CheckBoxItem label="Site cleaned and debris removed" />
                    <CheckBoxItem label="Safety barricades removed" />
                </div>
            </div>

            {/* Remarks */}
            <div className="bg-white p-8 md:p-10 rounded-2xl border border-gray-200 shadow-sm space-y-6">
                <h3 className="text-lg md:text-xl font-semibold text-gray-900">Inspection Remarks</h3>
                <textarea
                    placeholder="Enter detailed inspection observations..."
                    className="w-full p-4 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 focus:outline-none transition-all font-medium text-gray-900 resize-none h-32"
                />
            </div>

            {/* Photos Capture */}
            <div className="bg-white p-8 md:p-10 rounded-2xl border border-gray-200 shadow-sm space-y-6">
                <h3 className="text-lg md:text-xl font-semibold text-gray-900">Inspection Photos</h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <CaptureSlot />
                    <CaptureSlot />
                    <CaptureSlot />
                    <CaptureSlot />
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 pb-10">
                <button
                    onClick={() => handleAction('reject')}
                    disabled={submitting}
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-gray-300 rounded-xl font-semibold text-sm text-gray-700 hover:bg-red-50 hover:border-red-300 hover:text-red-600 transition-all group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <XCircle className="w-5 h-5 text-gray-400 group-hover:text-red-500 transition-colors" />
                    Reject
                </button>
                <button
                    onClick={() => handleAction('approve')}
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
                            Approve
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}