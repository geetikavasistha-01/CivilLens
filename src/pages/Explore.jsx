import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Explore = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const navigate = useNavigate();

  const categories = ['All', 'Budget', 'Policy', 'Education', 'Infrastructure'];

  const sampleDocuments = [
    {
      id: 1,
      title: 'City Budget 2024',
      category: 'Budget',
      date: '2024-01-15',
      description: 'Comprehensive analysis of municipal spending and revenue projections for fiscal year 2024.',
    },
    {
      id: 2,
      title: 'Education Reform Act',
      category: 'Policy',
      date: '2024-02-20',
      description: 'New legislation affecting public school funding and curriculum standards statewide.',
    },
    {
      id: 3,
      title: 'Transportation Master Plan',
      category: 'Infrastructure',
      date: '2024-03-10',
      description: '10-year roadmap for public transit improvements and road infrastructure development.',
    },
    {
      id: 4,
      title: 'Environmental Protection Policy',
      category: 'Policy',
      date: '2024-01-25',
      description: 'Guidelines for sustainable development and environmental conservation initiatives.',
    },
    {
      id: 5,
      title: 'School District Funding Report',
      category: 'Education',
      date: '2024-02-15',
      description: 'Detailed analysis of public school funding allocation and budgetary requirements.',
    },
    {
      id: 6,
      title: 'Infrastructure Investment Plan',
      category: 'Infrastructure',
      date: '2024-03-05',
      description: 'Strategic plan for infrastructure development including bridges, roads, and utilities.',
    },
    {
      id: 7,
      title: 'Annual Budget Review',
      category: 'Budget',
      date: '2024-01-30',
      description: 'Year-end review of budget performance and financial planning recommendations.',
    },
    {
      id: 8,
      title: 'Higher Education Policy',
      category: 'Education',
      date: '2024-02-28',
      description: 'Policy framework for universities and higher education institutions.',
    },
    {
      id: 9,
      title: 'Public Transit Expansion',
      category: 'Infrastructure',
      date: '2024-03-15',
      description: 'Plans for expanding public transportation networks and services.',
    },
  ];

  const filteredDocuments = sampleDocuments.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || doc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Budget':
        return 'bg-blue-500';
      case 'Policy':
        return 'bg-green-500';
      case 'Education':
        return 'bg-purple-500';
      case 'Infrastructure':
        return 'bg-orange-500';
      default:
        return 'bg-gray-500';
    }
  };

  const handleViewDocument = (docId) => {
    navigate(`/dashboard?document=${docId}`);
  };

  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Explore Documents</h1>
          <p className="text-xl text-gray-300">
            Browse and discover government documents from various categories
          </p>
        </div>

        <div className="mb-8">
          <div className="max-w-2xl mx-auto mb-6">
            <input
              type="text"
              placeholder="Search documents..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-6 py-3 bg-slate-800 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDocuments.map((doc) => (
            <div key={doc.id} className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-colors">
              <div className="flex items-start justify-between mb-4">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-white ${getCategoryColor(doc.category)}`}>
                  {doc.category}
                </span>
                <span className="text-gray-400 text-sm">
                  {new Date(doc.date).toLocaleDateString()}
                </span>
              </div>
              
              <h3 className="text-lg font-semibold text-white mb-2">{doc.title}</h3>
              <p className="text-gray-400 text-sm mb-4 line-clamp-3">{doc.description}</p>
              
              <button
                onClick={() => handleViewDocument(doc.id)}
                className="text-blue-400 hover:text-blue-300 font-medium text-sm flex items-center"
              >
                View Document →
              </button>
            </div>
          ))}
        </div>

        {filteredDocuments.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📄</div>
            <h3 className="text-xl font-semibold text-white mb-2">No documents found</h3>
            <p className="text-gray-400">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Explore;