import React from 'react';

const EntitiesPanel = ({ document }) => {
  const entities = document?.analysis?.entities || [];

  // Group entities by type (entities come as [{name, type}, ...])
  const groupedEntities = entities.reduce((acc, entity) => {
    if (!entity || !entity.name || !entity.type) return acc;
    const type = entity.type.toUpperCase();
    if (!acc[type]) acc[type] = [];
    acc[type].push(entity.name);
    return acc;
  }, {});

  const getEntityColor = (type) => {
    switch (type) {
      case 'ORG':
      case 'ORGANIZATION':
        return 'bg-blue-500';
      case 'PERSON':
      case 'PEOPLE':
        return 'bg-green-500';
      case 'LOCATION':
      case 'LOC':
      case 'GPE':
        return 'bg-orange-500';
      case 'MONEY':
      case 'CURRENCY':
      case 'FINANCE':
        return 'bg-yellow-500';
      case 'DATE':
      case 'TIME':
        return 'bg-purple-500';
      case 'POLICY':
        return 'bg-pink-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getTypeLabel = (type) => {
    const labels = {
      'ORG': 'Organizations',
      'ORGANIZATION': 'Organizations',
      'PERSON': 'People',
      'PEOPLE': 'People',
      'LOCATION': 'Locations',
      'LOC': 'Locations',
      'GPE': 'Locations',
      'MONEY': 'Financial',
      'CURRENCY': 'Financial',
      'DATE': 'Dates',
      'TIME': 'Dates',
      'POLICY': 'Policies',
      'DEFAULT': 'Other'
    };
    return labels[type] || 'Other';
  };

  const hasEntities = Object.keys(groupedEntities).length > 0;

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-6">
      <h3 className="text-lg font-semibold text-white mb-1">Extracted Entities</h3>
      <p className="text-xs text-slate-400 mb-4">Named entities identified in the document</p>
      
      {!hasEntities ? (
        <div className="flex items-center justify-center py-8 text-slate-500 text-sm">
          <svg className="w-5 h-5 mr-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          No entities found for this document.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(groupedEntities).map(([type, items]) => (
            <div key={type} className="bg-slate-800/50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <span className={`w-3 h-3 rounded-full ${getEntityColor(type)}`}></span>
                <h4 className="text-sm font-medium text-slate-300">{getTypeLabel(type)}</h4>
                <span className="text-xs text-slate-500">({items.length})</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {items.slice(0, 8).map((item, index) => (
                  <span
                    key={index}
                    className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium text-white ${getEntityColor(type)} bg-opacity-80`}
                    title={item}
                  >
                    {item.length > 25 ? item.slice(0, 22) + '...' : item}
                  </span>
                ))}
                {items.length > 8 && (
                  <span className="text-xs text-slate-500 self-center">
                    +{items.length - 8} more
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EntitiesPanel;