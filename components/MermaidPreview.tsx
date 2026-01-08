
import React, { useEffect, useRef, useState } from 'react';
import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.esm.min.mjs';

interface Props {
  code: string;
  onError: (error: string | null) => void;
}

const MermaidPreview: React.FC<Props> = ({ code, onError }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string>('');

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'dark',
      securityLevel: 'loose',
      fontFamily: 'Inter',
    });
  }, []);

  useEffect(() => {
    const renderDiagram = async () => {
      if (!code.trim()) {
        setSvg('');
        onError(null);
        return;
      }

      try {
        const id = `mermaid-svg-${Math.random().toString(36).substr(2, 9)}`;
        const { svg } = await mermaid.render(id, code);
        setSvg(svg);
        onError(null);
      } catch (err: any) {
        console.error("Mermaid Render Error:", err);
        onError(err.message || 'Syntax error in mermaid code');
        // On error, we keep the previous valid SVG or show nothing
      }
    };

    const debounceTimer = setTimeout(renderDiagram, 300);
    return () => clearTimeout(debounceTimer);
  }, [code, onError]);

  const downloadSVG = () => {
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'diagram.svg';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="relative w-full h-full bg-[#1e293b] rounded-xl border border-slate-700 overflow-hidden flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700 bg-slate-800/50">
        <h3 className="text-sm font-medium text-slate-300">Preview</h3>
        {svg && (
          <button
            onClick={downloadSVG}
            className="text-xs px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-md transition-colors flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Export SVG
          </button>
        )}
      </div>
      <div 
        className="flex-1 overflow-auto p-8 flex items-center justify-center bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:20px_20px]"
        ref={containerRef}
      >
        {svg ? (
          <div 
            className="w-full h-full flex items-center justify-center"
            dangerouslySetInnerHTML={{ __html: svg }} 
          />
        ) : (
          <div className="text-slate-500 text-sm">
            Diagram will appear here...
          </div>
        )}
      </div>
    </div>
  );
};

export default MermaidPreview;
