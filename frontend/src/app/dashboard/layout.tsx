"use client";

import React from 'react';
import Sidebar from '@/components/dashboard/Sidebar';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen w-full bg-[#050511] overflow-hidden text-slate-100 font-sans selection:bg-indigo-500/30">
            <Sidebar />
            <div className="flex-1 flex flex-col relative h-full overflow-hidden">
                {/* Top Glow */}
                <div className="absolute top-0 left-0 w-full h-[500px] bg-purple-600/5 blur-[100px] pointer-events-none" />

                {/* Main content scrollable area */}
                <main className="flex-1 overflow-y-auto relative z-10 w-full px-4 md:px-8 py-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
