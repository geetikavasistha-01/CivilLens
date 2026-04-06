import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import FileUploader from '../components/FileUploader';
import { uploadDocument } from '../services/api';

const Upload = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const navigate = useNavigate();

  const handleFileSelect = async (file) => {
    if (file.size > 50 * 1024 * 1024) {
      alert('File size must be less than 50MB');
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    const progressInterval = setInterval(() => {
      setUploadProgress(prev => Math.min(prev + 10, 90));
    }, 200);

    try {
      const result = await uploadDocument(file);
      console.log('Upload result:', result);
      
      // Check if upload was successful
      if (result && result.documents && Array.isArray(result.documents) && result.documents.length > 0) {
        setUploadProgress(100);
        setTimeout(() => {
          navigate('/dashboard');
        }, 1000);
      } else if (result && result.errors && Array.isArray(result.errors) && result.errors.length > 0) {
        alert('Upload failed: ' + result.errors.map(e => e.error).join(', '));
      } else {
        alert('Upload failed: No documents were processed');
      }
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Upload failed: ' + (error.message || 'Please try again.'));
    } finally {
      clearInterval(progressInterval);
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Upload Documents</h1>
          <p className="text-xl text-gray-300">
            Upload government documents to analyze and extract insights
          </p>
        </div>

        {isUploading ? (
          <div className="bg-white/5 border border-white/10 rounded-xl p-12 text-center">
            <div className="mb-6">
              <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
            </div>
            <h3 className="text-xl font-semibold text-white mb-4">Uploading Document</h3>
            <div className="w-full bg-slate-700 rounded-full h-3 mb-4">
              <div
                className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
            <p className="text-gray-400">{uploadProgress}% Complete</p>
            {uploadProgress === 100 && (
              <p className="text-green-400 mt-4">Upload complete! Redirecting to dashboard...</p>
            )}
          </div>
        ) : (
          <FileUploader onFileSelect={handleFileSelect} />
        )}

        <div className="mt-8 bg-white/5 border border-white/10 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Supported File Formats</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">📄</span>
              <div>
                <p className="text-white font-medium">PDF Documents</p>
                <p className="text-gray-400 text-sm">Portable Document Format</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-2xl">📊</span>
              <div>
                <p className="text-white font-medium">Excel Files</p>
                <p className="text-gray-400 text-sm">XLS and XLSX formats</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-2xl">📈</span>
              <div>
                <p className="text-white font-medium">CSV Files</p>
                <p className="text-gray-400 text-sm">Comma-separated values</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-2xl">💾</span>
              <div>
                <p className="text-white font-medium">Max File Size</p>
                <p className="text-gray-400 text-sm">Up to 50MB per file</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Upload;