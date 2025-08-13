'use client';

import { useState, useCallback } from 'react';
import { Card, CardContent } from './ui/Card';

interface FileUploadProps {
  onFileUploaded: (data: { data: unknown }) => void;
  className?: string;
}

export function FileUpload({ onFileUploaded, className = '' }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);

  const handleFileUpload = useCallback(async (file: File) => {
    setIsUploading(true);
    setUploadStatus(null);

    // Validate file type
    const allowedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain'
    ];
    
    if (!allowedTypes.includes(file.type)) {
      setUploadStatus('Please upload a PDF, DOCX, or TXT file');
      setIsUploading(false);
      return;
    }

    // Validate file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
      setUploadStatus('File size must be less than 10MB');
      setIsUploading(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/parse-resume', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to parse resume');
      }

      const data = await response.json();
      onFileUploaded(data);
      setUploadStatus('Resume parsed successfully!');
    } catch (error) {
      console.error('Upload error:', error);
      setUploadStatus('Failed to parse resume. Please try again.');
    } finally {
      setIsUploading(false);
    }
  }, [onFileUploaded]);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  }, [handleFileUpload]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  return (
    <Card className={`${className} bg-white`}>
      <CardContent className="p-6">
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragging
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-300 hover:border-gray-400'
          }`}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <div className="space-y-4">
            <div className="text-4xl">📄</div>
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Upload your existing resume
              </h3>
              <p className="text-gray-600 mb-4">
                Drag and drop your resume here, or click to browse
              </p>
              <p className="text-sm text-gray-500 mb-4">
                Supports PDF, DOCX, and TXT files (max 10MB)
              </p>
            </div>
            
            <div className="space-y-2">
              <input
                type="file"
                accept=".pdf,.docx,.txt"
                onChange={handleFileInput}
                className="hidden"
                id="file-upload"
                disabled={isUploading}
              />
              <label htmlFor="file-upload" className="inline-block">
                <span className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium cursor-pointer hover:bg-blue-700 transition-colors disabled:opacity-50">
                  {isUploading ? 'Parsing...' : 'Choose File'}
                </span>
              </label>
              
              {uploadStatus && (
                <p className={`text-sm ${
                  uploadStatus.includes('successfully') 
                    ? 'text-green-600' 
                    : 'text-red-600'
                }`}>
                  {uploadStatus}
                </p>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}