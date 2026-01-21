import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    FileText,
    Map,
    Clock,
    BarChart3,
    AlertTriangle,
    X
} from 'lucide-react';

export default function Sidebar({ isOpen, onClose }) {
    const location = useLocation();

    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/zone-dashboard' },
        { icon: FileText, label: 'Applications', path: '/zone-applications' },
        { icon: Map, label: 'Zone Overview', path: '/zone-overview' },
        { icon: Clock, label: 'Pendency Tracking', path: '/zone-pendency' },
        { icon: BarChart3, label: 'Reports & Analytics', path: '/zone-reports' },
        { icon: AlertTriangle, label: 'Penalties', path: '/zone-penalties' },
    ];

     return (
            <>
                {/* Overlay for mobile - appears when sidebar is open */}
                {isOpen && (
                    <div
                        className="lg:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                        onClick={onClose}
                    />
                )}
    
                {/* Sidebar */}
                <aside
                    className={`fixed top-0 lg:top-16 left-0 bottom-0 w-64 md:w-72 bg-white border-r border-gray-100 transition-transform duration-300 ease-in-out z-50 lg:z-40 ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
                        } shadow-2xl lg:shadow-none`}
                >
                    {/* Close Button - Only visible on mobile when open */}
                    <div className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-gray-100">
                        <div className="flex items-center gap-2">
                            <div className="bg-[#f05a28] rounded-lg w-8 h-8 flex items-center justify-center">
                                <span className="text-white text-base font-black italic">MC</span>
                            </div>
                            <span className="text-sm font-semibold text-gray-900">Menu</span>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            <X className="w-5 h-5 text-gray-600" />
                        </button>
                    </div>
    
                    {/* Navigation Menu */}
                    <nav className="px-3 py-4 space-y-1 overflow-y-auto h-full pb-20">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = location.pathname === item.path;
    
                            return (
                                <Link
                                    key={item.label}
                                    to={item.path}
                                    onClick={onClose}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive
                                            ? 'bg-orange-50 text-[#f05a28]'
                                            : 'text-gray-600 hover:bg-gray-50'
                                        }`}
                                >
                                    <Icon className={`w-5 h-5 ${isActive ? 'text-[#f05a28]' : 'text-gray-400'}`} />
                                    <span className={`text-sm ${isActive ? 'font-semibold' : 'font-medium'}`}>
                                        {item.label}
                                    </span>
                                </Link>
                            );
                        })}
                    </nav>
                </aside>
            </>
        );
    }