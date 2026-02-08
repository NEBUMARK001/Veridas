"use client";

import React from "react";
import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
            <div className="flex items-center justify-between w-full max-w-6xl px-8 py-4 bg-[#0a0a1f]/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg">

                {/* Logo Section */}
                <div className="flex items-center gap-3">
                    <Image
                        src="/logo-icon.png"
                        alt="Veridas Logo"
                        width={48}
                        height={48}
                        className="h-10 w-auto object-contain drop-shadow-[0_0_8px_rgba(139,92,246,0.6)]"
                    />
                    <span className="text-3xl font-bold text-white tracking-[0.2em] font-[family-name:var(--font-orbitron)] uppercase drop-shadow-[0_0_8px_rgba(139,92,246,0.6)]">
                        Veridas
                    </span>
                </div>

                {/* Center Navigation Links */}
                <div className="hidden md:flex items-center gap-10 text-sm font-medium text-gray-300">
                    <div className="group relative">
                        <button className="flex items-center gap-1 hover:text-white transition-colors focus:outline-none">
                            Resources
                            <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
                        </button>
                        {/* Dropdown Menu (optional implementation for visual completeness) */}
                        <div className="absolute top-full left-0 mt-2 w-48 py-2 bg-[#0F1123] border border-white/10 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left">
                            <Link href="#" className="block px-4 py-2 hover:bg-white/5 text-gray-400 hover:text-white transition-colors">Blog</Link>
                            <Link href="#" className="block px-4 py-2 hover:bg-white/5 text-gray-400 hover:text-white transition-colors">Documentation</Link>
                            <Link href="#" className="block px-4 py-2 hover:bg-white/5 text-gray-400 hover:text-white transition-colors">Community</Link>
                        </div>
                    </div>

                    <Link href="#" className="hover:text-white transition-colors">
                        Pricing
                    </Link>

                    <Link href="#" className="hover:text-white transition-colors">
                        Download
                    </Link>

                    <Link href="#" className="hover:text-white transition-colors">
                        Contact Us
                    </Link>
                </div>

                {/* Right Auth Buttons */}
                <div className="flex items-center gap-6">
                    <Link href="/login" className="text-sm font-medium text-white hover:text-gray-300 transition-colors">
                        Log in
                    </Link>
                    <Link
                        href="/signup"
                        className="px-5 py-2 text-sm font-medium text-white bg-transparent border border-white/20 hover:border-white/40 rounded-full transition-all hover:bg-white/5"
                    >
                        Sign up
                    </Link>
                </div>

            </div>
        </nav>
    );
}
