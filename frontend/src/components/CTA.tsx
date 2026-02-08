import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
    return (
        <section className="py-32 bg-[#050511] relative overflow-hidden">
            {/* Glow Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/20 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
                <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-8">
                    Ready to unlock your <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Company Intelligence?</span>
                </h2>
                <p className="text-xl text-indigo-200/60 max-w-2xl mx-auto mb-12">
                    Join 500+ engineering teams who use Veridas to find answers in seconds, not hours.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        href="/signup"
                        className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-purple-600 hover:bg-purple-700 rounded-full transition-all shadow-lg shadow-purple-600/25 hover:shadow-purple-600/40 hover:-translate-y-1"
                    >
                        Start Free Trial
                        <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                    <Link
                        href="/contact"
                        className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-white/5 border border-white/10 hover:bg-white/10 rounded-full transition-all hover:-translate-y-1"
                    >
                        Book Demo
                    </Link>
                </div>
            </div>
        </section>
    );
}
