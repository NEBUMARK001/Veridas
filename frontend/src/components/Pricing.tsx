import React from 'react';
import { Check } from 'lucide-react';

const plans = [
    {
        name: "Starter",
        description: "For small teams getting started with RAG.",
        price: "$49",
        features: [
            "Up to 5 Users",
            "1,000 Documents Ingested",
            "5,000 AI Queries / mo",
            "PDF & Docx Support",
            "Shared Workspace"
        ],
        highlight: false
    },
    {
        name: "Growth",
        description: "Scale your knowledge base.",
        price: "$199",
        features: [
            "Up to 20 Users",
            "50,000 Documents Ingested",
            "Unlimited AI Queries",
            "Notion & Slack Integrations",
            "Priority Email Support",
            "API Access"
        ],
        highlight: true
    },
    {
        name: "Business",
        description: "Advanced controls and security.",
        price: "$499",
        features: [
            "50 Users",
            "500,000 Documents Ingested",
            "Unlimited AI Queries",
            "All Integrations (GDrive, etc)",
            "Single Sign-On (SSO)",
            "Role-Based Access Control",
            "Dedicated Success Manager"
        ],
        highlight: false
    },
    {
        name: "Enterprise",
        description: "Custom deployment & full isolation.",
        price: "Custom",
        features: [
            "Unlimited Users",
            "Unlimited Document Ingestion",
            "Private VPC Deployment",
            "Custom LLM Fine-tuning",
            "Audit Logs & Compliance",
            "24/7 SLA Support",
            "On-premise Options"
        ],
        highlight: false
    }
];

export default function Pricing() {
    return (
        <section className="relative py-24 bg-[#050511]">
            <div className="relative max-w-7xl mx-auto px-6">
                <div className="text-center mb-16 space-y-4">
                    <div className="inline-block px-4 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-purple-300 mb-4">
                        START FOR FREE
                    </div>
                    <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
                        Simple Usage Pricing
                    </h2>
                    <p className="text-lg text-indigo-200/60 max-w-2xl mx-auto">
                        Predictable plans that scale with your document volume and team size. No hidden fees.
                    </p>

                    <div className="flex items-center justify-center gap-4 mt-8">
                        <button className="px-6 py-2 rounded-full bg-white/10 text-white text-sm font-medium border border-white/10">Monthly</button>
                        <button className="px-6 py-2 rounded-full text-indigo-300 text-sm font-medium hover:text-white transition-colors">Yearly <span className="ml-1 text-xs px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300">-20%</span></button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`relative flex flex-col p-8 rounded-3xl border ${plan.highlight ? 'bg-indigo-900/10 border-purple-500/50 shadow-[0_0_30px_rgba(124,58,237,0.15)]' : 'bg-white/5 border-white/10'} hover:border-purple-500/30 transition-all duration-300`}
                        >
                            {plan.highlight && (
                                <div className="absolute -top-4 left-0 right-0 mx-auto w-max px-4 py-1 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-xs font-bold text-white shadow-lg">
                                    MOST POPULAR
                                </div>
                            )}

                            <div className="mb-8">
                                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                                <p className="text-sm text-indigo-200/60 h-10">{plan.description}</p>
                            </div>

                            <div className="flex items-end gap-1 mb-8">
                                <span className="text-4xl font-bold text-white">{plan.price}</span>
                                {plan.price !== "Custom" && <span className="text-indigo-200/60 mb-1">/month</span>}
                            </div>

                            <div className="flex-grow space-y-4 mb-8">
                                <p className="text-xs font-semibold text-indigo-200/40 uppercase tracking-wider">INCLUDES</p>
                                {plan.features.map((feature, i) => (
                                    <div key={i} className="flex items-start gap-3 text-sm text-gray-300">
                                        <Check className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                                        <span className="leading-tight">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <button className={`w-full py-3 rounded-full text-sm font-semibold transition-all ${plan.highlight ? 'bg-white text-black hover:bg-gray-100' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                                {plan.price === "Custom" ? "Contact Sales" : "Start Free Trial"}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
