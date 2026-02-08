"use client";

import React, { useState } from 'react';
import { Send, Bot, Paperclip, MoreVertical, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '@/lib/api';

interface Message {
    role: 'ai' | 'user';
    content: string;
    sources?: any[];
}

export default function DashboardPage() {
    const [messages, setMessages] = useState<Message[]>([
        { role: 'ai', content: "Hello! I'm ready to help you analyze your documents. What would you like to know today?" },
    ]);
    const [inputValue, setInputValue] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim() || isLoading) return;

        const userMsg = inputValue;
        setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
        setInputValue("");
        setIsLoading(true);

        try {
            const response = await api.post('/chat/query', { query: userMsg });
            const { answer, sources } = response.data;

            setMessages(prev => [...prev, {
                role: 'ai',
                content: answer,
                sources: sources
            }]);
        } catch (err) {
            setMessages(prev => [...prev, { role: 'ai', content: "Sorry, I encountered an error. Please ensure the backend server is running." }]);
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto h-full flex flex-col">
            {/* Header / Top Bar */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-white">Project Alpha</h1>
                    <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span>Index Active</span>
                        <span className="mx-1">•</span>
                        <span>Connected</span>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                        <Search className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                        <MoreVertical className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto space-y-6 pb-4 md:pr-4 custom-scrollbar">
                {messages.map((msg, idx) => (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={idx}
                        className={`flex items-start gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                    >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'ai'
                                ? 'bg-gradient-to-tr from-purple-500 to-indigo-500 shadow-lg shadow-purple-500/20'
                                : 'bg-white/10'
                            }`}>
                            {msg.role === 'ai' ? <Bot className="w-5 h-5 text-white" /> : <span className="text-xs font-bold">You</span>}
                        </div>

                        <div className={`max-w-[80%] space-y-3 ${msg.role === 'user' ? 'flex justify-end' : ''}`}>
                            <div className={`p-4 rounded-2xl text-sm md:text-base leading-relaxed ${msg.role === 'ai'
                                    ? 'bg-white/5 border border-white/10 text-gray-200'
                                    : 'bg-purple-600 text-white shadow-lg shadow-purple-600/10'
                                } ${msg.role === 'user' ? 'rounded-tr-sm' : 'rounded-tl-sm'}`}>
                                {msg.content}
                            </div>

                            {/* Citations Display */}
                            {msg.role === 'ai' && msg.sources && msg.sources.length > 0 && (
                                <div className="flex flex-wrap gap-2 ml-1">
                                    {msg.sources.map((source: any, i: number) => (
                                        <div key={i} className="bg-white/5 border border-white/10 rounded-md px-2 py-1 text-xs text-gray-400 flex items-center gap-1 hover:border-purple-500/30 hover:text-purple-300 transition-colors cursor-pointer">
                                            <div className="w-1 h-3 bg-purple-500 rounded-full"></div>
                                            <span className="truncate max-w-[150px]">{source.document_title}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </motion.div>
                ))}
                {isLoading && (
                    <div className="flex items-start gap-4">
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center animate-pulse">
                            <Bot className="w-5 h-5 text-gray-500" />
                        </div>
                        <div className="bg-white/5 rounded-2xl p-4 text-gray-500 text-sm">
                            Analyzing documents...
                        </div>
                    </div>
                )}
            </div>

            {/* Input Area */}
            <div className="mt-4 relative">
                <form onSubmit={handleSend} className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl opacity-20 group-focus-within:opacity-100 transition-opacity blur duration-500"></div>
                    <div className="relative flex items-center bg-[#0a0a1f] rounded-xl border border-white/10">
                        <button type="button" className="p-4 text-gray-400 hover:text-white transition-colors">
                            <Paperclip className="w-5 h-5" />
                        </button>
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Ask anything about your documents..."
                            className="flex-1 bg-transparent text-white placeholder-gray-500 text-sm focus:outline-none py-4"
                        />
                        <button
                            type="submit"
                            disabled={!inputValue.trim()}
                            className="p-3 m-1 bg-purple-600 hover:bg-purple-700 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            <Send className="w-4 h-4" />
                        </button>
                    </div>
                </form>
                <div className="text-center mt-3">
                    <p className="text-[10px] text-gray-500">Veridas can make mistakes. Verify important information.</p>
                </div>
            </div>
        </div>
    );
}
