import React, { useState } from 'react';
import DocumentCard from './DocumentCard';

const Sidebar = ({ documents = [], selectedId, onSelect, onUploadClick, onDelete, formatDate }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className={`bg-slate-800 border-r border-white/10 h-full overflow-hidden flex flex-col transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-80'}`}>
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center justify-between">
          {!isCollapsed && <h3 className="text-white font-semibold">MY DOCUMENTS</h3>}
          <div className="flex items-center space-x-2">
            <button
              onClick={onUploadClick}
              className="bg-blue-600 hover:bg-blue-700 text-white w-8 h-8 rounded-lg flex items-center justify-center text-lg font-bold"
              title="Upload Document"
            >
              +
            </button>
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="text-gray-400 hover:text-white w-8 h-8 rounded-lg flex items-center justify-center"
              title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            >
              {isCollapsed ? '→' : '←'}
            </button>
          </div>
        </div>
      </div>
      
      {!isCollapsed && (
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {documents.map((doc) => (
            <DocumentCard
              key={doc.id}
              document={doc}
              isSelected={selectedId === doc.id}
              onClick={() => onSelect(doc)}
              onDelete={onDelete}
              formatDate={formatDate}
            />
          ))}
          
          {documents.length === 0 && (
            <div className="text-center py-8">
              <div className="text-4xl mb-4">📄</div>
              <p className="text-gray-400 text-sm">No documents yet</p>
              <p className="text-gray-500 text-xs mt-2">Upload your first document to get started</p>
            </div>
          )}
        </div>
      )}

      {isCollapsed && (
        <div className="flex-1 flex flex-col items-center py-4 space-y-2">
          {documents.slice(0, 5).map((doc) => (
            <button
              key={doc.id}
              onClick={() => onSelect(doc)}
              className={`w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold transition-colors ${
                selectedId === doc.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white/10 text-gray-400 hover:bg-white/20'
              }`}
              title={doc.filename}
            >
              {doc.filename.charAt(0).toUpperCase()}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Sidebar;