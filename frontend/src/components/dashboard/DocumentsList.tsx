"use client";

import React from 'react';
import { FileText, MoreVertical, Trash, Download } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface Document {
    id: string;
    title: string;
    file_name: string;
    file_size_bytes?: number;
    status: string;
    created_at: string;
    chunk_count: number;
}

interface DocumentsListProps {
    documents: Document[];
    isLoading: boolean;
}

export default function DocumentsList({ documents, isLoading }: DocumentsListProps) {
    if (isLoading) {
        return (
            <div className="flex flex-col gap-4">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="h-16 bg-white/5 animate-pulse rounded-lg border border-white/5"></div>
                ))}
            </div>
        );
    }

    if (documents.length === 0) {
        return (
            <div className="text-center py-10 text-gray-500 text-sm">
                No documents found. Upload one to get started.
            </div>
        );
    }

    return (
        <div className="grid gap-4">
            {documents.map((doc) => (
                <div key={doc.id} className="bg-[#131323] border border-white/5 hover:border-purple-500/30 rounded-xl p-4 flex items-center justify-between transition-all group">
                    <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${doc.status === 'ready' ? 'bg-green-500/10 text-green-400' :
                                doc.status === 'processing' ? 'bg-yellow-500/10 text-yellow-400' :
                                    'bg-red-500/10 text-red-400'
                            }`}>
                            <FileText className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-white font-medium text-sm">{doc.title}</h3>
                            <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                                <span className="uppercase">{doc.file_name.split('.').pop()}</span>
                                <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                                <span>{doc.chunk_count} chunks</span>
                                <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                                <span>{formatDistanceToNow(new Date(doc.created_at), { addSuffix: true })}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className={`text-xs px-2 py-1 rounded capitalize border ${doc.status === 'ready' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                                doc.status === 'processing' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                                    'bg-red-500/10 text-red-400 border-red-500/20'
                            }`}>
                            {doc.status}
                        </div>
                        <button className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 opacity-0 group-hover:opacity-100 transition-all">
                            <MoreVertical className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}
