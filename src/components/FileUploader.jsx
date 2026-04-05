import React, { useState, useCallback } from 'react';

const FileUploader = ({ onFileSelect }) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragEnter = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      onFileSelect(files[0]);
    }
  }, [onFileSelect]);

  const handleFileSelect = useCallback((e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      onFileSelect(files[0]);
    }
  }, [onFileSelect]);

  return (
    <div
      className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
        isDragOver
          ? 'border-blue-500 bg-blue-500/10'
          : 'border-gray-600 hover:border-gray-500'
      }`}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="text-4xl mb-4">📁</div>
      <p className="text-white font-medium mb-2">
        {isDragOver ? 'Drop your file here' : 'Drag and drop your file here'}
      </p>
      <p className="text-gray-400 mb-4">or</p>
      <label className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium cursor-pointer inline-block">
        Browse Files
        <input
          type="file"
          className="hidden"
          accept=".pdf,.xls,.xlsx,.csv"
          onChange={handleFileSelect}
        />
      </label>
      <p className="text-gray-400 text-sm mt-4">
        Supported formats: PDF, XLS, XLSX, CSV (Max 50MB)
      </p>
    </div>
  );
};

export default FileUploader;