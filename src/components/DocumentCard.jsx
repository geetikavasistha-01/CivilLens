import React from 'react';

const DocumentCard = ({ document, isSelected, onClick, onDelete, formatDate: externalFormatDate }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'COMPLETED':
        return 'bg-green-500';
      case 'PROCESSING':
        return 'bg-yellow-500';
      case 'FAILED':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Unknown date';
    const d = new Date(dateStr);
    return isNaN(d.getTime()) ? 'Unknown date' : d.toLocaleDateString();
  };

  return (
    <div
      onClick={onClick}
      className={`p-3 rounded-lg cursor-pointer transition-all ${
        isSelected
          ? 'bg-white/10 border-l-4 border-blue-500'
          : 'bg-white/5 hover:bg-white/10 border-l-4 border-transparent'
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-white text-sm font-medium truncate">{document.filename}</p>
          <p className="text-gray-400 text-xs mt-1">
            {externalFormatDate ? externalFormatDate(document.uploadedAt || document.created_at) : formatDate(document.uploadedAt || document.created_at)}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium text-white ${getStatusColor(document.status)}`}>
            {document.status}
          </span>
          {onDelete && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(document.id);
              }}
              className="text-gray-400 hover:text-red-400 p-1"
              title="Delete document"
            >
              ×
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default DocumentCard;