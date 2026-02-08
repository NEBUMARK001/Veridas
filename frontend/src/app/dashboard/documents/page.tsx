"use client";

import React, { useEffect, useState } from 'react';
import { Search, MoreVertical, Plus } from 'lucide-react';
import DocumentUpload from '@/components/dashboard/DocumentUpload';
import DocumentsList from '@/components/dashboard/DocumentsList';
import api from '@/lib/api';

export default function DocumentsPage() {
    const [documents, setDocuments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [view, setView] = useState<'list' | 'upload'>('list');

    const fetchDocuments = async () => {
        setIsLoading(true);
        try {
            const response = await api.get('/documents/');
            setDocuments(response.data);
        } catch (err) {
            console.error("Failed to fetch documents:", err);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchDocuments();
    }, []);

    const handleUploadComplete = () => {
        setView('list');
        fetchDocuments();
    };

    return (
        <div className="max-w-6xl mx-auto h-full flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-white">Documents</h1>
                    <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                        <span className="text-purple-400">{documents.length} Files</span>
                        <span className="mx-1">•</span>
                        <span>Total Size: 45 MB</span>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setView('upload')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${view === 'upload'
                                ? 'bg-purple-600 text-white'
                                : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white'
                            }`}
                    >
                        <Plus className="w-4 h-4" /> Upload
                    </button>
                    {view === 'upload' && (
                        <button
                            onClick={() => setView('list')}
                            className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white rounded-lg text-sm font-medium transition-all"
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto pb-4 custom-scrollbar">
                {view === 'upload' ? (
                    <div className="max-w-2xl mx-auto mt-8">
                        <div className="bg-[#0f0f23] border border-white/10 rounded-2xl p-6 md:p-8">
                            <h2 className="text-lg font-semibold text-white mb-6">Upload New Document</h2>
                            <DocumentUpload onUploadComplete={handleUploadComplete} />
                        </div>
                    </div>
                ) : (
                    <>
                        {/* Filters - Optional for now */}
                        <div className="flex gap-2 mb-6">
                            <div className="relative flex-1 max-w-md">
                                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input
                                    type="text"
                                    placeholder="Search documents..."
                                    className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500/50"
                                />
                            </div>
                        </div>

                        <DocumentsList documents={documents} isLoading={isLoading} />
                    </>
                )}
            </div>
        </div>
    );
}
