import React from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
    {
        question: "Is my data used to train your models?",
        answer: "No. Your data is isolated in your private environment. We strictly adhering to our zero-retention policy for model training. Your data remains yours."
    },
    {
        question: "How secure is Veridas?",
        answer: "We are SOC2 Type II compliant. All data is encrypted at rest (AES-256) and in transit (TLS 1.3). We offer SSO and Role-Based Access Control (RBAC) on Business plans."
    },
    {
        question: "Can I host this on-premise?",
        answer: "Yes, our Enterprise plan supports self-hosted deployment (Docker/Kubernetes) within your own VPC for complete control."
    },
    {
        question: "What file types do you support?",
        answer: "We currently support PDF, DOCX, TXT, MD, CSV, and direct integrations with Google Drive, Notion, Slack, and Confluence."
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = React.useState<number | null>(0);

    return (
        <section className="py-24 bg-[#050511] border-t border-white/5">
            <div className="max-w-3xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-16">
                    Frequently Asked Questions
                </h2>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="border border-white/10 rounded-xl bg-white/5 overflow-hidden">
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
                            >
                                <span className="text-white font-medium">{faq.question}</span>
                                {openIndex === index ? (
                                    <Minus className="w-5 h-5 text-purple-400" />
                                ) : (
                                    <Plus className="w-5 h-5 text-gray-500" />
                                )}
                            </button>
                            <div
                                className={`transition-all duration-300 ease-in-out px-6 text-indigo-200/60 leading-relaxed overflow-hidden ${openIndex === index ? 'max-h-48 pb-6 opacity-100' : 'max-h-0 pb-0 opacity-0'
                                    }`}
                            >
                                {faq.answer}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
