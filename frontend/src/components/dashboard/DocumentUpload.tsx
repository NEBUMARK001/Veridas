"use client";

import React, { useState, useRef } from 'react';
import { Upload, File, X, Loader2, CheckCircle } from 'lucide-react';
import api from '@/lib/api';

interface DocumentUploadProps {
    onUploadComplete: () => void;
}

export default function DocumentUpload({ onUploadComplete }: DocumentUploadProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState("");
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            validateAndSetFile(e.dataTransfer.files[0]);
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            validateAndSetFile(e.target.files[0]);
        }
    };

    const validateAndSetFile = (selectedFile: File) => {
        if (selectedFile.type !== "application/pdf" && selectedFile.type !== "text/plain") {
            setErrorMessage("Only PDF and Text files are supported.");
            setUploadStatus('error');
            return;
        }
        setFile(selectedFile);
        setErrorMessage("");
        setUploadStatus('idle');
    };

    const handleUpload = async () => {
        if (!file) return;

        setIsUploading(true);
        setUploadStatus('idle');
        setErrorMessage("");

        const formData = new FormData();
        formData.append('file', file);
        formData.append('title', file.name);

        try {
            await api.post('/documents/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            setUploadStatus('success');
            setFile(null);
            setTimeout(() => setUploadStatus('idle'), 3000);
            onUploadComplete();
        } catch (err: any) {
            console.error("Upload error:", err);
            setUploadStatus('error');
            setErrorMessage(err.response?.data?.detail || "Failed to upload document.");
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="w-full">
            <div
                className={`border-2 border-dashed rounded-xl p-8 transition-colors flex flex-col items-center justify-center text-center cursor-pointer
                    ${isDragging ? 'border-purple-500 bg-purple-500/10' : 'border-white/10 hover:border-white/20 bg-white/5'}
                `}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept=".pdf,.txt"
                    onChange={handleFileSelect}
                />

                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-4 text-purple-400">
                    <Upload className="w-6 h-6" />
                </div>
                <p className="text-sm font-medium text-white mb-1">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-400">PDF or TXT (MAX. 10MB)</p>
            </div>

            {file && (
                <div className="mt-4 bg-[#1a1a2e] border border-white/10 rounded-lg p-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-red-500/10 rounded flex items-center justify-center text-red-400">
                            <File className="w-4 h-4" />
                        </div>
                        <div className="text-left">
                            <p className="text-sm font-medium text-white truncate max-w-[200px]">{file.name}</p>
                            <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(2)} KB</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        {uploadStatus === 'success' ? (
                            <span className="text-green-400 flex items-center gap-1 text-xs px-2 py-1 bg-green-500/10 rounded">
                                <CheckCircle className="w-3 h-3" /> Uploaded
                            </span>
                        ) : isUploading ? (
                            <span className="text-purple-400 flex items-center gap-1 text-xs px-2 py-1 bg-purple-500/10 rounded">
                                <Loader2 className="w-3 h-3 animate-spin" /> Uploading...
                            </span>
                        ) : (
                            <button
                                onClick={(e) => { e.stopPropagation(); setFile(null); }}
                                className="p-1.5 hover:bg-white/10 rounded text-gray-400 hover:text-white transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                </div>
            )}

            {file && uploadStatus !== 'success' && !isUploading && (
                <button
                    onClick={handleUpload}
                    className="mt-4 w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-all shadow-lg shadow-purple-600/20"
                >
                    Upload Document
                </button>
            )}

            {errorMessage && (
                <div className="mt-3 text-red-400 text-xs text-center border border-red-500/20 bg-red-500/10 p-2 rounded">
                    {errorMessage}
                </div>
            )}
        </div>
    );
}
