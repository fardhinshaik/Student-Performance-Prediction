import React, { useState, useCallback, useMemo } from 'react';
import { Icons, MOCK_METRICS } from './constants';
import { StudentFeatures, PredictionResult } from './types';
import { AIService } from './aiService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend } from 'recharts';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'predict' | 'analysis'>('predict');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [features, setFeatures] = useState<StudentFeatures>({
    studyHours: 10,
    attendance: 85,
    previousScore: 75,
    extracurriculars: false,
    parentEducation: 'Medium',
    internetAccess: true,
  });

  const mlService = useMemo(() => new AIService(), []);

  const handlePredict = async () => {
    setError(null);
    setResult(null);
    setIsLoading(true);

    try {
      const pred = await mlService.predictStudentPerformance(features);
      setResult(pred);
    } catch (err: any) {
      setError(err.message || "An error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-slate-900 text-white p-4 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-500 p-2 rounded-lg text-white">
              <Icons.Brain />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Student Performance AI</h1>
          </div>
          <nav className="flex gap-4">
            <button 
              onClick={() => setActiveTab('predict')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${activeTab === 'predict' ? 'bg-indigo-600' : 'hover:bg-slate-800'}`}
            >
              Lab
            </button>
            <button 
              onClick={() => setActiveTab('analysis')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${activeTab === 'analysis' ? 'bg-indigo-600' : 'hover:bg-slate-800'}`}
            >
              Benchmarks
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-6 md:p-8">
        {activeTab === 'predict' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <aside className="lg:col-span-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-fit">
              <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <Icons.User /> Profile Config
              </h2>
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Study Hours/Week ({features.studyHours})</label>
                  <input 
                    type="range" min="0" max="40" 
                    value={features.studyHours} 
                    onChange={e => setFeatures({...features, studyHours: parseInt(e.target.value)})}
                    className="w-full accent-indigo-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Attendance % ({features.attendance}%)</label>
                  <input 
                    type="range" min="0" max="100" 
                    value={features.attendance} 
                    onChange={e => setFeatures({...features, attendance: parseInt(e.target.value)})}
                    className="w-full accent-indigo-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Previous Score</label>
                  <input 
                    type="number" 
                    value={features.previousScore} 
                    onChange={e => setFeatures({...features, previousScore: parseInt(e.target.value) || 0})}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => setFeatures({...features, extracurriculars: !features.extracurriculars})}
                    className={`p-3 rounded-xl text-xs font-bold border transition ${features.extracurriculars ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-slate-50'}`}
                  >
                    Activities: {features.extracurriculars ? 'Yes' : 'No'}
                  </button>
                  <button 
                    onClick={() => setFeatures({...features, internetAccess: !features.internetAccess})}
                    className={`p-3 rounded-xl text-xs font-bold border transition ${features.internetAccess ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-slate-50'}`}
                  >
                    Internet: {features.internetAccess ? 'Yes' : 'No'}
                  </button>
                </div>
                <button 
                  onClick={handlePredict}
                  disabled={isLoading}
                  className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition disabled:opacity-50 shadow-lg shadow-indigo-100"
                >
                  {isLoading ? 'Computing...' : 'Generate Prediction'}
                </button>
              </div>
            </aside>

            <section className="lg:col-span-8 space-y-6">
              {error && <div className="p-4 bg-red-50 text-red-700 rounded-xl border border-red-100">{error}</div>}
              
              {!result && !isLoading && (
                <div className="h-96 flex flex-col items-center justify-center bg-white rounded-3xl border-2 border-dashed border-slate-200 p-12 text-center text-slate-400">
                  <Icons.Brain />
                  <p className="mt-4 font-medium">Input student data to generate a performance report.</p>
                </div>
              )}

              {isLoading && (
                <div className="h-96 flex flex-col items-center justify-center animate-pulse">
                  <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                  <p className="mt-4 text-slate-500 font-medium tracking-tight">Processing through Random Forest ensemble...</p>
                </div>
              )}

              {result && !isLoading && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                      <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Predicted Score</h4>
                      <div className="text-4xl font-black text-slate-900">{result.predictedScore}<span className="text-lg text-slate-400 ml-1">/100</span></div>
                    </div>
                    <div className={`p-6 rounded-2xl shadow-sm border ${result.passStatus === 'Pass' ? 'bg-emerald-50 border-emerald-100' : 'bg-rose-50 border-rose-100'}`}>
                      <h4 className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${result.passStatus === 'Pass' ? 'text-emerald-500' : 'text-rose-500'}`}>Outcome</h4>
                      <div className={`text-4xl font-black ${result.passStatus === 'Pass' ? 'text-emerald-600' : 'text-rose-600'}`}>{result.passStatus}</div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                      <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Confidence</h4>
                      <div className="text-4xl font-black text-slate-900">{(result.confidence * 100).toFixed(0)}%</div>
                    </div>
                  </div>

                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                      <Icons.Chart /> Analytical Insights
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="h-64">
                        <p className="text-xs font-bold text-slate-400 mb-4 uppercase">Feature Weight Distribution</p>
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={result.featureImportance} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                            <XAxis type="number" hide />
                            <YAxis dataKey="name" type="category" width={100} fontSize={10} axisLine={false} tickLine={false} />
                            <Tooltip cursor={{fill: '#f8fafc'}} />
                            <Bar dataKey="impact" radius={[0, 4, 4, 0]}>
                              {result.featureImportance.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#4f46e5' : '#818cf8'} />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                        <p className="text-xs font-bold text-slate-400 mb-4 uppercase">Explainable AI Narrative</p>
                        <p className="text-sm text-slate-600 leading-relaxed italic">"{result.explanation}"</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </section>
          </div>
        ) : (
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-2xl font-bold mb-8">Architecture Benchmarking</h2>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 mb-12">
              <div className="h-80">
                <h3 className="text-xs font-bold text-slate-400 uppercase mb-4">Metric Comparison</h3>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={MOCK_METRICS}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={12} />
                    <YAxis axisLine={false} tickLine={false} domain={[0, 1]} />
                    <Tooltip cursor={{fill: '#f8fafc'}} />
                    <Legend iconType="circle" wrapperStyle={{paddingTop: '20px'}} />
                    <Bar dataKey="accuracy" fill="#4f46e5" radius={[4, 4, 0, 0]} name="Accuracy" />
                    <Bar dataKey="r2" fill="#06b6d4" radius={[4, 4, 0, 0]} name="R² Score" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="h-80">
                <h3 className="text-xs font-bold text-slate-400 uppercase mb-4">Feature Reliability Map</h3>
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={MOCK_METRICS}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="name" fontSize={10} />
                    <PolarRadiusAxis angle={30} domain={[0, 1]} />
                    <Radar name="Precision" dataKey="precision" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.6} />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="pb-4 px-2 text-[10px] font-bold text-slate-400 uppercase">Model Architecture</th>
                    <th className="pb-4 px-2 text-[10px] font-bold text-slate-400 uppercase">Accuracy</th>
                    <th className="pb-4 px-2 text-[10px] font-bold text-slate-400 uppercase">R² Coefficient</th>
                    <th className="pb-4 px-2 text-[10px] font-bold text-slate-400 uppercase">RMSE</th>
                    <th className="pb-4 px-2 text-[10px] font-bold text-slate-400 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {MOCK_METRICS.map((m, i) => (
                    <tr key={i} className="hover:bg-slate-50 transition">
                      <td className="py-4 px-2 font-bold text-slate-700">{m.name}</td>
                      <td className="py-4 px-2 text-slate-500 font-mono">{(m.accuracy * 100).toFixed(1)}%</td>
                      <td className="py-4 px-2 text-slate-500 font-mono">{m.r2.toFixed(3)}</td>
                      <td className="py-4 px-2 text-slate-500 font-mono">{m.rmse}</td>
                      <td className="py-4 px-2">
                        <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase ${m.accuracy > 0.85 ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-500'}`}>
                          {m.accuracy > 0.85 ? 'Optimized' : 'Legacy'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-100 py-6 text-center">
        <p className="text-slate-400 text-xs font-medium">© 2024 Educational AI Lab • Developed for Academic Analytics</p>
      </footer>
    </div>
  );
};

export default App;