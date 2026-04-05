import React from 'react';

const EmptyState = ({ onUploadClick }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center py-16">
      <div className="text-6xl mb-6">📄</div>
      <h3 className="text-xl font-semibold text-white mb-2">Select a document to see insights</h3>
      <p className="text-gray-400 mb-6">Choose a document from the sidebar to view its analysis and ask questions.</p>
      <button
        onClick={onUploadClick}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium"
      >
        Upload Document
      </button>
    </div>
  );
};

export default EmptyState;