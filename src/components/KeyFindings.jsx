import React from 'react';

const KeyFindings = ({ document }) => {
  const points = document?.analysis?.keyPoints || [];

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-6">
      <h3 className="text-xl font-semibold text-white mb-4">Key Findings</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {points.map((point, index) => (
          <div key={index} className="bg-white/5 rounded-lg p-4 border border-white/10">
            <div className="flex items-start space-x-3">
              <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">
                {index + 1}
              </span>
              <p className="text-gray-300 text-sm">{point}</p>
            </div>
          </div>
        ))}
      </div>
      {points.length === 0 && (
        <p className="text-gray-400 text-center py-8">No key findings available for this document.</p>
      )}
    </div>
  );
};

export default KeyFindings;