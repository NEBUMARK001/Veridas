import React from 'react';

const companies = [
    { name: "TechFlow", font: "font-serif" },
    { name: "GlobalBank", font: "font-mono" },
    { name: "SecureNet", font: "font-sans font-black" },
    { name: "DataVantage", font: "font-serif italic" },
    { name: "InnovateAI", font: "font-sans uppercase tracking-widest" }
];

export default function TrustedBy() {
    return (
        <section className="py-12 bg-[#050511] border-b border-white/5">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <p className="text-sm text-indigo-200/40 font-medium tracking-widest uppercase mb-8">
                    Trusted by engineering teams at
                </p>
                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                    {companies.map((company, index) => (
                        <span
                            key={index}
                            className={`text-xl md:text-2xl text-white ${company.font} hover:text-purple-300 transition-colors cursor-default`}
                        >
                            {company.name}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
