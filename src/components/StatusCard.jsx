import React from 'react';

export default function StatusCard({ title, value, color, icon: Icon, percentage }) {
    const colorClasses = {
        blue: 'text-blue-600 bg-blue-50',
        green: 'text-green-600 bg-green-50',
        orange: 'text-orange-600 bg-orange-50',
        indigo: 'text-indigo-600 bg-indigo-50'
    };

    const iconColorClasses = {
        blue: 'text-blue-500',
        green: 'text-green-500',
        orange: 'text-orange-500',
        indigo: 'text-indigo-500'
    };

    const textValueClasses = {
        blue: 'text-gray-900',
        green: 'text-green-600',
        orange: 'text-orange-600',
        indigo: 'text-blue-600'
    };

    return (
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-all duration-300">
            <div className="flex-1">
                <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">{title}</p>
                <div className="flex items-baseline gap-2">
                    <h3 className={`text-3xl font-bold ${textValueClasses[color]}`}>{value}</h3>
                    {percentage && <span className={`text-sm font-semibold ${textValueClasses[color]}`}>{percentage}</span>}
                </div>
            </div>
            <div className={`p-3 rounded-xl ${colorClasses[color]}`}>
                <Icon className={`w-6 h-6 ${iconColorClasses[color]}`} />
            </div>
        </div>
    );
}
