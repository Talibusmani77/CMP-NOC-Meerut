import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from '../components/Header';
import SharedApplications from '../components/features/SharedApplications';

export default function Applications({ user, onLogout }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex bg-gray-50 min-h-screen font-sans">
            <Sidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="flex-1 flex flex-col min-w-0">
                <Header
                    onMenuClick={() => setSidebarOpen(true)}
                    userName={user?.name || "Vikram Singh"}
                    userRole={user?.role || "Applicant / Utility Agency"}
                    onLogout={onLogout}
                    title="Applications"
                />

                <main className="flex-1 lg:pl-64 pt-16">
                    <SharedApplications user={user} onLogout={onLogout} />
                </main>
            </div>
        </div>
    );
}