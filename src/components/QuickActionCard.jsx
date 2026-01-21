import React from 'react';

export default function QuickActionCard({ title, icon: Icon, color, onClick }) {
    return (
        <button
            onClick={onClick}
            className={`flex flex-col items-center justify-center p-8 rounded-xl shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md hover:-translate-y-1 group w-full ${color === 'dark' ? 'bg-[#0a0a1a] text-white' : 'bg-white text-gray-900'
                }`}
        >
            <Icon className={`w-7 h-7 mb-3 ${color === 'dark' ? 'text-white' : 'text-gray-700'} group-hover:scale-110 transition-transform`} />
            <span className="font-semibold text-sm">{title}</span>
        </button>
    );
}
