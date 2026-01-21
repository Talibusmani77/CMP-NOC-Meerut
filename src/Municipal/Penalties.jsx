import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from '../components/Header';
import SharedPenalties from '../components/features/SharedPenalties';

export default function Penalties({ user, onLogout }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex bg-gray-50 min-h-screen font-sans">
            <Sidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
                activePage="Penalties"
                user={user}
                onLogout={onLogout}
            />

            <div className="flex-1 flex flex-col min-w-0">
                <Header
                    onMenuClick={() => setSidebarOpen(true)}
                    userName={user?.name || "Rajesh Kumar"}
                    userRole={user?.role || "Municipal Commissioner"}
                    onLogout={onLogout}
                    title="Penalties"
                />

                <main className="flex-1 lg:pl-64 pt-16">
                    <SharedPenalties user={user} />
                </main>
            </div>
        </div>
    );
}