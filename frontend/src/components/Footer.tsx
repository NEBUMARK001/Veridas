import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Twitter, Linkedin, Github, Youtube } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-[#02020a] border-t border-white/5 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
                    <div className="lg:col-span-2 space-y-6">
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
                        <p className="text-indigo-200/60 text-sm leading-relaxed max-w-xs">
                            The advanced RAG platform for enterprise knowledge retrieval. Secure, scalable, and built for modern teams.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="p-2 rounded-full bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-colors">
                                <Twitter className="w-4 h-4" />
                            </Link>
                            <Link href="#" className="p-2 rounded-full bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-colors">
                                <Linkedin className="w-4 h-4" />
                            </Link>
                            <Link href="#" className="p-2 rounded-full bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-colors">
                                <Github className="w-4 h-4" />
                            </Link>
                            <Link href="#" className="p-2 rounded-full bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-colors">
                                <Youtube className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-6">Product</h4>
                        <ul className="space-y-4 text-sm text-indigo-200/60">
                            <li><Link href="#" className="hover:text-purple-400 transition-colors">Features</Link></li>
                            <li><Link href="#" className="hover:text-purple-400 transition-colors">Pricing</Link></li>
                            <li><Link href="#" className="hover:text-purple-400 transition-colors">Changelog</Link></li>
                            <li><Link href="#" className="hover:text-purple-400 transition-colors">Docs</Link></li>
                            <li><Link href="#" className="hover:text-purple-400 transition-colors">Download</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-6">Company</h4>
                        <ul className="space-y-4 text-sm text-indigo-200/60">
                            <li><Link href="#" className="hover:text-purple-400 transition-colors">About Us</Link></li>
                            <li><Link href="#" className="hover:text-purple-400 transition-colors">Careers</Link></li>
                            <li><Link href="#" className="hover:text-purple-400 transition-colors">Legal</Link></li>
                            <li><Link href="#" className="hover:text-purple-400 transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-purple-400 transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-6">Resources</h4>
                        <ul className="space-y-4 text-sm text-indigo-200/60">
                            <li><Link href="#" className="hover:text-purple-400 transition-colors">Blog</Link></li>
                            <li><Link href="#" className="hover:text-purple-400 transition-colors">Community</Link></li>
                            <li><Link href="#" className="hover:text-purple-400 transition-colors">Help Center</Link></li>
                            <li><Link href="#" className="hover:text-purple-400 transition-colors">Partners</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-indigo-200/40">
                        © 2024 Veridas Inc. All rights reserved.
                    </p>
                    <div className="flex gap-8 text-xs text-indigo-200/40">
                        <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Cookies</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
