
import React, { useState } from 'react';
import PatientForm from './components/PatientForm';
import ChatInterface from './components/ChatInterface';
import ImageAnalyzer from './components/ImageAnalyzer';
import { PatientData } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'chat' | 'image'>('chat');
  const [patient, setPatient] = useState<PatientData>({
    age: '',
    sex: 'Male',
    weight: '',
    height: '',
    medicalHistory: '',
    currentSymptoms: '',
    vitals: { temp: '', hr: '', rr: '', bp: '', spo2: '' },
  });

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-50">
      {/* Header */}
      <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0 shadow-sm z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-800 leading-tight">PediAssist AI</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Clinical Decision Support System</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden md:flex flex-col items-end mr-4">
             <span className="text-[10px] text-slate-400 font-bold uppercase">Professional Access</span>
             <span className="text-xs font-semibold text-green-600">Active Session</span>
          </div>
          <div className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-xs font-bold border border-red-100 hidden sm:block">
            STRICTLY PHYSICIANS ONLY
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden p-4 gap-4">
        {/* Left Sidebar: Patient Profile */}
        <aside className="w-full md:w-80 lg:w-96 flex flex-col shrink-0">
          <PatientForm data={patient} onChange={setPatient} />
        </aside>

        {/* Right Content Area: Interaction Tools */}
        <section className="flex-1 flex flex-col min-w-0">
          {/* Tool Navigation */}
          <div className="flex gap-1 bg-slate-200/50 p-1 rounded-xl mb-4 self-start">
            <button 
              onClick={() => setActiveTab('chat')}
              className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'chat' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Clinical Reasoning
            </button>
            <button 
              onClick={() => setActiveTab('image')}
              className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'image' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Visual Analysis
            </button>
          </div>

          <div className="flex-1 overflow-hidden relative">
            <div className={`absolute inset-0 transition-opacity duration-300 ${activeTab === 'chat' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
              <ChatInterface patient={patient} />
            </div>
            <div className={`absolute inset-0 transition-opacity duration-300 ${activeTab === 'image' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
              <ImageAnalyzer patient={patient} />
            </div>
          </div>
        </section>
      </main>

      {/* Footer Disclaimer */}
      <footer className="h-10 bg-slate-900 text-slate-400 flex items-center justify-center px-6 text-[10px] shrink-0 uppercase tracking-[0.2em] font-medium">
        DISCLAIMER: For clinical reference only. All suggestions must be verified by a licensed pediatrician.
      </footer>
    </div>
  );
};

export default App;
