import React, { useState, useContext, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import { PieChart, Pie, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

// Design System Colors
const COLORS = {
  primary: '#0F1F3D',
  white: '#FFFFFF',
  accent: '#2563EB',
  secondary: '#64748B',
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  chartColors: ['#2563EB', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6']
};

// Global Context
const AppContext = React.createContext();

const AppProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [selectedDocumentId, setSelectedDocumentId] = useState(null);
  const [chatHistory, setChatHistory] = useState({});
  const [searchResults, setSearchResults] = useState([]);

  return (
    <AppContext.Provider value={{
      isAuthenticated, setIsAuthenticated,
      currentUser, setCurrentUser,
      documents, setDocuments,
      selectedDocumentId, setSelectedDocumentId,
      chatHistory, setChatHistory,
      searchResults, setSearchResults
    }}>
      {children}
    </AppContext.Provider>
  );
};

const useAppContext = () => useContext(AppContext);

// Navigation Component
const Navigation = () => {
  const { isAuthenticated, setIsAuthenticated, setCurrentUser } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    navigate('/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#0f172a]/90 backdrop-blur border-b border-white/10 px-8">
      <div className="max-w-7xl mx-auto h-full flex justify-between items-center">
        <div className="flex items-center space-x-8">
          <Link to="/" className="text-2xl font-bold text-white flex items-center">
            <span className="mr-2">🔍</span>CivilLens
          </Link>
          {isAuthenticated && (
            <div className="hidden md:flex space-x-6">
              <Link to="/dashboard" className="text-gray-300 hover:text-white transition-colors">Dashboard</Link>
              <Link to="/upload" className="text-gray-300 hover:text-white transition-colors">Upload</Link>
              <Link to="/explore" className="text-gray-300 hover:text-white transition-colors">Explore</Link>
            </div>
          )}
        </div>
        <div className="flex items-center space-x-4">
          {!isAuthenticated ? (
            <>
              <Link to="/login" className="px-4 py-2 border border-white/20 text-white rounded-full hover:bg-white/10 transition-colors">Login</Link>
              <Link to="/register" className="px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors">Register</Link>
            </>
          ) : (
            <button onClick={handleLogout} className="text-gray-300 hover:text-white transition-colors">Logout</button>
          )}
        </div>
      </div>
    </nav>
  );
};

// Landing Page
const LandingPage = () => {
  const { isAuthenticated } = useAppContext();
  const navigate = useNavigate();

  const recommendedDocs = [
    { id: 1, title: "National Education Budget 2024", category: "Government Budgets", year: 2024, type: "PDF" },
    { id: 2, title: "Infrastructure Policy Report 2023", category: "Policy Documents", year: 2023, type: "PDF" },
    { id: 3, title: "Healthcare Statistics Annual Report", category: "Statistical Reports", year: 2024, type: "XLS" },
    { id: 4, title: "Environmental Protection Act Amendments", category: "Legislative Records", year: 2023, type: "PDF" },
    { id: 5, title: "Defense Spending Analysis 2024", category: "Government Budgets", year: 2024, type: "CSV" },
    { id: 6, title: "Social Services Impact Study", category: "Statistical Reports", year: 2023, type: "PDF" }
  ];

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen bg-slate-900">
      <Navigation />
      
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
        {/* Animated gradient orb background */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[600px] h-[600px] bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        </div>
        
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
            Understand <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Government Documents</span> in Seconds
          </h1>
          <p className="text-lg text-slate-400 mt-4 max-w-2xl mx-auto mb-12">
            AI-powered civic document intelligence platform that transforms complex government data into actionable insights
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="px-8 py-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors font-medium">
              Get Started
            </Link>
            <Link to="/explore" className="px-8 py-3 border border-white/20 text-white rounded-full hover:bg-white/10 transition-colors font-medium">
              Explore Documents
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all relative">
              <span className="absolute top-4 right-4 text-blue-400 font-mono text-sm">01</span>
              <div className="bg-blue-500/20 p-3 rounded-xl w-fit mb-4">
                <div className="text-2xl">📤</div>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Upload</h3>
              <p className="text-sm text-slate-400">Drag and drop your civic documents instantly</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all relative">
              <span className="absolute top-4 right-4 text-blue-400 font-mono text-sm">02</span>
              <div className="bg-green-500/20 p-3 rounded-xl w-fit mb-4">
                <div className="text-2xl">⚡</div>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Process</h3>
              <p className="text-sm text-slate-400">AI extracts key insights automatically</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all relative">
              <span className="absolute top-4 right-4 text-blue-400 font-mono text-sm">03</span>
              <div className="bg-purple-500/20 p-3 rounded-xl w-fit mb-4">
                <div className="text-2xl">📊</div>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Visualize</h3>
              <p className="text-sm text-slate-400">Interactive charts and comprehensive graphs</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all relative">
              <span className="absolute top-4 right-4 text-blue-400 font-mono text-sm">04</span>
              <div className="bg-orange-500/20 p-3 rounded-xl w-fit mb-4">
                <div className="text-2xl">💬</div>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Ask</h3>
              <p className="text-sm text-slate-400">Get instant answers from your documents</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Documents */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-8 relative inline-block">
            Recommended Documents
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500"></span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendedDocs.map(doc => (
              <div key={doc.id} className="bg-white/5 border border-white/10 rounded-xl p-5 hover:border-blue-500/50 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded-full">{doc.category}</span>
                  <span className="text-gray-500 text-xs">{doc.type}</span>
                </div>
                <h3 className="font-semibold text-white text-base mb-2">{doc.title}</h3>
                <p className="text-xs text-slate-500 mb-4">Published: {doc.year}</p>
                <button className="w-full py-2 border border-blue-500 text-blue-400 rounded-lg hover:bg-blue-500 hover:text-white transition-colors font-medium">
                  View Document →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="border-t border-white/5 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-slate-500 text-sm">© 2026 CivilLens · Built with Groq AI</p>
        </div>
      </footer>
    </div>
  );
};

// Register Page
const RegisterPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    displayName: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const { setIsAuthenticated, setCurrentUser } = useAppContext();
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    
    if (!formData.displayName) newErrors.displayName = 'Display name is required';
    
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    else if (!/[A-Z]/.test(formData.password)) newErrors.password = 'Password must contain 1 uppercase letter';
    else if (!/\d/.test(formData.password)) newErrors.password = 'Password must contain 1 digit';
    else if (!/[!@#$%^&*(),.?":{}|<>]/.test(formData.password)) newErrors.password = 'Password must contain 1 special character';
    
    if (!formData.confirmPassword) newErrors.confirmPassword = 'Please confirm password';
    else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setCurrentUser({ name: formData.displayName, email: formData.email });
      setIsAuthenticated(true);
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center">
      <Navigation />
      <div className="max-w-md w-full mx-auto mt-20 p-8 bg-white/5 border border-white/10 rounded-2xl backdrop-blur">
        <h2 className="text-3xl font-bold text-center mb-8 text-white">Create Account</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-500"
              aria-describedby={errors.email ? 'email-error' : undefined}
              placeholder="Enter your email"
            />
            {errors.email && <p id="email-error" className="mt-1 text-sm text-red-400">{errors.email}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Display Name</label>
            <input
              type="text"
              value={formData.displayName}
              onChange={(e) => setFormData({...formData, displayName: e.target.value})}
              className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-500"
              aria-describedby={errors.displayName ? 'name-error' : undefined}
              placeholder="Enter your name"
            />
            {errors.displayName && <p id="name-error" className="mt-1 text-sm text-red-400">{errors.displayName}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-500"
              aria-describedby={errors.password ? 'password-error' : undefined}
              placeholder="Enter your password"
            />
            {errors.password && <p id="password-error" className="mt-1 text-sm text-red-400">{errors.password}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Confirm Password</label>
            <input
              type="password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-500"
              aria-describedby={errors.confirmPassword ? 'confirm-error' : undefined}
              placeholder="Confirm your password"
            />
            {errors.confirmPassword && <p id="confirm-error" className="mt-1 text-sm text-red-400">{errors.confirmPassword}</p>}
          </div>
          
          <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors font-medium">
            Register
          </button>
        </form>
        <p className="mt-6 text-center text-gray-400">
          Already have an account? <Link to="/login" className="text-blue-400 hover:text-blue-300">Login</Link>
        </p>
      </div>
    </div>
  );
};

// Login Page
const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const { setIsAuthenticated, setCurrentUser } = useAppContext();
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setCurrentUser({ name: formData.email.split('@')[0], email: formData.email });
      setIsAuthenticated(true);
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center">
      <Navigation />
      <div className="max-w-md w-full mx-auto mt-20 p-8 bg-white/5 border border-white/10 rounded-2xl backdrop-blur">
        <h2 className="text-3xl font-bold text-center mb-8 text-white">Login</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-500"
              aria-describedby={errors.email ? 'email-error' : undefined}
              placeholder="Enter your email"
            />
            {errors.email && <p id="email-error" className="mt-1 text-sm text-red-400">{errors.email}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-500"
              aria-describedby={errors.password ? 'password-error' : undefined}
              placeholder="Enter your password"
            />
            {errors.password && <p id="password-error" className="mt-1 text-sm text-red-400">{errors.password}</p>}
          </div>
          
          <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors font-medium">
            Login
          </button>
        </form>
        <p className="mt-6 text-center text-gray-400">
          Don't have an account? <Link to="/register" className="text-blue-400 hover:text-blue-300">Register</Link>
        </p>
      </div>
    </div>
  );
};

// Dashboard
const Dashboard = () => {
  const { currentUser } = useAppContext();
  const [documents, setDocuments] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [question, setQuestion] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [isAsking, setIsAsking] = useState(false);
  const [stats, setStats] = useState({
    uploaded: 0,
    entities: 0,
    queries: Math.floor(Math.random() * 50) + 10,
    keyPoints: 0
  });
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const [processingStatus, setProcessingStatus] = useState({});
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  // Get the most recent completed document and fetch documents on load
  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    try {
      const docs = await fetchDocuments();
      setDocuments(docs);
      
      // Auto-select the most recent completed document
      const completedDoc = docs.find(doc => doc.status === 'COMPLETED');
      if (completedDoc && !selectedDoc) {
        setSelectedDoc(completedDoc);
      }
    } catch (error) {
      console.error('Failed to load documents:', error);
    }
  };

  // Update stats when documents change
  useEffect(() => {
    setStats({
      uploaded: documents.length,
      entities: documents.filter(d => d.status === 'COMPLETED').reduce((acc, doc) => 
        acc + (doc.analysis?.entities?.length || 0), 0),
      queries: stats.queries, // Keep existing queries count
      keyPoints: documents.filter(d => d.status === 'COMPLETED').reduce((acc, doc) => 
        acc + (doc.analysis?.keyPoints?.length || 0), 0)
    });
  }, [documents]);

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    e.target.value = ''; // reset so same file can be reselected
    handleFiles([file]); // pass to existing processing function
  };

  // Drag and drop handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = async (files) => {
    const file = files[0];
    
    // File type validation
    const allowedTypes = ['application/pdf', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'text/csv'];
    if (!allowedTypes.includes(file.type)) {
      alert('Invalid file type. Please upload PDF, XLS, XLSX, or CSV files.');
      return;
    }

    // File size validation (50MB)
    if (file.size > 50 * 1024 * 1024) {
      alert('File size exceeds 50MB limit.');
      return;
    }

    // Reset all previous analysis data immediately
    setSelectedDoc(null);
    setQuestion('');
    setChatHistory([]);
    setShowUploadModal(false);

    try {
      // Upload to backend
      const result = await uploadDocument(file);
      
      // Add to documents list
      setDocuments(prev => [result, ...prev]);
      
      // Auto-select the new document
      setSelectedDoc(result);
      
      console.log('✅ Document uploaded and processed successfully');
    } catch (error) {
      console.error('❌ Document upload failed:', error);
      alert('Failed to upload document. Please try again.');
    }
  };

  const handleAskQuestion = async () => {
    if (!question.trim() || isAsking || !selectedDoc?.id) return;
    
    const userQuestion = question.trim();
    setQuestion('');
    setIsAsking(true);
    
    // Add user question to chat immediately
    setChatHistory(prev => [...prev, { role: 'user', content: userQuestion }]);

    try {
      const response = await askQuestion(selectedDoc.id, userQuestion);
      const answer = response.answer;

      setChatHistory(prev => [...prev, { role: 'assistant', content: answer }]);
      
      // Increment queries counter
      setStats(prev => ({ ...prev, queries: prev.queries + 1 }));
    } catch (err) {
      setChatHistory(prev => [...prev, { role: 'assistant', content: 'Sorry, I could not process your question. Please try again.' }]);
    } finally {
      setIsAsking(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a]">
      <Navigation />
      <div className="flex h-screen pt-16">
        {/* Sidebar */}
        <div className="w-64 bg-[#0f172a] border-r border-white/10 flex flex-col">
          <div className="p-4 border-b border-white/10">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-medium text-slate-400 uppercase tracking-wider">My Documents</h3>
              <button
                onClick={openFilePicker}
                className="w-6 h-6 bg-blue-500 text-white rounded flex items-center justify-center hover:bg-blue-600 transition-colors"
              >
                +
              </button>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {documents.length === 0 ? (
              <p className="text-slate-500 text-sm text-center py-8">No documents yet</p>
            ) : (
              documents.map(doc => (
                <div
                  key={doc.id}
                  onClick={() => setSelectedDoc(doc)}
                  className={`p-3 rounded-lg cursor-pointer transition-all ${
                    selectedDoc?.id === doc.id 
                      ? 'bg-blue-500/10 border-l-4 border-blue-500' 
                      : 'bg-white/5 hover:bg-white/10 border-l-4 border-transparent'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-sm font-medium text-white truncate pr-2">{doc.filename}</span>
                    <span className={`text-xs px-2 py-1 rounded-full flex-shrink-0 ${
                      doc.status === 'COMPLETED' ? 'bg-green-500/20 text-green-400' :
                      doc.status === 'PROCESSING' ? 'bg-yellow-500/20 text-yellow-400' :
                      doc.status === 'QUEUED' ? 'bg-gray-500/20 text-gray-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {doc.status}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500">
                    {new Date(doc.uploadedAt).toLocaleDateString()}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {selectedDoc ? (
            <>
              {/* Stats Bar */}
              <div className="grid grid-cols-4 gap-4 p-6">
                <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">📁</span>
                  </div>
                  <div className="text-2xl font-bold text-white">{stats.uploaded}</div>
                  <div className="text-xs text-slate-400 mt-1">Documents Uploaded</div>
                </div>
                
                <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">🏷️</span>
                  </div>
                  <div className="text-2xl font-bold text-white">{stats.entities}</div>
                  <div className="text-xs text-slate-400 mt-1">Entities Extracted</div>
                </div>
                
                <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">💬</span>
                  </div>
                  <div className="text-2xl font-bold text-white">{stats.queries}</div>
                  <div className="text-xs text-slate-400 mt-1">Queries Asked</div>
                </div>
                
                <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">🔑</span>
                  </div>
                  <div className="text-2xl font-bold text-white">{stats.keyPoints}</div>
                  <div className="text-xs text-slate-400 mt-1">Key Points Found</div>
                </div>
              </div>

              {/* Document Header */}
              <div className="px-6 pb-4">
                <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h1 className="text-2xl font-bold text-white mb-2">{selectedDoc.filename}</h1>
                      <div className="flex items-center gap-3 text-sm text-slate-400">
                        <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded-full text-xs">
                          Government Document
                        </span>
                        <span>Processed {new Date(selectedDoc.uploadedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Question Input */}
                  <div className="space-y-4">
                    {/* Chat History */}
                    {chatHistory.length > 0 && (
                      <div className="max-h-80 overflow-y-auto space-y-4 pr-2">
                        {chatHistory.map((msg, i) => (
                          <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {msg.role === 'assistant' && (
                              <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center text-xs flex-shrink-0 mt-1">AI</div>
                            )}
                            <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                              msg.role === 'user'
                                ? 'bg-blue-600 text-white rounded-tr-sm'
                                : 'bg-white/10 text-slate-200 rounded-tl-sm border border-white/10'
                            }`}>
                              {msg.content}
                            </div>
                            {msg.role === 'user' && (
                              <div className="w-7 h-7 rounded-full bg-slate-600 flex items-center justify-center text-xs flex-shrink-0 mt-1">You</div>
                            )}
                          </div>
                        ))}
                        {isAsking && (
                          <div className="flex gap-3 justify-start">
                            <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center text-xs flex-shrink-0">AI</div>
                            <div className="bg-white/10 border border-white/10 px-4 py-3 rounded-2xl rounded-tl-sm">
                              <div className="flex gap-1">
                                <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}/>
                                <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}/>
                                <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}/>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                    
                    {/* Input Bar */}
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAskQuestion()}
                        placeholder="Ask a question about this document..."
                        className="flex-1 bg-slate-800/50 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                        disabled={isAsking}
                      />
                      <button 
                        onClick={handleAskQuestion} 
                        disabled={isAsking}
                        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isAsking ? 'Thinking...' : 'Send'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Summary Section */}
              {selectedDoc.analysis?.summary && (
                <div className="px-6 pb-4">
                  <div className="border-t border-white/10 pt-4">
                    <h2 className="text-lg font-semibold text-white mb-4">Executive Summary</h2>
                    <div className="border-l-4 border-blue-500 bg-blue-500/5 p-6 rounded-r-xl">
                      <p className="text-slate-200 leading-relaxed text-base">
                        {selectedDoc.analysis.summary}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Key Points */}
              {selectedDoc.analysis?.keyPoints && (
                <div className="px-6 pb-4">
                  <div className="border-t border-white/10 pt-4">
                    <h2 className="text-lg font-semibold text-white mb-4">Key Findings</h2>
                    <div className="grid grid-cols-2 gap-4">
                      {selectedDoc.analysis.keyPoints.map((point, index) => (
                        <div key={index} className="bg-white/5 border border-white/10 rounded-xl p-4 hover:border-blue-500/40 transition-all">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">
                              {String(index + 1).padStart(2, '0')}
                            </div>
                            <p className="text-slate-300 text-sm leading-relaxed">{point}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Charts Row */}
              <div className="px-6 pb-6 flex-1">
                <div className="grid grid-cols-2 gap-6 h-full">
                  {/* Bar Chart */}
                  {selectedDoc.analysis?.chartData?.labels && (
                    <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                      <h3 className="text-lg font-semibold text-white mb-4">Budget Allocation</h3>
                      <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={selectedDoc.analysis.chartData.labels.map((label, i) => ({
                          name: label,
                          value: selectedDoc.analysis.chartData.values[i] || 0
                        }))}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontalOnly />
                          <XAxis dataKey="name" stroke="#475569" tick={{ fontSize: 11 }} />
                          <YAxis stroke="#475569" tick={{ fontSize: 11 }} />
                          <Tooltip 
                            contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px' }}
                            itemStyle={{ color: '#e2e8f0' }}
                          />
                          <Bar dataKey="value" fill="url(#colorGradient)" radius={[4, 4, 0, 0]} />
                          <defs>
                            <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#3b82f6" />
                              <stop offset="100%" stopColor="#6366f1" />
                            </linearGradient>
                          </defs>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  )}

                  {/* Pie Chart */}
                  {selectedDoc.analysis?.chartData?.labels && (
                    <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                      <h3 className="text-lg font-semibold text-white mb-4">Distribution Overview</h3>
                      <ResponsiveContainer width="100%" height={280}>
                        <PieChart>
                          <Pie
                            data={selectedDoc.analysis.chartData.labels.map((label, i) => ({
                              name: label,
                              value: selectedDoc.analysis.chartData.values[i] || 0
                            }))}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={90}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {selectedDoc.analysis.chartData.labels.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={['#3b82f6', '#6366f1', '#8b5cf6', '#06b6d4', '#10b981'][index % 5]} />
                            ))}
                          </Pie>
                          <Tooltip 
                            contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px' }}
                            itemStyle={{ color: '#e2e8f0' }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="flex flex-wrap gap-3 mt-4 justify-center">
                        {selectedDoc.analysis.chartData.labels.map((label, index) => (
                          <div key={label} className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: ['#3b82f6', '#6366f1', '#8b5cf6', '#06b6d4', '#10b981'][index % 5] }} />
                            <span className="text-xs text-slate-400">{label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            /* Empty State */
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">📄</div>
                <h2 className="text-xl font-semibold text-white mb-2">Select a document to see insights</h2>
                <p className="text-slate-400 mb-6">Upload a PDF, XLS, or CSV to get started</p>
                <button
                  onClick={openFilePicker}
                  className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Upload Document
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Panel */}
        {selectedDoc && (
          <div className="w-72 bg-[#0f172a] border-l border-white/10 flex flex-col">
            {/* Entities Panel */}
            {selectedDoc.analysis?.entities && (
              <div className="p-4 border-b border-white/10">
                <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-4">Extracted Entities</h3>
                <div className="space-y-3">
                  {Object.entries(
                    selectedDoc.analysis.entities.reduce((acc, entity) => {
                      if (!acc[entity.type]) acc[entity.type] = [];
                      acc[entity.type].push(entity.name);
                      return acc;
                    }, {})
                  ).map(([type, names]) => (
                    <div key={type}>
                      <div className={`inline-block px-2 py-1 rounded text-xs font-medium mb-2 ${
                        type === 'ORGANIZATION' ? 'bg-blue-500/20 text-blue-400' :
                        type === 'PERSON' ? 'bg-green-500/20 text-green-400' :
                        type === 'LOCATION' ? 'bg-orange-500/20 text-orange-400' :
                        type === 'MONEY' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-purple-500/20 text-purple-400'
                      }`}>
                        {type}
                      </div>
                      <div className="flex flex-wrap gap-1 ml-2">
                        {names.map(name => (
                          <span key={name} className="bg-slate-800 text-slate-300 text-xs px-2 py-1 rounded">
                            {name}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept=".pdf,.xls,.xlsx,.csv"
        className="hidden"
      />

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-slate-800 border border-white/10 rounded-2xl p-8 max-w-lg w-full mx-4">
            <h2 className="text-2xl font-bold text-white mb-6">Upload Document</h2>
            
            <div
              className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                dragActive 
                  ? 'border-blue-500 bg-blue-500/10' 
                  : 'border-white/20 bg-white/5 hover:border-white/40'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <div className="text-4xl mb-4">📁</div>
              <p className="text-white font-medium mb-2">
                {dragActive ? 'Drop your document here' : 'Drag & drop your document here'}
              </p>
              <p className="text-slate-400 text-sm mb-4">or</p>
              <input
                type="file"
                id="file-upload"
                className="hidden"
                onChange={handleFileInput}
                accept=".pdf,.xls,.xlsx,.csv"
              />
              <label
                htmlFor="file-upload"
                className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors cursor-pointer inline-block"
              >
                Browse Files
              </label>
              <p className="text-slate-500 text-xs mt-4">
                Supported formats: PDF, XLS, XLSX, CSV (Max 50MB)
              </p>
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={() => setShowUploadModal(false)}
                className="bg-slate-600 text-white px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const API = 'http://localhost:8000/api';

// Backend API functions
const uploadDocument = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const res = await fetch(`${API}/documents/upload`, { method: 'POST', body: formData });
  return res.json(); // returns { id, filename, status, analysis }
};

const fetchDocuments = async () => {
  const res = await fetch(`${API}/documents/`);
  return res.json();
};

const askQuestion = async (documentId, question) => {
  const res = await fetch(`${API}/query/ask`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ document_id: documentId, question })
  });
  return res.json(); // returns { answer }
};

// PDF Text Extraction Helper (kept for compatibility, but not used with backend)
const extractPDFText = async (file) => {
  try {
    console.log('📄 Starting PDF text extraction for:', file.name);
    
    if (file.type !== 'application/pdf') {
      console.log('📄 Not a PDF, returning placeholder text');
      return `This is a ${file.type} file named "${file.name}". In a real implementation, this would be processed with appropriate text extraction methods. For demonstration, here's some sample civic document content about budget allocations and government programs.`;
    }
    
    // For browser-based PDF parsing, we'd typically use pdfjs-dist
    // Since pdf-parse is Node.js only, we'll simulate with a timeout
    console.log('⏳ Simulating PDF text extraction...');
    
    return new Promise((resolve) => {
      setTimeout(() => {
        const sampleText = `
NATIONAL EDUCATION BUDGET 2024
FISCAL YEAR ANALYSIS AND ALLOCATION

EXECUTIVE SUMMARY:
The Department of Education has been allocated $45.2 billion for the 2024 fiscal year, representing a 12% increase from the previous year. This budget focuses on three key areas: K-12 education, higher education, and workforce development.

KEY ALLOCATIONS:
- K-12 Programs: $22.5 billion
- Higher Education: $15.8 billion  
- Workforce Development: $4.2 billion
- Administrative Costs: $2.7 billion

MAJOR INITIATIVES:
1. Digital Learning Infrastructure - $3.5 billion
2. Teacher Training Programs - $1.8 billion
3. Student Aid Expansion - $2.2 billion
4. STEM Education Grants - $1.2 billion
5. School Modernization - $4.1 billion

DEPARTMENT OF EDUCATION
Dr. Sarah Johnson, Secretary
Budget Office: (202) 401-1000
www.ed.gov/budget2024

Timeline:
- Q1 2024: Initial funding release
- Q2 2024: Program implementation begins
- Q3 2024: Mid-year review
- Q4 2024: Annual assessment
        `;
        console.log('✅ PDF text extraction completed');
        resolve(sampleText);
      }, 2000);
    });
  } catch (error) {
    console.error('❌ PDF text extraction failed:', error);
    return null;
  }
};

// Upload Page
const UploadPage = () => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const [errors, setErrors] = useState({});
  const [processingStatus, setProcessingStatus] = useState({});
  const [currentResult, setCurrentResult] = useState(null);
  const { documents, setDocuments } = useAppContext();
  const navigate = useNavigate();

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const processDocument = async (file, docId) => {
    try {
      console.log('🔄 Starting document processing for:', file.name);
      setProcessingStatus(prev => ({...prev, [docId]: 'extracting'}));
      
      // Step 1: Extract text from PDF
      const extractedText = await extractPDFText(file);
      
      if (!extractedText) {
        console.error('❌ Text extraction failed');
        setDocuments(prev => prev.map(doc => 
          doc.id === docId ? {...doc, status: 'FAILED', error: 'Text extraction failed'} : doc
        ));
        return;
      }
      
      console.log('✅ Text extraction successful, length:', extractedText.length);
      setProcessingStatus(prev => ({...prev, [docId]: 'analyzing'}));
      
      // Step 2: Send to Groq API for analysis
      const analysisResult = await callGroqAPI(extractedText);
      
      if (!analysisResult) {
        console.error('❌ Groq analysis failed');
        setDocuments(prev => prev.map(doc => 
          doc.id === docId ? {...doc, status: 'FAILED', error: 'AI analysis failed'} : doc
        ));
        return;
      }
      
      console.log('✅ Groq analysis completed');
      console.log('Analysis result:', analysisResult);
      setProcessingStatus(prev => ({...prev, [docId]: 'saving'}));
      
      // Step 3: Save enriched data to document
      setDocuments(prev => prev.map(doc => 
        doc.id === docId ? {
          ...doc, 
          status: 'COMPLETED',
          processedData: analysisResult,
          extractedText: extractedText.slice(0, 1000) // Store preview
        } : doc
      ));
      
      // Step 4: Store result for immediate display
      setCurrentResult(analysisResult);
      
      console.log('✅ Document processing pipeline completed successfully');
      setProcessingStatus(prev => ({...prev, [docId]: 'completed'}));
      
    } catch (error) {
      console.error('❌ Document processing failed:', error);
      setDocuments(prev => prev.map(doc => 
        doc.id === docId ? {...doc, status: 'FAILED', error: error.message} : doc
      ));
      setProcessingStatus(prev => ({...prev, [docId]: 'failed'}));
    }
  };

  const handleFiles = (files) => {
    const file = files[0];
    const newErrors = {};

    // File type validation
    const allowedTypes = ['application/pdf', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'text/csv'];
    if (!allowedTypes.includes(file.type)) {
      newErrors.fileType = 'Invalid file type. Please upload PDF, XLS, XLSX, or CSV files.';
      setErrors(newErrors);
      return;
    }

    // File size validation (50MB)
    if (file.size > 50 * 1024 * 1024) {
      newErrors.fileSize = 'File size exceeds 50MB limit.';
      setErrors(newErrors);
      return;
    }

    setErrors({});

    // Create document entry
    const docId = Date.now();
    const newDoc = {
      id: docId,
      name: file.name,
      type: file.type,
      status: 'QUEUED',
      uploadedAt: new Date().toISOString()
    };

    setDocuments(prev => [...prev, newDoc]);

    // Simulate upload progress
    let progress = 0;
    const uploadInterval = setInterval(() => {
      progress += 10;
      setUploadProgress(prev => ({...prev, [docId]: progress}));
      
      if (progress >= 100) {
        clearInterval(uploadInterval);
        
        // Start actual processing
        setTimeout(() => {
          processDocument(file, docId);
        }, 500);
      }
    }, 200);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="max-w-4xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-8">Upload Documents</h1>
        
        <div
          className={`border-2 border-dashed rounded-lg p-12 text-center ${
            dragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="text-gray-600 mb-4">
            <div className="text-4xl mb-4">📁</div>
            <p className="text-lg mb-2">Drag and drop your documents here</p>
            <p className="text-sm">or</p>
          </div>
          <input
            type="file"
            id="file-input"
            className="hidden"
            accept=".pdf,.xls,.xlsx,.csv"
            onChange={handleFileInput}
          />
          <label
            htmlFor="file-input"
            className="bg-blue-600 text-white px-6 py-2 rounded cursor-pointer hover:bg-blue-700"
          >
            Browse Files
          </label>
          <p className="text-sm text-gray-500 mt-4">
            Supported formats: PDF, XLS, XLSX, CSV (Max 50MB)
          </p>
        </div>

        {errors.fileType && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded text-red-700">
            {errors.fileType}
          </div>
        )}
        
        {errors.fileSize && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded text-red-700">
            {errors.fileSize}
          </div>
        )}

        {/* Upload Progress */}
        {Object.keys(uploadProgress).length > 0 && (
          <div className="mt-8 space-y-4">
            <h3 className="font-semibold text-lg text-white">Upload & Processing Progress</h3>
            {documents.map(doc => (
              (uploadProgress[doc.id] !== undefined || processingStatus[doc.id]) && (
                <div key={doc.id} className="bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-white">{doc.name}</span>
                    <div className="flex items-center space-x-2">
                      {processingStatus[doc.id] && (
                        <span className="text-xs px-2 py-1 bg-blue-500/20 text-blue-400 rounded-full">
                          {processingStatus[doc.id]}
                        </span>
                      )}
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        doc.status === 'COMPLETED' ? 'bg-green-500/20 text-green-400' :
                        doc.status === 'PROCESSING' ? 'bg-yellow-500/20 text-yellow-400' :
                        doc.status === 'QUEUED' ? 'bg-gray-500/20 text-gray-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {doc.status}
                      </span>
                    </div>
                  </div>
                  {uploadProgress[doc.id] !== undefined && (
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${uploadProgress[doc.id]}%` }}
                      />
                    </div>
                  )}
                  {doc.error && (
                    <div className="mt-2 text-sm text-red-400">
                      Error: {doc.error}
                    </div>
                  )}
                </div>
              )
            ))}
          </div>
        )}

        {/* Analysis Results */}
        {currentResult && (
          <div id="results" className="mt-12 space-y-6">
            <h2 className="text-2xl font-bold text-white mb-6">🎉 Analysis Complete</h2>
            
            {/* Summary */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur">
              <h3 className="text-lg font-bold text-white mb-3">📄 Summary</h3>
              <p className="text-slate-300 leading-relaxed">{currentResult.summary}</p>
            </div>

            {/* Key Points */}
            {currentResult.keyPoints && (
              <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur">
                <h3 className="text-lg font-bold text-white mb-3">🔑 Key Points</h3>
                <ul className="space-y-2">
                  {currentResult.keyPoints.map((point, i) => (
                    <li key={i} className="flex gap-3 text-slate-300">
                      <span className="text-blue-400 mt-1">▸</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Entities */}
            {currentResult.entities && (
              <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur">
                <h3 className="text-lg font-bold text-white mb-3">🏷️ Entities</h3>
                <div className="flex flex-wrap gap-2">
                  {currentResult.entities.map((entity, i) => (
                    <span key={i} className="bg-blue-500/20 text-blue-300 text-xs px-3 py-1 rounded-full border border-blue-500/30">
                      {entity.name} · {entity.type}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Chart */}
            {currentResult.chartData && currentResult.chartData.labels && (
              <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur">
                <h3 className="text-lg font-bold text-white mb-3">📊 Data Visualization</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={currentResult.chartData.labels.map((label, i) => ({
                    name: label,
                    value: currentResult.chartData.values[i] || 0
                  }))}>
                    <XAxis dataKey="name" stroke="#94a3b8" tick={{ fontSize: 12 }} />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px' }} />
                    <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}

            <div className="flex gap-4">
              <button
                onClick={() => navigate('/dashboard')}
                className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                View in Dashboard
              </button>
              <button
                onClick={() => setCurrentResult(null)}
                className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Upload Another Document
              </button>
            </div>
          </div>
        )}

        <div className="mt-8">
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-gray-600 text-white px-6 py-2 rounded hover:bg-gray-700"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

// Groq API Helper
const callGroqAPI = async (documentText) => {
  try {
    console.log('🔍 Starting Groq API call...');
    console.log('API key present:', !!import.meta.env.VITE_GROQ_API_KEY);
    console.log('API key prefix:', import.meta.env.VITE_GROQ_API_KEY?.slice(0, 8));
    console.log('📄 Document text length:', documentText?.length || 0);
    
    if (!documentText || documentText.trim().length === 0) {
      console.error('❌ No text content to process');
      throw new Error('No text extracted from document');
    }

    const requestBody = {
      // Check Groq documentation for latest supported models: https://console.groq.com/docs/models
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content: 'You are a civic document analyst. Return ONLY a valid JSON object — no markdown, no code fences, no explanation. Structure: {"summary":"...","keyPoints":["..."],"entities":[{"name":"...","type":"..."}],"chartData":{"labels":["..."],"values":[0]}}'
        },
        {
          role: 'user',
          content: `Analyze this document text and return JSON:\n\n${documentText.slice(0, 4000)}` 
        }
      ],
      temperature: 0.3,
      max_tokens: 1000,
    };

    console.log('Sending to Groq:', JSON.stringify(requestBody, null, 2));

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errBody = await response.json();
      console.error('Groq error body FULL:', JSON.stringify(errBody, null, 2));
      console.error('❌ Groq API error:', response.status, response.statusText);
      throw new Error(`Groq API error: ${response.status}`);
    }

    const data = await response.json();
    console.log('✅ Groq API response received');
    
    const raw = data.choices[0].message.content;
    
    try {
      return JSON.parse(raw);
    } catch {
      // Strip markdown fences if model added them anyway
      const cleaned = raw.replace(/```json|```/g, '').trim();
      return JSON.parse(cleaned);
    }
  } catch (error) {
    console.error('❌ Groq API call failed:', error);
    return null;
  }
};

// Document Explorer
const DocumentExplorer = () => {
  const { documents, selectedDocumentId, setSelectedDocumentId } = useAppContext();
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('summary');
  const [chartData, setChartData] = useState(null);
  const [entities, setEntities] = useState([]);
  const [knowledgeGraph, setKnowledgeGraph] = useState(null);
  const [chartType, setChartType] = useState('pie');
  const [selectedNode, setSelectedNode] = useState(null);

  const document = documents.find(doc => doc.id === parseInt(id));

  useEffect(() => {
    if (id) {
      setSelectedDocumentId(parseInt(id));
      loadDocumentData();
    }
  }, [id, setSelectedDocumentId]);

  const loadDocumentData = () => {
    if (!document || !document.processedData) {
      console.log('❌ No processed data available for document');
      return;
    }

    console.log('📊 Loading processed data for document:', document.name);
    const processedData = document.processedData;

    // Set chart data from Groq response
    if (processedData.chartData) {
      setChartData({
        pie: processedData.chartData.budgetAllocation || [],
        bar: processedData.chartData.budgetAllocation || [],
        line: processedData.chartData.timeline || []
      });
    }

    // Set entities from Groq response
    if (processedData.entities) {
      setEntities(processedData.entities);
    }

    // Create knowledge graph from entities
    if (processedData.entities) {
      const nodes = processedData.entities.slice(0, 6).map((entity, index) => ({
        id: index + 1,
        label: entity.name,
        type: entity.type.toLowerCase(),
        x: 200 + (index % 3) * 150,
        y: 100 + Math.floor(index / 3) * 150
      }));

      const edges = [];
      for (let i = 0; i < nodes.length - 1; i++) {
        edges.push({
          from: nodes[i].id,
          to: nodes[i + 1].id,
          label: 'RELATED_TO'
        });
      }

      setKnowledgeGraph({ nodes, edges });
    }
  };

  if (!document) {
    return <div>Document not found</div>;
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <Navigation />
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-slate-800/50 border-r border-white/10 min-h-screen p-6">
          <h3 className="font-semibold text-lg mb-4 text-white">Documents</h3>
          <div className="space-y-2">
            {documents.map(doc => (
              <div
                key={doc.id}
                className={`p-3 border rounded-lg cursor-pointer transition-all ${
                  doc.id === parseInt(id) ? 'border-blue-500 bg-blue-500/10' : 'border-white/10 hover:bg-white/5'
                }`}
                onClick={() => window.location.href = `/document/${doc.id}`}
              >
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium truncate text-white">{doc.name}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    doc.status === 'COMPLETED' ? 'bg-green-500/20 text-green-400' :
                    doc.status === 'PROCESSING' ? 'bg-yellow-500/20 text-yellow-400' :
                    doc.status === 'QUEUED' ? 'bg-gray-500/20 text-gray-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {doc.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <h1 className="text-3xl font-bold mb-6 text-white">{document.name}</h1>
          
          {/* Tabs */}
          <div className="border-b border-white/10 mb-6">
            <nav className="flex space-x-8">
              {['summary', 'dashboard', 'knowledge-graph', 'entities'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab
                      ? 'border-blue-500 text-blue-400'
                      : 'border-transparent text-gray-400 hover:text-gray-300'
                  }`}
                >
                  {tab === 'summary' ? 'Summary' : 
                   tab === 'dashboard' ? 'Visual Dashboard' : 
                   tab === 'knowledge-graph' ? 'Knowledge Graph' : 'Extracted Entities'}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          {activeTab === 'summary' && document.processedData && (
            <div className="space-y-6">
              <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur p-6">
                <h3 className="text-xl font-semibold mb-4 text-white">Document Summary</h3>
                <p className="text-gray-300 leading-relaxed">{document.processedData.summary}</p>
              </div>
              
              {document.processedData.keyPoints && (
                <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur p-6">
                  <h3 className="text-xl font-semibold mb-4 text-white">Key Points</h3>
                  <ul className="space-y-3">
                    {document.processedData.keyPoints.map((point, index) => (
                      <li key={index} className="flex items-start">
                        <span className="inline-block w-6 h-6 bg-blue-500 text-white text-sm rounded-full text-center mr-3 flex-shrink-0">
                          {index + 1}
                        </span>
                        <span className="text-gray-300">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {activeTab === 'dashboard' && chartData && (
            <div className="space-y-8">
              {/* Budget Allocation Chart */}
              <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-lg text-white">Budget Allocation</h3>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setChartType('pie')}
                      className={`px-3 py-1 rounded transition-colors ${
                        chartType === 'pie' ? 'bg-blue-500 text-white' : 'bg-gray-600 text-gray-300'
                      }`}
                    >
                      Pie
                    </button>
                    <button
                      onClick={() => setChartType('bar')}
                      className={`px-3 py-1 rounded transition-colors ${
                        chartType === 'bar' ? 'bg-blue-500 text-white' : 'bg-gray-600 text-gray-300'
                      }`}
                    >
                      Bar
                    </button>
                  </div>
                </div>
                {chartData.pie.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    {chartType === 'pie' ? (
                      <PieChart>
                        <Pie
                          data={chartData.pie}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ category, percent }) => `${category} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="amount"
                        >
                          {chartData.pie.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color || '#2563EB'} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => `$${(value / 1000000).toFixed(1)}M`} />
                      </PieChart>
                    ) : (
                      <BarChart data={chartData.bar}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="category" stroke="#9CA3AF" />
                        <YAxis stroke="#9CA3AF" />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
                          formatter={(value) => `$${(value / 1000000).toFixed(1)}M`}
                        />
                        <Bar dataKey="amount" fill="#2563EB" />
                      </BarChart>
                    )}
                  </ResponsiveContainer>
                ) : (
                  <div className="text-center text-gray-400 py-8">
                    No chart data available
                  </div>
                )}
                <p className="text-sm text-gray-500 mt-2">Source: {document.name}</p>
              </div>

              {/* Timeline */}
              {chartData.line.length > 0 && (
                <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur p-6">
                  <h3 className="font-semibold text-lg mb-4 text-white">Timeline</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={chartData.line}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="year" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
                      />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="event" 
                        stroke="#2563EB" 
                        strokeWidth={2}
                        dot={{ fill: '#2563EB', r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                  <p className="text-sm text-gray-500 mt-2">Source: {document.name}</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'knowledge-graph' && knowledgeGraph && (
            <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur p-6">
              <h3 className="font-semibold text-lg mb-4 text-white">Knowledge Graph</h3>
              <div className="relative">
                <svg width="100%" height="400" viewBox="0 0 600 400" className="bg-slate-800/50 rounded-lg">
                  {/* Edges */}
                  {knowledgeGraph.edges.map((edge, index) => {
                    const fromNode = knowledgeGraph.nodes.find(n => n.id === edge.from);
                    const toNode = knowledgeGraph.nodes.find(n => n.id === edge.to);
                    return (
                      <g key={index}>
                        <line
                          x1={fromNode.x}
                          y1={fromNode.y}
                          x2={toNode.x}
                          y2={toNode.y}
                          stroke="#374151"
                          strokeWidth="2"
                        />
                        <text
                          x={(fromNode.x + toNode.x) / 2}
                          y={(fromNode.y + toNode.y) / 2}
                          fill="#9CA3AF"
                          fontSize="12"
                          textAnchor="middle"
                        >
                          {edge.label}
                        </text>
                      </g>
                    );
                  })}
                  
                  {/* Nodes */}
                  {knowledgeGraph.nodes.map(node => (
                    <g key={node.id}>
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="30"
                        fill={node.type.includes('organization') ? '#2563EB' : 
                              node.type.includes('person') ? '#10B981' :
                              node.type.includes('location') ? '#F59E0B' :
                              node.type.includes('date') ? '#EF4444' :
                              node.type.includes('money') ? '#8B5CF6' : '#6B7280'}
                        className="cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={() => setSelectedNode(node)}
                      />
                      <text
                        x={node.x}
                        y={node.y + 5}
                        fill="white"
                        fontSize="12"
                        textAnchor="middle"
                        className="pointer-events-none"
                      >
                        {node.label.split(' ').slice(0, 2).join(' ')}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
              
              {selectedNode && (
                <div className="mt-4 p-4 bg-slate-800/50 border border-white/10 rounded-lg">
                  <h4 className="font-semibold mb-2 text-white">{selectedNode.label}</h4>
                  <p className="text-sm text-gray-400">Type: {selectedNode.type}</p>
                  {entities.find(e => e.name === selectedNode.label) && (
                    <p className="text-sm text-gray-400">
                      Confidence: {(entities.find(e => e.name === selectedNode.label)?.confidence * 100 || 0).toFixed(0)}%
                    </p>
                  )}
                  <button
                    onClick={() => setSelectedNode(null)}
                    className="mt-2 text-sm text-blue-400 hover:text-blue-300"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'entities' && (
            <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur overflow-hidden">
              <table className="w-full">
                <thead className="bg-slate-800/50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Entity Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Confidence</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Source</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {entities.map((entity, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{entity.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                          entity.type === 'ORGANIZATION' ? 'bg-blue-500/20 text-blue-400' :
                          entity.type === 'PERSON' ? 'bg-green-500/20 text-green-400' :
                          entity.type === 'LOCATION' ? 'bg-yellow-500/20 text-yellow-400' :
                          entity.type === 'DATE' ? 'bg-red-500/20 text-red-400' :
                          'bg-purple-500/20 text-purple-400'
                        }`}>
                          {entity.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-16 bg-gray-700 rounded-full h-2 mr-2">
                            <div
                              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${(entity.confidence || 0.8) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm text-gray-400">{((entity.confidence || 0.8) * 100).toFixed(0)}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                        {document.name}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {entities.length === 0 && (
                <div className="text-center py-12 text-gray-400">
                  No entities extracted yet
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Chat Interface
const ChatInterface = () => {
  const { documents, chatHistory, setChatHistory } = useAppContext();
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMessage = { role: 'user', content: inputMessage, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    // Mock API call for demonstration
    setTimeout(() => {
      const aiResponse = {
        role: 'assistant',
        content: "Based on the document analysis, the education budget allocation represents approximately 30% of the total budget, with significant investments in digital learning platforms and teacher training programs. The Student Aid Program specifically allocates $8.5M for financial assistance to eligible students.",
        timestamp: new Date(),
        source: {
          document: "National Education Budget 2024",
          page: 15,
          excerpt: "Student Aid Program funding increased by 12% from previous year..."
        }
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-8">Ask Questions About Your Documents</h1>
        
        <div className="bg-white rounded-lg shadow-md h-[600px] flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.length === 0 ? (
              <div className="text-center text-gray-500 mt-20">
                <div className="text-4xl mb-4">💬</div>
                <p>Ask a question about your uploaded documents</p>
              </div>
            ) : (
              messages.map((message, index) => (
                <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-lg ${message.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-900'} rounded-lg p-4`}>
                    <p>{message.content}</p>
                    {message.role === 'assistant' && message.source && (
                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <div className="bg-blue-50 p-3 rounded text-sm">
                          <p className="font-medium text-blue-800">📄 Source: {message.source.document} — Page {message.source.page}</p>
                          <p className="text-blue-700 italic">"{message.source.excerpt}"</p>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">⚠️ AI-generated content. May contain inaccuracies. Verify with source document.</p>
                        <div className="flex space-x-2 mt-2">
                          <button className="text-sm text-gray-600 hover:text-green-600">👍</button>
                          <button className="text-sm text-gray-600 hover:text-red-600">👎</button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-lg p-4">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="border-t border-gray-200 p-4">
            <div className="flex space-x-4">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask a question about your documents..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !inputMessage.trim()}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-300"
              >
                Send
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

// Search & Explore Page
const SearchExplorePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    departments: [],
    categories: [],
    yearRange: [2018, 2025],
    fileTypes: []
  });
  const [sortBy, setSortBy] = useState('relevance');

  const mockResults = [
    {
      id: 1,
      title: "National Education Budget 2024",
      excerpt: "Comprehensive allocation of funds for educational programs and initiatives across all levels...",
      category: "Government Budgets",
      department: "Department of Education",
      year: 2024,
      type: "PDF",
      relevance: 0.95
    },
    {
      id: 2,
      title: "Infrastructure Policy Report 2023",
      excerpt: "Analysis of current infrastructure needs and proposed solutions for urban development...",
      category: "Policy Documents",
      department: "Department of Transportation",
      year: 2023,
      type: "PDF",
      relevance: 0.88
    },
    {
      id: 3,
      title: "Healthcare Statistics Annual Report",
      excerpt: "Detailed statistical analysis of healthcare outcomes and patient demographics...",
      category: "Statistical Reports",
      department: "Department of Health",
      year: 2024,
      type: "XLS",
      relevance: 0.82
    },
    {
      id: 4,
      title: "Environmental Protection Act Amendments",
      excerpt: "Recent amendments to environmental legislation focusing on carbon reduction targets...",
      category: "Legislative Records",
      department: "Environmental Protection Agency",
      year: 2023,
      type: "PDF",
      relevance: 0.79
    },
    {
      id: 5,
      title: "Defense Spending Analysis 2024",
      excerpt: "Breakdown of defense budget allocation across military branches and programs...",
      category: "Government Budgets",
      department: "Department of Defense",
      year: 2024,
      type: "CSV",
      relevance: 0.75
    }
  ];

  const departments = ["Department of Education", "Department of Health", "Department of Transportation", "Department of Defense", "Environmental Protection Agency"];
  const categories = ["Government Budgets", "Policy Documents", "Statistical Reports", "Legislative Records"];
  const fileTypes = ["PDF", "XLS", "CSV"];

  const filteredResults = mockResults.filter(result => {
    const matchesSearch = !searchQuery || 
      result.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      result.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDepartment = filters.departments.length === 0 || filters.departments.includes(result.department);
    const matchesCategory = filters.categories.length === 0 || filters.categories.includes(result.category);
    const matchesYear = result.year >= filters.yearRange[0] && result.year <= filters.yearRange[1];
    const matchesFileType = filters.fileTypes.length === 0 || filters.fileTypes.includes(result.type);
    
    return matchesSearch && matchesDepartment && matchesCategory && matchesYear && matchesFileType;
  }).sort((a, b) => {
    if (sortBy === 'relevance') return b.relevance - a.relevance;
    if (sortBy === 'date') return b.year - a.year;
    return 0;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-8">Search & Explore Documents</h1>
        
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search documents..."
              className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="absolute left-4 top-3.5 text-gray-400">
              🔍
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <div className="w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="font-semibold text-lg mb-4">Filters</h3>
              
              {/* Department Filter */}
              <div className="mb-6">
                <h4 className="font-medium mb-2">Department</h4>
                <div className="space-y-2">
                  {departments.map(dept => (
                    <label key={dept} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={filters.departments.includes(dept)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setFilters(prev => ({...prev, departments: [...prev.departments, dept]}));
                          } else {
                            setFilters(prev => ({...prev, departments: prev.departments.filter(d => d !== dept)}));
                          }
                        }}
                        className="mr-2"
                      />
                      <span className="text-sm">{dept}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h4 className="font-medium mb-2">Category</h4>
                <div className="space-y-2">
                  {categories.map(category => (
                    <label key={category} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={filters.categories.includes(category)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setFilters(prev => ({...prev, categories: [...prev.categories, category]}));
                          } else {
                            setFilters(prev => ({...prev, categories: prev.categories.filter(c => c !== category)}));
                          }
                        }}
                        className="mr-2"
                      />
                      <span className="text-sm">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Year Range */}
              <div className="mb-6">
                <h4 className="font-medium mb-2">Year Range</h4>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="2018"
                    max="2025"
                    value={filters.yearRange[1]}
                    onChange={(e) => setFilters(prev => ({...prev, yearRange: [prev.yearRange[0], parseInt(e.target.value)]}))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>{filters.yearRange[0]}</span>
                    <span>{filters.yearRange[1]}</span>
                  </div>
                </div>
              </div>

              {/* File Type */}
              <div className="mb-6">
                <h4 className="font-medium mb-2">File Type</h4>
                <div className="space-y-2">
                  {fileTypes.map(type => (
                    <label key={type} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={filters.fileTypes.includes(type)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setFilters(prev => ({...prev, fileTypes: [...prev.fileTypes, type]}));
                          } else {
                            setFilters(prev => ({...prev, fileTypes: prev.fileTypes.filter(t => t !== type)}));
                          }
                        }}
                        className="mr-2"
                      />
                      <span className="text-sm">{type}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="flex-1">
            {/* Sort Toggle */}
            <div className="flex justify-between items-center mb-4">
              <p className="text-gray-600">{filteredResults.length} results found</p>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 rounded px-3 py-1 text-sm"
                >
                  <option value="relevance">Relevance</option>
                  <option value="date">Date</option>
                </select>
              </div>
            </div>

            {/* Results List */}
            <div className="space-y-4">
              {filteredResults.map(result => (
                <div key={result.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-semibold">{result.title}</h3>
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">{result.category}</span>
                  </div>
                  <p className="text-gray-600 mb-3">
                    {searchQuery && (
                      <span dangerouslySetInnerHTML={{
                        __html: result.excerpt.replace(
                          new RegExp(searchQuery, 'gi'),
                          match => `<mark class="bg-yellow-200">${match}</mark>`
                        )
                      }} />
                    )}
                    {!searchQuery && result.excerpt}
                  </p>
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>{result.department} • {result.year} • {result.type}</span>
                    <button className="text-blue-600 hover:text-blue-800 font-medium">View Document →</button>
                  </div>
                </div>
              ))}
            </div>

            {filteredResults.length === 0 && (
              <div className="text-center py-12">
                <div className="text-4xl mb-4">🔍</div>
                <h3 className="text-lg font-semibold mb-2">No results found</h3>
                <p className="text-gray-600">Try adjusting your search terms or filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App Component
const CivilLensApp = () => {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/document/:id" element={<DocumentExplorer />} />
          <Route path="/chat" element={<ChatInterface />} />
          <Route path="/explore" element={<SearchExplorePage />} />
        </Routes>
      </Router>
    </AppProvider>
  );
};

export default CivilLensApp;
