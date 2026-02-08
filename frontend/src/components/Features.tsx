import React from 'react';
import { Search, FileText, Globe, Shield, Zap, Database } from 'lucide-react';

const features = [
    {
        icon: <Search className="w-6 h-6 text-cyan-400" />,
        title: "Semantic Search",
        description: "Don't just match keywords. Understand intent and context to find the exact answers buried in your documents."
    },
    {
        icon: <FileText className="w-6 h-6 text-purple-400" />,
        title: "Instant Citations",
        description: "Every answer is backed by direct links to the source. Verify AI-generated insights with a single click."
    },
    {
        icon: <Globe className="w-6 h-6 text-blue-400" />,
        title: "Multi-Source Ingestion",
        description: "Connect Google Drive, Slack, Notion, and local PDFs. Unify your knowledge base in one secure index."
    },
    {
        icon: <Shield className="w-6 h-6 text-indigo-400" />,
        title: "Enterprise Grade Security",
        description: "Your data stays yours. SOC2 Type II compliant, private VPC deployment options, and role-based access control."
    },
    {
        icon: <Zap className="w-6 h-6 text-yellow-400" />,
        title: "Real-time Sync",
        description: "As soon as you update a document, Veridas re-indexes it. Your answers are always based on the latest data."
    },
    {
        icon: <Database className="w-6 h-6 text-pink-400" />,
        title: "Massive Scalability",
        description: "Ingest millions of documents without latency. Built on a high-performance vector database architecture."
    }
];

export default function Features() {
    return (
        <section className="relative py-24 bg-[#050511] overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-900/10 blur-[100px] rounded-full pointer-events-none"></div>

            <div className="relative max-w-7xl mx-auto px-6">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
                        Stop Searching, <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Start Knowing</span>
                    </h2>
                    <p className="text-lg text-indigo-200/60 max-w-2xl mx-auto">
                        The complete platform to transform your scattered documents into an intelligent knowledge engine.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/30 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className="mb-6 p-3 w-fit rounded-xl bg-white/5 border border-white/10 group-hover:border-purple-500/30 transition-colors">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-purple-300 transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-indigo-200/60 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
