"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import {
    MessageSquare,
    Files,
    Settings,
    LogOut,
    Plus,
    Search,
    ChevronLeft,
    ChevronRight,
    User
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
    { icon: <MessageSquare className="w-5 h-5" />, label: "Chat", href: "/dashboard" },
    { icon: <Files className="w-5 h-5" />, label: "Documents", href: "/dashboard/documents" },
    { icon: <Settings className="w-5 h-5" />, label: "Settings", href: "/dashboard/settings" },
];

export default function Sidebar() {
    const pathname = usePathname();
    const [collapsed, setCollapsed] = useState(false);

    return (
        <motion.div
            animate={{ width: collapsed ? 80 : 280 }}
            className="h-screen bg-[#02020a] border-r border-white/10 flex flex-col relative z-20 transition-all duration-300 ease-in-out"
        >
            {/* Toggle Button */}
            <button
                onClick={() => setCollapsed(!collapsed)}
                className="absolute -right-3 top-8 bg-[#0a0a1f] border border-white/10 rounded-full p-1 text-gray-400 hover:text-white transition-colors z-50"
            >
                {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>

            {/* Logo Area */}
            <div className={`p-6 flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
                <Image
                    src="/logo-icon.png"
                    alt="Veridas Logo"
                    width={32}
                    height={32}
                    className="h-8 w-auto object-contain drop-shadow-[0_0_8px_rgba(139,92,246,0.6)]"
                />
                {!collapsed && (
                    <span className="text-xl font-bold text-white tracking-widest font-[family-name:var(--font-orbitron)] uppercase">
                        Veridas
                    </span>
                )}
            </div>

            {/* New Chat Button */}
            <div className="px-4 mb-8">
                <button className={`w-full flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl p-3 shadow-lg shadow-purple-500/20 transition-all ${collapsed ? 'justify-center' : ''}`}>
                    <Plus className="w-5 h-5" />
                    {!collapsed && <span className="font-semibold text-sm">New Chat</span>}
                </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 space-y-2">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 p-3 rounded-xl transition-all group ${isActive
                                    ? 'bg-white/10 text-white'
                                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                } ${collapsed ? 'justify-center' : ''}`}
                        >
                            <div className={isActive ? 'text-purple-400' : 'group-hover:text-purple-400 transition-colors'}>
                                {item.icon}
                            </div>
                            {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
                        </Link>
                    );
                })}
            </nav>

            {/* User Section */}
            <div className="p-4 border-t border-white/10">
                <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-lg shadow-inner">
                        K
                    </div>
                    {!collapsed && (
                        <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-white truncate">Krish Singh</div>
                            <div className="text-xs text-gray-500 truncate">Pro Plan</div>
                        </div>
                    )}
                    {!collapsed && (
                        <button className="text-gray-500 hover:text-white transition-colors">
                            <LogOut className="w-5 h-5" />
                        </button>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
