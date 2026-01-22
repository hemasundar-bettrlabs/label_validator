
import React, { useState, useRef, useEffect } from 'react';
import { AnalysisResult, ComplianceRule, ProcessingState, CheckStatus, AuditOptions } from './types';
import { analyzeLabelImage } from './services/geminiService';
import { ImageWorkspace } from './components/ImageWorkspace';
import { ComplianceCard } from './components/ComplianceCard';
import { AuditConfig } from './components/AuditConfig';
import { ComplianceDetailModal } from './components/ComplianceDetailModal';
import { ReportView } from './components/ReportView';
import logoImage from './logo-light-full.png';

export const MAX_IMAGE_WIDTH = 1024;

export default function App() {
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [processingState, setProcessingState] = useState<ProcessingState>('idle');
  const [selectedCheck, setSelectedCheck] = useState<ComplianceRule | null>(null);

  // Modes: 'audit' for analysis, 'report' for the final PDF view
  const [mode, setMode] = useState<'audit' | 'report'>('audit');

  // Stats
  const failedCount = analysisResult?.checks.filter(c => c.status === CheckStatus.FAIL).length || 0;
  const passedCount = analysisResult?.checks.filter(c => c.status === CheckStatus.PASS).length || 0;

  // Sidebar Resizing State
  const [sidebarWidth, setSidebarWidth] = useState(380);
  const [isResizing, setIsResizing] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  // Detail Modal State
  const [detailCheck, setDetailCheck] = useState<ComplianceRule | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return;

      const newWidth = document.body.clientWidth - e.clientX;
      if (newWidth >= 300 && newWidth <= 800) {
        setSidebarWidth(newWidth);
      }
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'unset';
      document.body.style.userSelect = 'unset';
    };
  }, [isResizing]);

  const handleFileSelect = (file: File) => {
    // Phase 1: Read file and show Config screen
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target?.result as string;
      const img = new Image();
      img.src = base64;
      img.onload = () => {
        let finalBase64 = base64;
        if (img.width > MAX_IMAGE_WIDTH) {
          const canvas = document.createElement('canvas');
          const scale = MAX_IMAGE_WIDTH / img.width;
          canvas.width = MAX_IMAGE_WIDTH;
          canvas.height = img.height * scale;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
          finalBase64 = canvas.toDataURL('image/jpeg', 0.85);
        }
        setCurrentImage(finalBase64);
        setAnalysisResult(null);
        setSelectedCheck(null);
        setMode('audit');
        // Set state to configuring to show the AuditConfig modal
        setProcessingState('configuring');
      };
    };
    reader.readAsDataURL(file);
  };

  const handleStartAudit = async (options: AuditOptions) => {
    if (!currentImage) return;

    setProcessingState('analyzing');
    const apiBase64 = currentImage.split(',')[1];

    try {
      const result = await analyzeLabelImage(apiBase64, options);
      setAnalysisResult(result);
      setProcessingState('complete');
    } catch (error) {
      console.error(error);
      setProcessingState('error');
      alert("Analysis failed. Please try again.");
    }
  };

  const handleCancelConfig = () => {
    setCurrentImage(null);
    setProcessingState('idle');
  };

  function handleFixRequest(check: any) {
    // No-op or removed features
  }

  return (
    <div className="flex flex-col h-screen w-full bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-900 overflow-hidden font-sans relative">

      {/* Configuration Modal Overlay */}
      {processingState === 'configuring' && (
        <AuditConfig onStartAudit={handleStartAudit} onCancel={handleCancelConfig} />
      )}

      {detailCheck && (
        <ComplianceDetailModal
          check={detailCheck}
          isOpen={true}
          onClose={() => setDetailCheck(null)}
          onFix={() => { }}
        />
      )}

      {/* Header - Modern glassmorphism style */}
      <header className="h-14 bg-white/80 backdrop-blur-xl border-b border-slate-200/50 flex items-center justify-between px-5 shrink-0 z-30">
        <div className="flex items-center gap-2.5">
          <img src={logoImage} alt="Bettrlabs" className="h-7 w-auto" />
          <div className="h-5 w-px bg-slate-200"></div>
          <span className="text-sm font-semibold text-slate-600">Label Validator</span>
        </div>

        {/* Mode Switcher - Pill style */}
        {currentImage && processingState !== 'configuring' && (
          <div className="flex bg-slate-100/80 p-0.5 rounded-full border border-slate-200/50">
            <button
              onClick={() => setMode('audit')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${mode === 'audit' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Audit
            </button>
            <button
              onClick={() => setMode('report')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${mode === 'report' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Report
            </button>
          </div>
        )}

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 rounded-full border border-emerald-100">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-[11px] font-medium text-emerald-700">AI Ready</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">

        {/* Left: Canvas / Report Area */}
        <div className="flex-1 relative flex flex-col min-w-0 overflow-hidden bg-slate-100/50">
          {mode === 'audit' ? (
            <div className="absolute inset-0 p-4">
              <ImageWorkspace
                imageSrc={currentImage}
                analysisResult={analysisResult}
                selectedCheck={selectedCheck}
                isProcessing={processingState === 'analyzing' || processingState === 'editing'}
                mode={mode}
                onUpload={handleFileSelect}
                onSelectCheck={setSelectedCheck}
                onEditImage={() => { }}
                suggestedPrompt={null}
                onPromptConsumed={() => { }}
              />
            </div>
          ) : (
            <ReportView analysisResult={analysisResult} imageData={currentImage || undefined} />
          )}
        </div>

        {/* Right: Sidebar - Only show in Audit mode */}
        {mode === 'audit' && (
          <div
            ref={sidebarRef}
            style={{ width: sidebarWidth }}
            className="bg-white/70 backdrop-blur-xl border-l border-slate-200/50 flex flex-col shrink-0 z-20 relative"
          >
            {/* Resize Handle */}
            <div
              className="absolute left-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-emerald-500/50 transition-colors z-50 group"
              onMouseDown={() => setIsResizing(true)}
            >
              <div className="absolute left-0 top-1/2 -translate-x-1/2 w-4 h-8 bg-white border border-slate-200 rounded-full shadow-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-0.5 h-3 bg-slate-300 rounded-full"></div>
              </div>
            </div>

            {/* Sidebar Header */}
            <div className="px-5 py-4 border-b border-slate-100/80 flex justify-between items-center">
              <div>
                <h2 className="text-sm font-semibold text-slate-800">Compliance Report</h2>
                {analysisResult && (
                  <p className="text-[11px] text-slate-400 mt-0.5">{analysisResult.checks.length} checks performed</p>
                )}
              </div>
              {analysisResult && (
                <div className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${analysisResult.overallScore > 85 ? 'bg-emerald-500 text-white' : analysisResult.overallScore > 60 ? 'bg-amber-500 text-white' : 'bg-rose-500 text-white'}`}>
                  {analysisResult.overallScore}%
                </div>
              )}
            </div>

            <div className="flex-1 overflow-y-auto p-4 scroll-smooth">
              {!analysisResult && processingState === 'idle' && (
                <div className="flex flex-col items-center justify-center h-full text-center px-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-slate-100 to-slate-50 rounded-2xl flex items-center justify-center text-slate-300 mb-5 shadow-sm">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
                  </div>
                  <h3 className="font-semibold text-slate-700 text-sm mb-2">No analysis yet</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Upload a label image to begin automated compliance validation
                  </p>
                </div>
              )}

              {processingState === 'configuring' && (
                <div className="flex flex-col items-center justify-center h-full text-center opacity-50">
                  <div className="w-8 h-8 border-2 border-slate-200 border-t-slate-400 rounded-full animate-spin mb-3"></div>
                  <p className="text-xs text-slate-500">Configuring...</p>
                </div>
              )}

              {analysisResult && (
                <div className="space-y-4 animate-fade-in">
                  {/* Stats Row */}
                  <div className="flex gap-2">
                    <div className="flex-1 bg-gradient-to-br from-rose-50 to-white p-3 rounded-xl border border-rose-100/50">
                      <span className="text-xl font-bold text-rose-600">{failedCount}</span>
                      <span className="text-[10px] font-medium text-rose-400 uppercase tracking-wide block mt-0.5">Failed</span>
                    </div>
                    <div className="flex-1 bg-gradient-to-br from-amber-50 to-white p-3 rounded-xl border border-amber-100/50">
                      <span className="text-xl font-bold text-amber-600">{analysisResult.checks.filter(c => c.status === CheckStatus.WARNING).length}</span>
                      <span className="text-[10px] font-medium text-amber-400 uppercase tracking-wide block mt-0.5">Warnings</span>
                    </div>
                    <div className="flex-1 bg-gradient-to-br from-emerald-50 to-white p-3 rounded-xl border border-emerald-100/50">
                      <span className="text-xl font-bold text-emerald-600">{passedCount}</span>
                      <span className="text-[10px] font-medium text-emerald-400 uppercase tracking-wide block mt-0.5">Passed</span>
                    </div>
                  </div>

                  {/* AI Summary */}
                  <div className="bg-gradient-to-br from-violet-50/80 via-white to-indigo-50/50 p-4 rounded-xl border border-violet-100/50">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-5 h-5 rounded-md bg-violet-500 flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" /></svg>
                      </div>
                      <span className="text-[11px] font-semibold text-violet-700 uppercase tracking-wide">AI Summary</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{analysisResult.summary}</p>
                  </div>

                  {/* Checks List */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">Findings</h4>
                    </div>
                    <div className="space-y-2">
                      {analysisResult.checks
                        .filter(check => check.status !== CheckStatus.PASS)
                        .map((check) => (
                          <ComplianceCard
                            key={check.id}
                            check={check}
                            isSelected={selectedCheck?.id === check.id}
                            onClick={() => {
                              setSelectedCheck(check);
                              setDetailCheck(check);
                            }}
                            onFix={() => handleFixRequest(check)}
                          />
                        ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
