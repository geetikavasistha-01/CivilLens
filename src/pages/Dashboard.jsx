import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import SummaryCard from '../components/SummaryCard';
import KeyFindings from '../components/KeyFindings';
import EntitiesPanel from '../components/EntitiesPanel';
import ChatBar from '../components/ChatBar';
import EmptyState from '../components/EmptyState';
import { fetchDocuments, uploadDocument, fetchDocument, deleteDocument } from '../services/api';

// Lazy load Plotly for performance
const Plot = lazy(() => import('react-plotly.js'));

const COLORS = ['#3b82f6', '#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];

// Format large numbers (e.g., 1900000 -> 1.9M)
const formatNumber = (num) => {
  if (num === null || num === undefined || isNaN(num)) return '0';
  const absNum = Math.abs(num);
  if (absNum >= 1e9) return (num / 1e9).toFixed(1) + 'B';
  if (absNum >= 1e6) return (num / 1e6).toFixed(1) + 'M';
  if (absNum >= 1e3) return (num / 1e3).toFixed(1) + 'K';
  return num.toLocaleString();
};

const truncateLabel = (text, maxLength = 20) => {
  if (!text) return '';
  return text.length > maxLength ? text.slice(0, maxLength - 3) + '...' : text;
};

// Common Plotly layout config
const commonLayout = {
  paper_bgcolor: 'rgba(0,0,0,0)',
  plot_bgcolor: 'rgba(0,0,0,0)',
  font: { color: '#94a3b8', family: 'Inter, sans-serif' },
  margin: { t: 40, r: 20, b: 60, l: 60 },
};

const commonConfig = { displayModeBar: true, displaylogo: false };

// Budget Allocation Chart Component
const BudgetChart = ({ data, onClick }) => {
  if (!data?.length) return null;
  
  const plotData = [{
    x: data.map(d => truncateLabel(d.category, 15)),
    y: data.map(d => d.amount),
    type: 'bar',
    marker: { 
      color: data.map((_, i) => COLORS[i % COLORS.length]),
      line: { color: '#0f172a', width: 1 }
    },
    text: data.map(d => '$' + formatNumber(d.amount)),
    textposition: 'auto',
    hovertemplate: '<b>%{x}</b><br>$%{y:,.0f}<extra></extra>',
  }];

  const layout = {
    ...commonLayout,
    xaxis: { tickangle: -45, gridcolor: '#334155' },
    yaxis: { gridcolor: '#334155', tickformat: ',.0f' },
    showlegend: false,
  };

  return (
    <div 
      className="bg-white/5 border border-white/10 rounded-xl p-6 cursor-pointer hover:bg-white/10 transition-all group"
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-base font-semibold text-white">Budget Allocation</h3>
        <span className="text-xs text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">Click to expand</span>
      </div>
      <p className="text-xs text-slate-400 mb-4">Financial distribution across categories</p>
      <Suspense fallback={<div className="h-[280px] flex items-center justify-center text-slate-500">Loading chart...</div>}>
        <Plot data={plotData} layout={{ ...layout, height: 280 }} config={commonConfig} style={{ width: '100%' }} />
      </Suspense>
    </div>
  );
};

// Distribution Pie Chart
const DistributionChart = ({ data, onClick }) => {
  if (!data?.length) return null;

  const plotData = [{
    values: data.map(d => d.value),
    labels: data.map(d => truncateLabel(d.name, 20)),
    type: 'pie',
    hole: 0.4,
    marker: { 
      colors: data.map((_, i) => COLORS[i % COLORS.length]),
      line: { color: '#0f172a', width: 2 }
    },
    textinfo: 'percent',
    hovertemplate: '<b>%{label}</b><br>%{value:,.0f} units<br>(%{percent})<extra></extra>',
  }];

  const layout = {
    ...commonLayout,
    showlegend: true,
    legend: { orientation: 'h', y: -0.1, font: { size: 10 } },
  };

  return (
    <div 
      className="bg-white/5 border border-white/10 rounded-xl p-6 cursor-pointer hover:bg-white/10 transition-all group"
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-base font-semibold text-white">Category Distribution</h3>
        <span className="text-xs text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">Click to expand</span>
      </div>
      <p className="text-xs text-slate-400 mb-4">Percentage breakdown by category</p>
      <Suspense fallback={<div className="h-[280px] flex items-center justify-center text-slate-500">Loading chart...</div>}>
        <Plot data={plotData} layout={{ ...layout, height: 280 }} config={commonConfig} style={{ width: '100%' }} />
      </Suspense>
    </div>
  );
};

// Timeline Line Chart
const TimelineChart = ({ data, onClick }) => {
  if (!data?.length) return null;

  const plotData = [{
    x: data.map(d => d.year),
    y: data.map(d => d.value),
    type: 'scatter',
    mode: 'lines+markers',
    line: { color: '#3b82f6', width: 3 },
    marker: { size: 8, color: '#3b82f6', line: { color: '#fff', width: 2 } },
    fill: 'tozeroy',
    fillcolor: 'rgba(59, 130, 246, 0.1)',
    hovertemplate: '<b>%{x}</b><br>%{y:,.0f}<extra></extra>',
  }];

  const layout = {
    ...commonLayout,
    xaxis: { gridcolor: '#334155' },
    yaxis: { gridcolor: '#334155', tickformat: ',.0f' },
  };

  return (
    <div 
      className="bg-white/5 border border-white/10 rounded-xl p-6 cursor-pointer hover:bg-white/10 transition-all group"
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-base font-semibold text-white">Timeline Trends</h3>
        <span className="text-xs text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">Click to expand</span>
      </div>
      <p className="text-xs text-slate-400 mb-4">Progression over time</p>
      <Suspense fallback={<div className="h-[280px] flex items-center justify-center text-slate-500">Loading chart...</div>}>
        <Plot data={plotData} layout={{ ...layout, height: 280 }} config={commonConfig} style={{ width: '100%' }} />
      </Suspense>
    </div>
  );
};

// Key Metrics Radar Chart
const MetricsRadarChart = ({ data, onClick }) => {
  if (!data?.length) return null;

  const plotData = [{
    type: 'scatterpolar',
    r: [...data.map(d => d.value), data[0]?.value],
    theta: [...data.map(d => truncateLabel(d.metric, 12)), truncateLabel(data[0]?.metric, 12)],
    fill: 'toself',
    fillcolor: 'rgba(99, 102, 241, 0.3)',
    line: { color: '#6366f1', width: 2 },
    marker: { size: 6, color: '#6366f1' },
    hovertemplate: '<b>%{theta}</b><br>%{r:,.0f}<extra></extra>',
  }];

  const layout = {
    ...commonLayout,
    polar: {
      radialaxis: { visible: true, range: [0, Math.max(...data.map(d => d.value)) * 1.1], tickformat: ',.0f' },
      angularaxis: { tickfont: { size: 9 } },
      bgcolor: 'rgba(0,0,0,0)',
    },
    showlegend: false,
  };

  return (
    <div 
      className="bg-white/5 border border-white/10 rounded-xl p-6 cursor-pointer hover:bg-white/10 transition-all group"
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-base font-semibold text-white">Key Metrics</h3>
        <span className="text-xs text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">Click to expand</span>
      </div>
      <p className="text-xs text-slate-400 mb-4">Performance indicators comparison</p>
      <Suspense fallback={<div className="h-[280px] flex items-center justify-center text-slate-500">Loading chart...</div>}>
        <Plot data={plotData} layout={{ ...layout, height: 280 }} config={commonConfig} style={{ width: '100%' }} />
      </Suspense>
    </div>
  );
};

// Word Frequency Horizontal Bar Chart
const WordFrequencyChart = ({ data, onClick }) => {
  if (!data?.length) return null;

  const topWords = data.slice(0, 10);

  const plotData = [{
    y: topWords.map(d => d.word),
    x: topWords.map(d => d.count),
    type: 'bar',
    orientation: 'h',
    marker: { 
      color: '#06b6d4',
      line: { color: '#0f172a', width: 1 }
    },
    text: topWords.map(d => d.count + 'x'),
    textposition: 'outside',
    hovertemplate: '<b>%{y}</b><br>%{x} occurrences<extra></extra>',
  }];

  const layout = {
    ...commonLayout,
    xaxis: { gridcolor: '#334155' },
    yaxis: { gridcolor: 'transparent', automargin: true },
    margin: { t: 20, r: 40, b: 40, l: 80 },
  };

  return (
    <div 
      className="bg-white/5 border border-white/10 rounded-xl p-6 cursor-pointer hover:bg-white/10 transition-all group"
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-base font-semibold text-white">Word Frequency</h3>
        <span className="text-xs text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">Click to expand</span>
      </div>
      <p className="text-xs text-slate-400 mb-4">Most common terms in document</p>
      <Suspense fallback={<div className="h-[280px] flex items-center justify-center text-slate-500">Loading chart...</div>}>
        <Plot data={plotData} layout={{ ...layout, height: 280 }} config={commonConfig} style={{ width: '100%' }} />
      </Suspense>
    </div>
  );
};

// Trends Area Chart
const TrendsChart = ({ data, onClick }) => {
  if (!data?.length) return null;

  const plotData = [{
    x: data.map(d => truncateLabel(d.month, 10)),
    y: data.map(d => d.value),
    type: 'scatter',
    mode: 'lines+markers',
    fill: 'tozeroy',
    line: { color: '#10b981', width: 2 },
    marker: { size: 6, color: '#10b981', line: { color: '#fff', width: 1 } },
    fillcolor: 'rgba(16, 185, 129, 0.2)',
    hovertemplate: '<b>%{x}</b><br>%{y:,.0f}<extra></extra>',
  }];

  const layout = {
    ...commonLayout,
    xaxis: { gridcolor: '#334155', tickangle: -30 },
    yaxis: { gridcolor: '#334155', tickformat: ',.0f' },
  };

  return (
    <div 
      className="bg-white/5 border border-white/10 rounded-xl p-6 cursor-pointer hover:bg-white/10 transition-all group"
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-base font-semibold text-white">Monthly Trends</h3>
        <span className="text-xs text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">Click to expand</span>
      </div>
      <p className="text-xs text-slate-400 mb-4">Value changes over months</p>
      <Suspense fallback={<div className="h-[280px] flex items-center justify-center text-slate-500">Loading chart...</div>}>
        <Plot data={plotData} layout={{ ...layout, height: 280 }} config={commonConfig} style={{ width: '100%' }} />
      </Suspense>
    </div>
  );
};

const Dashboard = () => {
  const [documents, setDocuments] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({ current: 0, total: 0 });
  const [queriesAsked, setQueriesAsked] = useState(0);
  const [expandedChart, setExpandedChart] = useState(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Unknown date';
    const d = new Date(dateStr);
    return isNaN(d.getTime()) ? 'Unknown date' : d.toLocaleDateString();
  };

  const handleSelectDocument = async (doc) => {
    if (doc.analysis) {
      setSelectedDocument(doc);
      return;
    }
    try {
      const full = await fetchDocument(doc.id);
      setSelectedDocument(full);
      setDocuments(prev => prev.map(d => d.id === doc.id ? full : d));
    } catch (err) {
      console.error('Failed to load document:', err);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('civillens_token');
    if (!token) {
      navigate('/login');
      return;
    }
    loadDocuments();
  }, [navigate]);

  useEffect(() => {
    if (documents.length > 0 && !selectedDocument) {
      handleSelectDocument(documents[0]);
    }
  }, [documents]);

  const loadDocuments = async () => {
    try {
      const token = localStorage.getItem('civillens_token');
      if (!token) {
        navigate('/login');
        return;
      }
      const docs = await fetchDocuments();
      console.log('Loaded documents:', docs.length, docs);
      setDocuments(docs);
    } catch (err) {
      console.error('Failed to load documents:', err);
      if (err.message === 'Unauthorized') {
        // Already handled by api.js, just ensure we're on login page
        navigate('/login');
      }
    }
  };

  const handleUploadClick = () => fileInputRef.current?.click();

  const handleFileSelect = async (files) => {
    if (!files || files.length === 0) return;
    
    const fileArray = Array.from(files);
    setIsLoading(true);
    setUploadProgress({ current: 0, total: fileArray.length });
    
    try {
      const result = await uploadDocument(fileArray);
      console.log('Upload result:', result);
      
      // Check if result exists and has documents
      if (result && result.documents && Array.isArray(result.documents) && result.documents.length > 0) {
        setDocuments(prev => [...result.documents, ...prev]);
        
        // Safely access the first document
        const firstDoc = result.documents[0];
        if (firstDoc) {
          setSelectedDocument(firstDoc);
        }
        
        if (result.errors && result.errors.length > 0) {
          console.warn('Some uploads failed:', result.errors);
        }
      } else if (result && result.errors && Array.isArray(result.errors) && result.errors.length > 0) {
        alert('Upload failed: ' + result.errors.map(e => e.error).join(', '));
      } else {
        alert('Upload failed: No documents were processed');
      }
    } catch (err) {
      console.error('Upload failed:', err);
      alert('Upload failed: ' + err.message);
    } finally {
      setIsLoading(false);
      setUploadProgress({ current: 0, total: 0 });
      fileInputRef.current.value = '';
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this document?')) return;
    try {
      await deleteDocument(id);
      setDocuments(prev => prev.filter(d => d.id !== id));
      if (selectedDocument?.id === id) setSelectedDocument(null);
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  const analysis = selectedDocument?.analysis || {};
  const hasBudgetData = analysis.chartData?.budgetAllocation?.length > 0;
  const hasDistributionData = analysis.chartData?.distribution?.length > 0;
  const hasTimelineData = analysis.chartData?.timeline?.length > 0;
  const hasMetricsData = analysis.chartData?.keyMetrics?.length > 0;
  const hasWordFreqData = analysis.wordFrequency?.length > 0;
  const hasTrendsData = analysis.chartData?.trends?.length > 0;

  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar user={{ name: 'User' }} />
      <div className="flex pt-16">
        <Sidebar 
          documents={documents} 
          selectedId={selectedDocument?.id}
          onSelect={handleSelectDocument}
          onUploadClick={handleUploadClick}
          onDelete={handleDelete}
          formatDate={formatDate}
        />
        <div className="flex-1 p-6 overflow-x-hidden">
          {isLoading && (
            <div className="fixed inset-0 bg-slate-900/90 flex flex-col items-center justify-center z-50">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
              <p className="text-white text-sm">
                {uploadProgress.total > 1 
                  ? `Uploading ${uploadProgress.current} of ${uploadProgress.total} documents...`
                  : 'Uploading document...'}
              </p>
            </div>
          )}

          {selectedDocument ? (
            <div className="space-y-6 animate-fadeIn">
              {/* Document Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="min-w-0">
                  <h2 className="text-xl font-bold text-white truncate">{selectedDocument.filename}</h2>
                  <p className="text-sm text-slate-400">
                    Uploaded {formatDate(selectedDocument.uploadedAt)} • 
                    <span className={`ml-2 px-2 py-0.5 rounded text-xs font-medium ${
                      selectedDocument.status === 'COMPLETED' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {selectedDocument.status}
                    </span>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  <span className="px-3 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-medium">
                    {analysis.category || 'Uncategorized'}
                  </span>
                  <span className={`px-3 py-1.5 rounded-full text-sm font-medium ${
                    analysis.sentiment === 'POSITIVE' ? 'bg-green-500/20 text-green-400' :
                    analysis.sentiment === 'NEGATIVE' ? 'bg-red-500/20 text-red-400' :
                    'bg-slate-500/20 text-slate-400'
                  }`}>
                    {analysis.sentiment || 'Neutral'}
                  </span>
                </div>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                  <p className="text-slate-400 text-xs">Documents</p>
                  <p className="text-2xl font-bold text-white">{documents.length}</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                  <p className="text-slate-400 text-xs">Queries</p>
                  <p className="text-2xl font-bold text-white">{queriesAsked}</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                  <p className="text-slate-400 text-xs">Entities</p>
                  <p className="text-2xl font-bold text-white">{analysis.entities?.length || 0}</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                  <p className="text-slate-400 text-xs">Key Findings</p>
                  <p className="text-2xl font-bold text-white">{analysis.keyPoints?.length || 0}</p>
                </div>
              </div>

              {/* Executive Summary */}
              <SummaryCard document={selectedDocument} />

              {/* Chat Bar */}
              <ChatBar 
                documentId={selectedDocument.id} 
                onQuestionAsked={() => setQueriesAsked(prev => prev + 1)}
              />

              {/* Key Findings */}
              <KeyFindings document={selectedDocument} />

              {/* VISUALIZATIONS ROW 1: Budget Allocation + Distribution */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {hasBudgetData ? (
                  <BudgetChart 
                    data={analysis.chartData.budgetAllocation} 
                    onClick={() => setExpandedChart({ type: 'budget', data: analysis.chartData.budgetAllocation })}
                  />
                ) : (
                  <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                    <h3 className="text-base font-semibold text-white mb-4">Budget Allocation</h3>
                    <div className="flex items-center justify-center h-[280px] text-slate-500 text-sm">
                      No budget data available
                    </div>
                  </div>
                )}

                {hasDistributionData ? (
                  <DistributionChart 
                    data={analysis.chartData.distribution}
                    onClick={() => setExpandedChart({ type: 'distribution', data: analysis.chartData.distribution })}
                  />
                ) : (
                  <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                    <h3 className="text-base font-semibold text-white mb-4">Category Distribution</h3>
                    <div className="flex items-center justify-center h-[280px] text-slate-500 text-sm">
                      No distribution data available
                    </div>
                  </div>
                )}
              </div>

              {/* VISUALIZATIONS ROW 2: Timeline + Key Metrics */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {hasTimelineData ? (
                  <TimelineChart 
                    data={analysis.chartData.timeline}
                    onClick={() => setExpandedChart({ type: 'timeline', data: analysis.chartData.timeline })}
                  />
                ) : (
                  <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                    <h3 className="text-base font-semibold text-white mb-4">Timeline Trends</h3>
                    <div className="flex items-center justify-center h-[280px] text-slate-500 text-sm">
                      No timeline data available
                    </div>
                  </div>
                )}

                {hasMetricsData ? (
                  <MetricsRadarChart 
                    data={analysis.chartData.keyMetrics}
                    onClick={() => setExpandedChart({ type: 'metrics', data: analysis.chartData.keyMetrics })}
                  />
                ) : (
                  <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                    <h3 className="text-base font-semibold text-white mb-4">Key Metrics</h3>
                    <div className="flex items-center justify-center h-[280px] text-slate-500 text-sm">
                      No metrics data available
                    </div>
                  </div>
                )}
              </div>

              {/* VISUALIZATIONS ROW 3: Word Frequency + Trends */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {hasWordFreqData ? (
                  <WordFrequencyChart 
                    data={analysis.wordFrequency}
                    onClick={() => setExpandedChart({ type: 'wordfreq', data: analysis.wordFrequency })}
                  />
                ) : (
                  <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                    <h3 className="text-base font-semibold text-white mb-4">Word Frequency</h3>
                    <div className="flex items-center justify-center h-[280px] text-slate-500 text-sm">
                      No word frequency data available
                    </div>
                  </div>
                )}

                {hasTrendsData ? (
                  <TrendsChart 
                    data={analysis.chartData.trends}
                    onClick={() => setExpandedChart({ type: 'trends', data: analysis.chartData.trends })}
                  />
                ) : (
                  <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                    <h3 className="text-base font-semibold text-white mb-4">Monthly Trends</h3>
                    <div className="flex items-center justify-center h-[280px] text-slate-500 text-sm">
                      No trends data available
                    </div>
                  </div>
                )}
              </div>

              {/* Entities Panel */}
              <EntitiesPanel document={selectedDocument} />

              {/* Risk Factors + Recommendations */}
              {(analysis.riskFactors || analysis.recommendations) && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {analysis.riskFactors && (
                    <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-5">
                      <h3 className="text-red-400 font-bold mb-3">⚠️ Risk Factors</h3>
                      <ul className="space-y-2">
                        {analysis.riskFactors.map((r, i) => (
                          <li key={i} className="text-sm text-slate-300 flex gap-2">
                            <span className="text-red-400 mt-0.5">▸</span>{r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {analysis.recommendations && (
                    <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-5">
                      <h3 className="text-green-400 font-bold mb-3">✅ Recommendations</h3>
                      <ul className="space-y-2">
                        {analysis.recommendations.map((r, i) => (
                          <li key={i} className="text-sm text-slate-300 flex gap-2">
                            <span className="text-green-400 mt-0.5">▸</span>{r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="p-6">
              <EmptyState onUploadClick={handleUploadClick} />
            </div>
          )}
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept=".pdf,.xls,.xlsx,.csv,.json"
        multiple
        onChange={(e) => e.target.files?.length > 0 && handleFileSelect(e.target.files)}
      />

      {/* Chart Detail Modal */}
      {expandedChart && (
        <div 
          className="fixed inset-0 bg-slate-900/95 z-50 flex items-center justify-center p-8"
          onClick={() => setExpandedChart(null)}
        >
          <div 
            className="bg-slate-800 rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">
                {expandedChart.type === 'budget' && 'Budget Allocation Details'}
                {expandedChart.type === 'distribution' && 'Category Distribution Details'}
                {expandedChart.type === 'timeline' && 'Timeline Trends Details'}
                {expandedChart.type === 'metrics' && 'Key Metrics Details'}
                {expandedChart.type === 'wordfreq' && 'Word Frequency Details'}
                {expandedChart.type === 'trends' && 'Monthly Trends Details'}
              </h2>
              <button 
                onClick={() => setExpandedChart(null)}
                className="text-slate-400 hover:text-white text-2xl p-2"
              >
                ×
              </button>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white mb-3">Summary</h3>
              <div className="bg-slate-900/50 rounded-xl p-6 space-y-3">
                {expandedChart.type === 'budget' && (
                  <>
                    <p className="text-slate-300">This visualization displays the financial budget allocation across different categories. The total budget is distributed among various sectors based on priority and requirements.</p>
                    <div className="space-y-2">
                      {expandedChart.data.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between py-2 border-b border-white/5">
                          <span className="text-slate-400">{item.category}</span>
                          <span className="text-white font-medium">${item.amount?.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
                {expandedChart.type === 'distribution' && (
                  <>
                    <p className="text-slate-300">This chart shows how resources or values are distributed across different categories as percentages of the whole.</p>
                    <div className="space-y-2">
                      {expandedChart.data.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between py-2 border-b border-white/5">
                          <span className="text-slate-400">{item.name}</span>
                          <span className="text-white font-medium">{item.value} ({((item.value / expandedChart.data.reduce((a,b) => a + b.value, 0)) * 100).toFixed(1)}%)</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
                {expandedChart.type === 'timeline' && (
                  <>
                    <p className="text-slate-300">Timeline data showing progression of key metrics across different years, helping identify long-term trends and growth patterns.</p>
                    <div className="space-y-2">
                      {expandedChart.data.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between py-2 border-b border-white/5">
                          <span className="text-slate-400">Year {item.year}</span>
                          <span className="text-white font-medium">{item.value?.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
                {expandedChart.type === 'metrics' && (
                  <>
                    <p className="text-slate-300">Performance metrics comparison showing relative strengths across different dimensions. Higher values indicate better performance in that specific metric.</p>
                    <div className="space-y-2">
                      {expandedChart.data.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between py-2 border-b border-white/5">
                          <span className="text-slate-400">{item.metric}</span>
                          <span className="text-white font-medium">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
                {expandedChart.type === 'wordfreq' && (
                  <>
                    <p className="text-slate-300">Most frequently occurring terms in the document, indicating key themes and topics discussed. Higher frequency suggests greater emphasis on those concepts.</p>
                    <div className="space-y-2">
                      {expandedChart.data.slice(0, 10).map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between py-2 border-b border-white/5">
                          <span className="text-slate-400">{idx + 1}. {item.word}</span>
                          <span className="text-white font-medium">{item.count} occurrences</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
                {expandedChart.type === 'trends' && (
                  <>
                    <p className="text-slate-300">Monthly trend data showing how values change over time. This helps identify seasonal patterns, growth trajectories, or declining areas that need attention.</p>
                    <div className="space-y-2">
                      {expandedChart.data.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between py-2 border-b border-white/5">
                          <span className="text-slate-400">{item.month}</span>
                          <span className="text-white font-medium">{item.value?.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button 
                onClick={() => setExpandedChart(null)}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
