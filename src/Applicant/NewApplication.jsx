import React, { useState } from 'react';
import {
    ChevronRight,
    ChevronLeft,
    ArrowRight,
    Upload,
    CheckCircle,
    AlertCircle,
    Info,
    Calendar,
    MapPin,
    FileText,
    Building2,
    Briefcase,
    Loader2,
    Check
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from '../components/Header';

const natureOptions = [
    { id: 'Planned', title: 'Planned Work', desc: 'Regular scheduled maintenance or installation', icon: Calendar },
    { id: 'Emergency', title: 'Emergency Repair', desc: 'Urgent/critical work requiring immediate attention', icon: AlertCircle },
];

const StepIndicator = ({ currentStep, totalSteps }) => {
    const progress = (currentStep / totalSteps) * 100;
    return (
        <div className="w-full mb-8">
            <div className="flex items-center justify-between mb-2">
                <div className="flex flex-col">
                    <h2 className="text-2xl font-bold text-gray-900">New NOC Application</h2>
                    <p className="text-gray-600 font-medium text-sm">Step {currentStep} of {totalSteps}</p>
                </div>
            </div>
            <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                <div
                    className="h-full bg-[#0a0a1a] transition-all duration-500 ease-in-out"
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    );
};

const RadioCard = ({ title, subtext, selected, onClick, icon: Icon }) => (
    <div
        onClick={onClick}
        className={`relative p-5 rounded-xl border-2 cursor-pointer transition-all duration-200 flex items-start gap-4 ${
            selected
                ? 'border-blue-500 bg-blue-50/50 ring-2 ring-blue-500/20'
                : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
        }`}
    >
        <div className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
            selected ? 'border-blue-500 bg-blue-500' : 'border-gray-300 bg-white'
        }`}>
            {selected && <div className="w-2.5 h-2.5 rounded-full bg-white" />}
        </div>
        <div className="flex-1">
            <h4 className="text-base font-semibold text-gray-900 mb-1">{title}</h4>
            <p className="text-sm text-gray-600">{subtext}</p>
        </div>
    </div>
);

const DocumentUploadRow = ({ label, description }) => (
    <div className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all">
        <div className="space-y-1">
            <h4 className="text-sm font-semibold text-gray-900">{label}</h4>
            <p className="text-xs text-gray-500">{description}</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-100 hover:border-gray-400 transition-all group">
            <Upload className="w-4 h-4 text-gray-400 group-hover:text-orange-500 transition-colors" />
            Upload
        </button>
    </div>
);

export default function NewApplication({ user, onLogout }) {
    const [step, setStep] = useState(1);
    const navigate = useNavigate();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        nocType: '',
        nature: '',
        orgType: '',
        workDescription: '',
        impactDescription: '',
        zone: '',
        ward: '',
        roadName: '',
        latitude: '29.0167',
        longitude: '77.7083',
        documents: [],
    });

    const handleNext = () => setStep(s => Math.min(s + 1, 5));
    const handlePrev = () => setStep(s => Math.max(s - 1, 1));
    const updateForm = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));

    const handleSubmit = async () => {
        setSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setSubmitting(false);
            alert("Application submitted successfully!");
            navigate("/my-applications");
        }, 1500);
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Select NOC Type & Nature</h3>
                            <p className="text-gray-600 text-sm mb-8">Choose the type of NOC you need and whether it's planned or emergency</p>

                            <label className="block text-sm font-semibold text-gray-700 mb-4">Select NOC Type *</label>
                            <div className="grid grid-cols-1 gap-4 mb-10">
                                <RadioCard
                                    title="Road Cutting NOC"
                                    subtext="For road excavation and cutting works"
                                    selected={formData.nocType === 'Road Cutting'}
                                    onClick={() => updateForm('nocType', 'Road Cutting')}
                                />
                                <RadioCard
                                    title="Utility NOC"
                                    subtext="Electricity, Telecom, Gas, OFC installations"
                                    selected={formData.nocType === 'Utility'}
                                    onClick={() => updateForm('nocType', 'Utility')}
                                />
                                <RadioCard
                                    title="Water Pipe Laying NOC"
                                    subtext="Water pipeline installation or repair"
                                    selected={formData.nocType === 'Water Pipe'}
                                    onClick={() => updateForm('nocType', 'Water Pipe')}
                                />
                                <RadioCard
                                    title="Sewer / Drainage Work NOC"
                                    subtext="Sewer and drainage system work"
                                    selected={formData.nocType === 'Sewer'}
                                    onClick={() => updateForm('nocType', 'Sewer')}
                                />
                                <RadioCard
                                    title="Other"
                                    subtext="Other municipal works"
                                    selected={formData.nocType === 'Other'}
                                    onClick={() => updateForm('nocType', 'Other')}
                                />
                            </div>

                            <label className="block text-sm font-semibold text-gray-700 mb-4">Nature of NOC *</label>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {natureOptions.map((option) => (
                                    <div
                                        key={option.id}
                                        onClick={() => updateForm('nature', option.id)}
                                        className={`
                                            p-5 rounded-xl border-2 transition-all cursor-pointer group
                                            ${formData.nature === option.id
                                                ? 'border-[#f05a28] bg-orange-50 shadow-sm'
                                                : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'}
                                        `}
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className={`
                                                p-3 rounded-lg transition-colors
                                                ${formData.nature === option.id ? 'bg-[#f05a28] text-white' : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200'}
                                            `}>
                                                <option.icon className="w-5 h-5" />
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="text-sm font-semibold text-gray-900 mb-1">{option.title}</h4>
                                                <p className="text-sm text-gray-600">{option.desc}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Work Details</h3>
                            <p className="text-gray-600 text-sm mb-8">Provide details about the work to be performed</p>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-3">Organization Type *</label>
                                <select
                                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium text-gray-900 focus:outline-none"
                                    value={formData.orgType}
                                    onChange={(e) => updateForm('orgType', e.target.value)}
                                >
                                    <option value="">Select organization type</option>
                                    <option value="Government PSU">Government PSU</option>
                                    <option value="Government Department">Government Department</option>
                                    <option value="Private Company">Private Company</option>
                                    <option value="Contractor">Contractor</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-3">Work Description *</label>
                                <textarea
                                    placeholder="Describe the work to be performed in detail..."
                                    rows={5}
                                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium text-gray-900 resize-none focus:outline-none"
                                    value={formData.workDescription}
                                    onChange={(e) => updateForm('workDescription', e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-3">Scope & Impact Description *</label>
                                <textarea
                                    placeholder="Describe the scope of work and its impact on traffic/public..."
                                    rows={5}
                                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium text-gray-900 resize-none focus:outline-none"
                                    value={formData.impactDescription}
                                    onChange={(e) => updateForm('impactDescription', e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                );
            case 3:
                return (
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Location Selection</h3>
                            <p className="text-gray-600 text-sm mb-8">Select the zone, ward, and road where work will be done</p>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-3">Zone *</label>
                                <select
                                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium text-gray-900 focus:outline-none"
                                    value={formData.zone}
                                    onChange={(e) => updateForm('zone', e.target.value)}
                                >
                                    <option value="">Select zone</option>
                                    <option value="Zone 1 - Central">Zone 1 - Central</option>
                                    <option value="Zone 2 - West">Zone 2 - West</option>
                                    <option value="Zone 3 - East">Zone 3 - East</option>
                                    <option value="Zone 4 - South">Zone 4 - South</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-3">Ward *</label>
                                <select
                                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium text-gray-900 focus:outline-none"
                                    value={formData.ward}
                                    onChange={(e) => updateForm('ward', e.target.value)}
                                >
                                    <option value="">Select ward</option>
                                    <option value="Ward 12 - Garh Road">Ward 12 - Garh Road</option>
                                    <option value="Ward 14 - Civil Lines">Ward 14 - Civil Lines</option>
                                    <option value="Ward 22 - Modipuram">Ward 22 - Modipuram</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-3">Road Name *</label>
                                <input
                                    type="text"
                                    placeholder="Enter road name"
                                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium text-gray-900 focus:outline-none"
                                    value={formData.roadName}
                                    onChange={(e) => updateForm('roadName', e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                );
            case 4:
                return (
                    <div className="space-y-8 animate-in fade-in duration-500">
                        <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">GIS Location (Pin Drop)</h3>
                            <p className="text-sm text-gray-600">Mark the exact location on the map or enter coordinates</p>
                        </div>

                        <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-2xl p-12 text-center space-y-4">
                            <div className="w-16 h-16 bg-white rounded-xl shadow-sm mx-auto flex items-center justify-center border border-gray-200">
                                <MapPin className="w-8 h-8 text-gray-400" />
                            </div>
                            <div className="space-y-2">
                                <p className="text-sm font-semibold text-gray-700">Interactive map for pin drop location selection</p>
                                <p className="text-xs text-gray-500">(In production, this would integrate with Google Maps/OpenStreetMap)</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-3">
                                <label className="text-sm font-semibold text-gray-700">Latitude *</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all font-medium text-gray-900"
                                    value={formData.latitude}
                                    onChange={(e) => updateForm('latitude', e.target.value)}
                                />
                            </div>
                            <div className="space-y-3">
                                <label className="text-sm font-semibold text-gray-700">Longitude *</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all font-medium text-gray-900"
                                    value={formData.longitude}
                                    onChange={(e) => updateForm('longitude', e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                );
            case 5:
                return (
                    <div className="space-y-8 animate-in fade-in duration-500">
                        <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Upload Documents & Photos</h3>
                            <p className="text-sm text-gray-600">Upload required documents and geo-tagged photos</p>
                        </div>

                        <div className="space-y-8">
                            <div>
                                <h4 className="text-sm font-semibold text-gray-900 mb-4">Required Documents</h4>
                                <div className="space-y-3">
                                    <DocumentUploadRow label="Execution Plan" description="PDF, DOC, DWG (Max 10MB)" />
                                    <DocumentUploadRow label="Technical Drawings" description="PDF, DOC, DWG (Max 10MB)" />
                                    <DocumentUploadRow label="Safety Measures Document" description="PDF, DOC, DWG (Max 10MB)" />
                                </div>
                            </div>

                            <div>
                                <h4 className="text-sm font-semibold text-gray-900 mb-4">Geo-tagged Photos</h4>
                                <div className="space-y-3">
                                    <DocumentUploadRow label="Site Condition (Before Work)" description="JPG, PNG with GPS metadata" />
                                    <DocumentUploadRow label="Proposed Execution Area" description="JPG, PNG with GPS metadata" />
                                </div>
                            </div>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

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
                <div className="flex-1 p-6 md:p-8 lg:p-10">
                    <div className="max-w-4xl mx-auto">
                        {/* Header with Progress */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                            <div>
                                <button
                                    onClick={() => navigate('/applicant-dashboard')}
                                    className="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-orange-600 transition-colors mb-3"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                    Back to Dashboard
                                </button>
                                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">New NOC Application</h1>
                                <p className="text-sm text-gray-600 font-medium">Step {step} of 5</p>
                            </div>

                            {/* Progress Stepper */}
                            <div className="flex items-center gap-2">
                                {[1, 2, 3, 4, 5].map((stepNum) => (
                                    <div key={stepNum} className="flex items-center">
                                        <div className={`
                                            w-9 h-9 rounded-lg flex items-center justify-center font-semibold text-sm transition-all duration-300
                                            ${step >= stepNum ? 'bg-[#f05a28] text-white shadow-md' : 'bg-gray-200 text-gray-500'}
                                        `}>
                                            {stepNum}
                                        </div>
                                        {stepNum < 5 && <div className={`w-6 h-1 mx-1 rounded-full ${step > stepNum ? 'bg-[#f05a28]' : 'bg-gray-200'}`} />}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Form Content */}
                        <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-gray-200 min-h-[550px]">
                            {renderStep()}
                        </div>

                        {/* Navigation Footer */}
                        <div className="mt-8 flex items-center justify-between pt-6">
                            <button
                                onClick={handlePrev}
                                disabled={step === 1}
                                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all ${
                                    step === 1
                                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed invisible'
                                        : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50'
                                }`}
                            >
                                <ChevronLeft className="w-5 h-5" />
                                Previous
                            </button>

                            <div className="flex items-center gap-4">
                                {step !== 5 ? (
                                    <button
                                        onClick={handleNext}
                                        className="flex items-center gap-2 px-8 py-3 bg-[#0a0a1a] text-white rounded-xl text-sm font-semibold shadow-lg hover:bg-[#1a1a2a] transition-all group"
                                    >
                                        Next Step
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                                    </button>
                                ) : (
                                    <button
                                        onClick={handleSubmit}
                                        disabled={submitting}
                                        className="flex items-center gap-2 px-8 py-3 bg-green-500 text-white rounded-xl text-sm font-semibold shadow-lg hover:bg-green-600 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                                    >
                                        {submitting ? (
                                            <>
                                                <Loader2 className="w-5 h-5 animate-spin" />
                                                Processing...
                                            </>
                                        ) : (
                                            <>
                                                <CheckCircle className="w-5 h-5" />
                                                Submit Application
                                            </>
                                        )}
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}