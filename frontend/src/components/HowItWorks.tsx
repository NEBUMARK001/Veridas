import React from 'react';
import { UploadCloud, Cpu, bot } from 'lucide-react'; // Wait, need to check lucide names. 'Bot' is capital B usually? 'Bot' or 'MessageSquare'? Let's check imports.
import { MessageSquare, Database, FileUp, Sparkles } from 'lucide-react';

const steps = [
    {
        icon: <FileUp className="w-8 h-8 text-cyan-400" />,
        step: "01",
        title: "Connect Data",
        description: "Upload PDFs, connect Google Drive, Notion, or Slack. We securely ingest and chunk your knowledge base."
    },
    {
        icon: <Database className="w-8 h-8 text-purple-400" />,
        step: "02",
        title: "Vector Indexing",
        description: "We generate high-dimensional embeddings and store them in our secure vector database for millisecond retrieval."
    },
    {
        icon: <Sparkles className="w-8 h-8 text-pink-400" />,
        step: "03",
        title: "Chat & Insight",
        description: "Ask questions in plain English. Veridas retrieves context and generates accurate, cited answers instantly."
    }
];

export default function HowItWorks() {
    return (
        <section className="py-24 bg-[#050511] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        How Veridas Works
                    </h2>
                    <p className="text-indigo-200/60 max-w-2xl mx-auto text-lg">
                        From raw data to intelligent insights in three simple steps.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-transparent via-purple-500/30 to-transparent pointer-events-none" />

                    {steps.map((item, index) => (
                        <div key={index} className="relative z-10 flex flex-col items-center text-center group">
                            <div className="w-24 h-24 bg-[#0a0a1f] border border-white/10 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-purple-500/5 group-hover:border-purple-500/50 group-hover:shadow-purple-500/20 transition-all duration-300">
                                {item.icon}
                            </div>
                            <div className="absolute top-0 right-1/2 translate-x-[3.5rem] -translate-y-2 bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-mono px-2 py-1 rounded">
                                STEP {item.step}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                            <p className="text-indigo-200/60 leading-relaxed max-w-xs">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
