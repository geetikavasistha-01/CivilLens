import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Landing = () => {
  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Understand Government Documents in
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
              Seconds
            </span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            AI-powered civic document intelligence that transforms complex government documents into actionable insights
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg"
            >
              Get Started
            </Link>
            <Link
              to="/explore"
              className="border border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg"
            >
              Explore Documents
            </Link>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
              <div className="text-3xl mb-4">📤</div>
              <h3 className="text-xl font-semibold text-white mb-2">Upload</h3>
              <p className="text-gray-400">Upload your government documents in PDF, Excel, or CSV format</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
              <div className="text-3xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold text-white mb-2">Process</h3>
              <p className="text-gray-400">Our AI analyzes and extracts key information from your documents</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
              <div className="text-3xl mb-4">📊</div>
              <h3 className="text-xl font-semibold text-white mb-2">Visualize</h3>
              <p className="text-gray-400">View interactive charts and insights about your document data</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
              <div className="text-3xl mb-4">💬</div>
              <h3 className="text-xl font-semibold text-white mb-2">Ask</h3>
              <p className="text-gray-400">Chat with your documents to get answers to specific questions</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-white text-center mb-12">Recommended Documents</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
              <div className="text-sm text-blue-400 font-medium mb-2">Budget Report</div>
              <h3 className="text-lg font-semibold text-white mb-2">City Budget 2024</h3>
              <p className="text-gray-400 text-sm mb-4">Comprehensive analysis of municipal spending and revenue projections</p>
              <button className="text-blue-400 hover:text-blue-300 font-medium text-sm">
                View Document →
              </button>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
              <div className="text-sm text-green-400 font-medium mb-2">Policy Document</div>
              <h3 className="text-lg font-semibold text-white mb-2">Education Reform Act</h3>
              <p className="text-gray-400 text-sm mb-4">New legislation affecting public school funding and curriculum standards</p>
              <button className="text-blue-400 hover:text-blue-300 font-medium text-sm">
                View Document →
              </button>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
              <div className="text-sm text-orange-400 font-medium mb-2">Infrastructure</div>
              <h3 className="text-lg font-semibold text-white mb-2">Transportation Master Plan</h3>
              <p className="text-gray-400 text-sm mb-4">10-year roadmap for public transit and road improvements</p>
              <button className="text-blue-400 hover:text-blue-300 font-medium text-sm">
                View Document →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;