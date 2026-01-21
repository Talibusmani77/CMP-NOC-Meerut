import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from '../components/Header';
import SharedPendency from '../components/features/SharedPendency';

export default function PendencyTracking({ user, onLogout }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex bg-gray-50 min-h-screen font-sans">
            <Sidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
                activePage="Pendency Tracking"
                user={user}
                onLogout={onLogout}
            />

            <div className="flex-1 flex flex-col min-w-0">
                <Header
                    onMenuClick={() => setSidebarOpen(true)}
                    userName={user?.name || "Rajesh Kumar"}
                    userRole={user?.role || "Municipal Commissioner"}
                    onLogout={onLogout}
                    title="Pendency Tracking"
                />

                <main className="flex-1 lg:pl-64 pt-16">
                    <SharedPendency user={user} />
                </main>
            </div>
        </div>
    );
}