// src/components/Header.jsx
import React from 'react';
import { Bell, User, LogOut, Menu, ChevronDown } from 'lucide-react';

export default function Header({ userName, userRole, onLogout, onMenuClick }) {
    return (
        <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 px-4 md:px-6 py-3 flex items-center justify-between z-50 h-16">
            {/* Left Side - Hamburger and Logo */}
            <div className="flex items-center gap-4 h-16 px-4 md:px-6">
                <button
                    onClick={onMenuClick}
                    className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                    <Menu className="w-6 h-6 text-gray-600" />
                </button>

                <div className="flex items-center gap-3 lg:gap-4 group cursor-pointer">
                    <div className="bg-[#f05a28] rounded-xl w-9 h-9 flex items-center justify-center shadow-lg shadow-orange-200 group-hover:scale-105 transition-transform">
                        <span className="text-white text-xl font-black italic">MC</span>
                    </div>
                    <div className="hidden sm:block">
                        <h2 className="text-lg font-black text-gray-900 leading-none tracking-tight">Meerut Municipal Corporation</h2>
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1 opacity-70">NOC Management Portal</p>
                    </div>
                </div>
            </div>

            {/* Right Side - Notifications and User */}
            <div className="flex items-center gap-2 md:gap-4">
                {/* Notification Bell */}
                <button className="relative p-2 hover:bg-gray-50 rounded-full transition-colors">
                    <Bell className="w-5 h-5 text-gray-600" />
                    <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-red-600 text-white text-[9px] font-bold flex items-center justify-center rounded-full">
                        3
                    </span>
                </button>

                {/* User Profile */}
                <div className="flex items-center gap-3 px-4 py-2 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-all border border-gray-100">
                    <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center border border-gray-100 shadow-sm">
                        <User className="w-5 h-5 text-gray-500" />
                    </div>
                    <div className="hidden md:block text-left">
                        <p className="text-sm font-black text-gray-900 leading-none">{userName}</p>
                        <p className="text-[10px] font-bold text-gray-500 mt-1 tracking-tight">{userRole}</p>
                    </div>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                </div>

                {/* Logout Button */}
                <button
                    onClick={onLogout}
                    className="p-2 hover:bg-red-50 rounded-full transition-colors group ml-1"
                    title="Logout"
                >
                    <LogOut className="w-5 h-5 text-gray-400 group-hover:text-red-600" />
                </button>
            </div>
        </header>
    );
}
