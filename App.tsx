
import React, { useState, useCallback, useRef } from 'react';
import { INITIAL_CODE, EXAMPLES } from './constants';
import MermaidPreview from './components/MermaidPreview';

const App: React.FC = () => {
  const [code, setCode] = useState<string>(INITIAL_CODE);
  const [renderError, setRenderError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied'>('idle');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleExampleSelect = (exampleCode: string) => {
    setCode(exampleCode);
    if (window.innerWidth < 768) {
      setActiveTab('preview');
    }
  };

  const handleClear = () => {
    if (confirm('Are you sure you want to clear the editor?')) {
      setCode('');
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopyStatus('copied');
      setTimeout(() => setCopyStatus('idle'), 2000);
    } catch (err) {
      console.error('Failed to copy!', err);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-slate-100">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-20 px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Mermaid Editor</h1>
            <p className="text-xs text-slate-500 font-medium">Professional Diagram Visualizer</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mr-2 hidden sm:inline">Templates:</span>
          {EXAMPLES.map((ex) => (
            <button
              key={ex.name}
              onClick={() => handleExampleSelect(ex.code)}
              className="px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-800 border border-slate-700 hover:bg-slate-700 hover:border-slate-600 transition-all text-slate-300 flex items-center gap-2"
            >
              <span>{ex.icon}</span>
              <span>{ex.name}</span>
            </button>
          ))}
        </div>
      </header>

      <main className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Mobile Tab Switcher */}
        <div className="md:hidden flex p-2 bg-slate-800 border-b border-slate-700">
          <button 
            onClick={() => setActiveTab('editor')}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === 'editor' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
          >
            Code Editor
          </button>
          <button 
            onClick={() => setActiveTab('preview')}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === 'preview' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
          >
            Live Preview
          </button>
        </div>

        {/* Editor Section */}
        <section className={`flex-1 flex flex-col border-r border-slate-800 min-w-0 ${activeTab !== 'editor' && 'hidden md:flex'}`}>
          <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 bg-slate-900/50">
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Input</span>
            <div className="flex items-center gap-2">
              <button 
                onClick={handleCopy}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-all flex items-center gap-2"
                title="Copy Code"
              >
                {copyStatus === 'copied' ? (
                  <span className="text-[10px] text-emerald-400 font-bold uppercase">Copied!</span>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                )}
              </button>
              <button 
                onClick={handleClear}
                className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-md transition-all"
                title="Clear Editor"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
              </button>
            </div>
          </div>

          <div className="flex-1 relative overflow-hidden flex flex-col">
            <textarea
              ref={textareaRef}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="flex-1 w-full bg-[#0f172a] p-6 code-font text-sm leading-relaxed text-indigo-100 resize-none focus:outline-none focus:ring-inset focus:ring-1 focus:ring-indigo-500/20 selection:bg-indigo-500/30"
              spellCheck={false}
              placeholder="Enter mermaid code here (e.g., graph TD...)"
            />
            
            {renderError && (
              <div className="absolute bottom-4 left-4 right-4 bg-red-950/90 border border-red-500/50 rounded-lg p-4 backdrop-blur-md flex items-start gap-4 animate-in slide-in-from-bottom-2 duration-300 z-10">
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-red-400 mb-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                    <h4 className="text-sm font-bold">Syntax Error</h4>
                  </div>
                  <p className="text-xs text-red-200/70 font-mono break-words">{renderError}</p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Preview Section */}
        <section className={`flex-[1.5] p-4 md:p-6 bg-slate-950/50 ${activeTab !== 'preview' && 'hidden md:flex'}`}>
          <MermaidPreview code={code} onError={setRenderError} />
        </section>
      </main>

      {/* Footer / Status Bar */}
      <footer className="px-6 py-2 border-t border-slate-800 bg-slate-900 flex items-center justify-between text-[10px] uppercase tracking-widest font-bold text-slate-500">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <span className={`w-2 h-2 rounded-full ${renderError ? 'bg-red-500' : 'bg-emerald-500'}`}></span>
            {renderError ? 'Syntax Error' : 'Valid Syntax'}
          </span>
          <span className="hidden sm:inline">Lines: {code.split('\n').length}</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-slate-600">Characters: {code.length}</span>
          <span className="text-indigo-400">Mermaid.js v10.x</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
