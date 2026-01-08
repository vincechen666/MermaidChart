
import React, { useState, useCallback } from 'react';
import { INITIAL_CODE, EXAMPLES } from './constants';
import { geminiService } from './services/geminiService';
import MermaidPreview from './components/MermaidPreview';

const App: React.FC = () => {
  const [code, setCode] = useState<string>(INITIAL_CODE);
  const [aiPrompt, setAiPrompt] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [renderError, setRenderError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');

  const handleAiGenerate = async () => {
    if (!aiPrompt.trim()) return;
    setIsGenerating(true);
    try {
      const generatedCode = await geminiService.generateMermaid(aiPrompt);
      setCode(generatedCode);
      setAiPrompt('');
    } catch (error) {
      console.error("Generation failed", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleFixError = async () => {
    if (!renderError) return;
    setIsGenerating(true);
    try {
      const fixedCode = await geminiService.fixMermaid(code, renderError);
      setCode(fixedCode);
    } catch (error) {
      console.error("Fix failed", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExampleSelect = (exampleCode: string) => {
    setCode(exampleCode);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-slate-100">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Mermaid AI Studio</h1>
            <p className="text-xs text-slate-500 font-medium">Powered by Gemini 3</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2">
          {EXAMPLES.map((ex) => (
            <button
              key={ex.name}
              onClick={() => handleExampleSelect(ex.code)}
              className="px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-800 border border-slate-700 hover:bg-slate-700 transition-all text-slate-300"
            >
              {ex.icon} {ex.name}
            </button>
          ))}
        </div>
      </header>

      <main className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Mobile Tab Switcher */}
        <div className="md:hidden flex p-2 bg-slate-800">
          <button 
            onClick={() => setActiveTab('editor')}
            className={`flex-1 py-2 text-sm font-medium rounded-md ${activeTab === 'editor' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
          >
            Editor
          </button>
          <button 
            onClick={() => setActiveTab('preview')}
            className={`flex-1 py-2 text-sm font-medium rounded-md ${activeTab === 'preview' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
          >
            Preview
          </button>
        </div>

        {/* Editor Section */}
        <section className={`flex-1 flex flex-col border-r border-slate-800 min-w-0 ${activeTab !== 'editor' && 'hidden md:flex'}`}>
          <div className="p-4 bg-slate-900/80">
            <div className="relative group">
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAiGenerate()}
                placeholder="Describe a diagram you want to create..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 pr-24 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-slate-200 placeholder:text-slate-500"
              />
              <button
                disabled={isGenerating || !aiPrompt.trim()}
                onClick={handleAiGenerate}
                className="absolute right-2 top-2 bottom-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white text-xs px-4 rounded-lg transition-all flex items-center gap-2 font-medium"
              >
                {isGenerating ? (
                  <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
                )}
                Generate
              </button>
            </div>
          </div>

          <div className="flex-1 relative overflow-hidden flex flex-col">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="flex-1 w-full bg-[#0f172a] p-6 code-font text-sm leading-relaxed text-indigo-100 resize-none focus:outline-none focus:ring-inset focus:ring-1 focus:ring-indigo-500/20"
              spellCheck={false}
              placeholder="Enter mermaid code here..."
            />
            
            {renderError && (
              <div className="absolute bottom-4 left-4 right-4 bg-red-950/80 border border-red-500/50 rounded-lg p-4 backdrop-blur-md flex items-start gap-4 animate-in slide-in-from-bottom-2 duration-300">
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-red-400 mb-1">Syntax Error</h4>
                  <p className="text-xs text-red-200/70 line-clamp-2">{renderError}</p>
                </div>
                <button 
                  onClick={handleFixError}
                  disabled={isGenerating}
                  className="px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-md transition-colors whitespace-nowrap"
                >
                  {isGenerating ? 'Fixing...' : 'AI Fix'}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Preview Section */}
        <section className={`flex-1 p-4 md:p-6 bg-slate-950/50 ${activeTab !== 'preview' && 'hidden md:flex'}`}>
          <MermaidPreview code={code} onError={setRenderError} />
        </section>
      </main>

      {/* Footer / Info */}
      <footer className="px-6 py-3 border-t border-slate-800 bg-slate-900/80 flex items-center justify-between text-[10px] uppercase tracking-widest font-bold text-slate-500">
        <div>Ready for Input</div>
        <div className="flex gap-4">
          <span className="text-indigo-400">Characters: {code.length}</span>
          <span className="text-emerald-400">Mermaid.js v10.x</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
