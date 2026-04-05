import React from 'react';

const SummaryCard = ({ document }) => {
  const summary = document?.analysis?.summary;
  
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-6">
      <h3 className="text-xl font-semibold text-white mb-4">Executive Summary</h3>
      <blockquote className="border-l-4 border-blue-500 pl-4 text-gray-300 italic">
        {summary || 'No summary available for this document.'}
      </blockquote>
    </div>
  );
};

export default SummaryCard;