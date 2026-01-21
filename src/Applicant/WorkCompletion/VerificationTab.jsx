import React, { useState, useEffect } from 'react';
import {
    Eye,
    CheckCircle2,
    Calendar,
    MapPin,
    Loader2
} from 'lucide-react';

const PhotoComparisonCard = ({ title, date, location }) => (
    <div className="flex-1 bg-white rounded-xl border border-gray-200 overflow-hidden group shadow-sm hover:shadow-md transition-shadow">
        <div className="aspect-[21/9] w-full bg-gray-100 flex items-center justify-center relative overflow-hidden">
            <Eye className="w-12 h-12 text-gray-300 opacity-40 group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        <div className="p-5 space-y-3">
            <h4 className="font-semibold text-gray-900 text-sm uppercase tracking-wider">{title}</h4>
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-gray-500">
                    <MapPin className="w-4 h-4" />
                    <span className="text-xs font-medium">{location || "N/A"}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                    <Calendar className="w-4 h-4" />
                    <span className="text-xs font-medium">{date}</span>
                </div>
            </div>
        </div>
    </div>
);

const QualityBar = ({ label, percentage, status }) => (
    <div className="space-y-2">
        <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-gray-700">{label}</p>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${
                status === 'Excellent' 
                    ? 'bg-green-500 text-white shadow-sm' 
                    : 'bg-green-500 text-white shadow-sm'
            }`}>
                {status}
            </span>
        </div>
        <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden border border-gray-200">
            <div
                className="h-full bg-green-500 rounded-full transition-all duration-1000"
                style={{ width: `${percentage}%` }}
            />
        </div>
    </div>
);

export default function VerificationTab() {
    const [loading, setLoading] = useState(true);
    const [verificationData, setVerificationData] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            // Simulate API call
            setTimeout(() => {
                setVerificationData({
                    before: { date: '15 Dec 2024, 10:00 AM', location: '28.9845, 77.7064' },
                    after: { date: '12 Jan 2025, 05:45 PM', location: '28.9845, 77.7064' },
                    assessment: [
                        { label: 'Surface Leveling', percentage: 100, status: 'Excellent' },
                        { label: 'Compaction Quality', percentage: 85, status: 'Good' },
                        { label: 'Drainage Clearance', percentage: 100, status: 'Excellent' },
                        { label: 'Site Cleanliness', percentage: 90, status: 'Good' },
                    ],
                    verified: true
                });
                setLoading(false);
            }, 600);
        };
        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-orange-600" />
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-20">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900">Restoration Status Verification</h2>

            {/* Comparison Cards */}
            <div className="flex flex-col lg:flex-row gap-6">
                <PhotoComparisonCard
                    title="Before Work"
                    date={verificationData?.before.date}
                    location={verificationData?.before.location}
                />
                <PhotoComparisonCard
                    title="After Work"
                    date={verificationData?.after.date}
                    location={verificationData?.after.location}
                />
            </div>

            {/* Quality Assessment */}
            <div className="bg-white p-8 md:p-10 rounded-2xl border border-gray-200 shadow-sm space-y-8">
                <h3 className="text-lg md:text-xl font-semibold text-gray-900">Restoration Quality Assessment</h3>

                <div className="space-y-6">
                    {verificationData?.assessment.map((item, index) => (
                        <QualityBar
                            key={index}
                            label={item.label}
                            percentage={item.percentage}
                            status={item.status}
                        />
                    ))}
                </div>
            </div>

            {/* Verification Success Banner */}
            {verificationData?.verified && (
                <div className="bg-green-50 border border-green-200 p-6 md:p-8 rounded-xl flex items-start gap-5 shadow-sm">
                    <div className="bg-green-500 p-3 rounded-xl shadow-md shrink-0">
                        <CheckCircle2 className="w-6 h-6 text-white" strokeWidth={2.5} />
                    </div>
                    <div>
                        <h4 className="text-green-900 font-semibold text-base md:text-lg">Restoration Verified</h4>
                        <p className="text-green-700 text-sm mt-1 leading-relaxed">
                            Work site has been restored to satisfactory condition. Ready for closure.
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}