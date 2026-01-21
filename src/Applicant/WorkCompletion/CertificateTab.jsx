import React, { useState, useEffect } from 'react';
import {
    Download,
    Printer,
    ArrowRight,
    Award,
    CheckCircle2,
    ShieldCheck,
    Loader2
} from 'lucide-react';

const CertificateField = ({ label, value }) => (
    <div className="space-y-1.5">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{label}</p>
        <p className="text-sm font-semibold text-gray-900">{value}</p>
    </div>
);

export default function CertificateTab() {
    const [loading, setLoading] = useState(true);
    const [certificateData, setCertificateData] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            // Simulate API call
            setTimeout(() => {
                setCertificateData({
                    nocId: 'NOC2025001',
                    completionDate: '12 Jan 2025',
                    applicantOrg: 'Uttar Pradesh Jal Nigam',
                    location: 'Shastri Nagar Main Road, Ward 5, North Zone',
                    issueDate: '18 Dec 2024',
                    certificateNo: 'MMC/NOC/2025/0123',
                    nocType: 'Water Pipe Laying NOC',
                    inspectedBy: 'Rajesh Kumar',
                    inspectorTitle: 'Assistant Engineer (North Zone)',
                    signedTime: '12 Jan 2025, 05:30 PM',
                    verifyUrl: 'https://www.mmc.gov.in/verify'
                });
                setLoading(false);
            }, 800);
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
        <div className="animate-in fade-in duration-700 pb-20 space-y-8">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900">Digital NOC Completion Certificate</h2>

            {/* Certificate Container */}
            <div className="bg-white p-8 md:p-12 lg:p-16 rounded-2xl border-2 border-blue-100 shadow-xl shadow-blue-50/50 relative overflow-hidden">
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50/40 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-50/40 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl pointer-events-none" />

                <div className="max-w-4xl mx-auto space-y-10 relative z-10">
                    {/* Certificate Header */}
                    <div className="text-center space-y-4">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-[#f05a28] rounded-xl shadow-lg shadow-orange-200/50 mb-2">
                            <span className="text-white text-2xl font-black italic">MC</span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Meerut Municipal Corporation</h1>
                        <p className="text-gray-600 font-semibold text-sm uppercase tracking-wider">No Objection Certificate - Completion</p>
                    </div>

                    {/* Certificate Content Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12 pt-8 border-t border-gray-200">
                        <div className="space-y-6">
                            <CertificateField label="NOC ID" value={certificateData?.nocId} />
                            <CertificateField label="Completion Date" value={certificateData?.completionDate} />
                            <CertificateField label="Applicant Organization" value={certificateData?.applicantOrg} />
                            <CertificateField label="Work Location" value={certificateData?.location} />
                        </div>
                        <div className="space-y-6 md:text-right">
                            <CertificateField label="Issue Date" value={certificateData?.issueDate} />
                            <CertificateField label="Certificate No." value={certificateData?.certificateNo} />
                            <div className="pt-6 md:pt-12">
                                <CertificateField label="NOC Type" value={certificateData?.nocType} />
                            </div>
                        </div>
                    </div>

                    {/* Certification Statement */}
                    <div className="bg-green-50 border border-green-200 p-6 rounded-xl text-center">
                        <p className="text-green-800 text-sm font-medium leading-relaxed">
                            This certifies that the above-mentioned work has been completed satisfactorily and the site has been restored as per municipal regulations.
                        </p>
                    </div>

                    {/* Signatures */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-10">
                        <div className="space-y-2">
                            <div className="h-px w-48 bg-gray-300 mb-4" />
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Inspected By</p>
                            <p className="text-sm font-semibold text-gray-900">{certificateData?.inspectedBy}</p>
                            <p className="text-xs text-gray-600">{certificateData?.inspectorTitle}</p>
                        </div>
                        <div className="space-y-2 md:text-right">
                            <div className="h-px w-48 bg-gray-300 mb-4 ml-auto" />
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Digitally Signed By</p>
                            <p className="text-sm font-semibold text-[#f05a28] flex md:justify-end items-center gap-2">
                                Municipal Commissioner
                                <ShieldCheck className="w-4 h-4" />
                            </p>
                            <p className="text-xs text-gray-600">{certificateData?.signedTime}</p>
                        </div>
                    </div>

                    {/* Footer Info */}
                    <div className="text-center pt-8 border-t border-gray-200">
                        <p className="text-xs text-gray-500 leading-relaxed">
                            Certificate ID: {certificateData?.nocId}-COMP-2025<br />
                            Verify at: <span className="text-blue-600 font-medium">{certificateData?.verifyUrl}</span>
                        </p>
                    </div>
                </div>
            </div>

            {/* Print/Download Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 mt-10 pb-20">
                <button className="flex items-center justify-center gap-3 px-8 py-3.5 bg-white border-2 border-gray-300 rounded-xl font-semibold text-sm text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all shadow-md group">
                    <Download className="w-5 h-5 text-gray-400 group-hover:text-orange-500 group-hover:scale-105 transition-all" />
                    Download PDF
                </button>
                <button className="flex items-center justify-center gap-3 px-8 py-3.5 bg-[#0a0a1a] text-white rounded-xl font-semibold text-sm hover:bg-[#1a1a2a] transition-all shadow-lg group">
                    <Printer className="w-5 h-5 text-gray-400 group-hover:text-white transition-all" />
                    Print Certificate
                </button>
            </div>
        </div>
    );
}