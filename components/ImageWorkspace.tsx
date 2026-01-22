
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { AnalysisResult, ComplianceRule } from '../types';

interface ImageWorkspaceProps {
  imageSrc: string | null;
  analysisResult: AnalysisResult | null;
  selectedCheck: ComplianceRule | null;
  isProcessing: boolean;
  mode: 'audit' | 'design';
  onUpload: (file: File) => void;
  onSelectCheck: (check: ComplianceRule) => void;
  onEditImage: (prompt: string) => void;
  suggestedPrompt: string | null;
  onPromptConsumed: () => void;
}

interface ImageDimensions {
  width: number;
  height: number;
}

interface MarkerProps {
  check: ComplianceRule;
  isSelected: boolean;
  onSelect: (check: ComplianceRule) => void;
  imageDimensions: ImageDimensions;
}

const Marker: React.FC<MarkerProps> = ({ check, isSelected, onSelect, imageDimensions }) => {
  const [isHovered, setIsHovered] = useState(false);

  if (!check.location) return null;

  // Calculate pixel position from percentage coordinates
  const x = Math.max(0, Math.min(100, check.location.x));
  const y = Math.max(0, Math.min(100, check.location.y));

  // Convert percentage to pixels relative to actual image dimensions
  const pixelX = (x / 100) * imageDimensions.width;
  const pixelY = (y / 100) * imageDimensions.height;

  const getColorClasses = () => {
    switch (check.status) {
      case 'FAIL': return { bg: 'bg-rose-500', ring: 'ring-rose-200', shadow: 'shadow-rose-500/30' };
      case 'WARNING': return { bg: 'bg-amber-500', ring: 'ring-amber-200', shadow: 'shadow-amber-500/30' };
      default: return { bg: 'bg-emerald-500', ring: 'ring-emerald-200', shadow: 'shadow-emerald-500/30' };
    }
  };

  const getStatusLabel = () => {
    switch (check.status) {
      case 'FAIL': return { text: 'FAIL', color: 'bg-rose-500' };
      case 'WARNING': return { text: 'WARNING', color: 'bg-amber-500' };
      default: return { text: 'PASS', color: 'bg-emerald-500' };
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect(check);
    // Scroll to the corresponding compliance card
    const cardElement = document.getElementById(`compliance-card-${check.id}`);
    if (cardElement) {
      cardElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const statusInfo = getStatusLabel();
  const colors = getColorClasses();
  const showTooltip = isHovered || isSelected;

  // Determine tooltip position based on marker location
  const tooltipOnLeft = x > 70;
  const tooltipOnTop = y > 70;

  return (
    <div
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`absolute transition-all duration-300 z-10 cursor-pointer`}
      style={{
        left: `${pixelX}px`,
        top: `${pixelY}px`,
        transform: 'translate(-50%, -50%)', // Center the marker on the coordinate
      }}
    >
      {/* Marker pin */}
      <div className="relative w-6 h-6 flex items-center justify-center">
        {/* Pulsing ring */}
        {(isSelected || isHovered) && (
          <div className={`absolute inset-0 rounded-full animate-ping opacity-50 ${colors.bg}`}></div>
        )}

        {/* Core pin */}
        <div className={`relative w-4 h-4 rounded-full shadow-lg border-2 border-white ${colors.bg} ${colors.shadow} ${isSelected ? 'scale-125' : isHovered ? 'scale-110' : 'scale-100'} transition-transform`}></div>
      </div>

      {/* Tooltip - positioned dynamically based on marker location */}
      {showTooltip && (
        <div
          className={`absolute bg-white text-slate-900 text-xs py-2.5 px-3 rounded-lg z-30 pointer-events-none shadow-xl border border-slate-100 min-w-[160px] max-w-[220px]`}
          style={{
            ...(tooltipOnTop
              ? { bottom: '100%', marginBottom: '8px' }
              : { top: '100%', marginTop: '8px' }),
            ...(tooltipOnLeft
              ? { right: '50%', transform: 'translateX(50%)' }
              : { left: '50%', transform: 'translateX(-50%)' }),
          }}
        >
          <div className="flex items-center gap-1.5 mb-1.5">
            <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold text-white ${statusInfo.color}`}>{statusInfo.text}</span>
            <span className="text-slate-400 text-[9px] uppercase">{check.category}</span>
          </div>
          <div className="font-medium text-slate-800 text-[11px] mb-1">{check.name}</div>
          <div className="text-slate-500 text-[10px] leading-relaxed line-clamp-2">{check.feedback}</div>
          {/* Tooltip arrow */}
          <div
            className={`absolute w-3 h-3 bg-white rotate-45 border-slate-100 ${tooltipOnTop ? 'bottom-[-6px] border-r border-b' : 'top-[-6px] border-l border-t'
              }`}
            style={{
              ...(tooltipOnLeft ? { right: 'calc(50% - 6px)' } : { left: 'calc(50% - 6px)' }),
            }}
          ></div>
        </div>
      )}
    </div>
  );
};

export const ImageWorkspace: React.FC<ImageWorkspaceProps> = ({
  imageSrc,
  analysisResult,
  selectedCheck,
  isProcessing,
  mode,
  onUpload,
  onSelectCheck,
  onEditImage,
  suggestedPrompt,
  onPromptConsumed
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [editPrompt, setEditPrompt] = useState('');
  const [imageDimensions, setImageDimensions] = useState<ImageDimensions>({ width: 0, height: 0 });

  // Update image dimensions when image loads or resizes
  const updateImageDimensions = useCallback(() => {
    if (imageRef.current) {
      const rect = imageRef.current.getBoundingClientRect();
      setImageDimensions({ width: rect.width, height: rect.height });
    }
  }, []);

  // Handle image load
  const handleImageLoad = () => {
    updateImageDimensions();
  };

  // Update dimensions on window resize
  useEffect(() => {
    window.addEventListener('resize', updateImageDimensions);
    return () => window.removeEventListener('resize', updateImageDimensions);
  }, [updateImageDimensions]);

  // Automatically populate the input field when a suggested prompt is received
  useEffect(() => {
    if (suggestedPrompt) {
      setEditPrompt(suggestedPrompt);
      onPromptConsumed();
    }
  }, [suggestedPrompt, onPromptConsumed]);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      onUpload(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editPrompt.trim()) {
      onEditImage(editPrompt);
      setEditPrompt('');
    }
  };

  if (!imageSrc) {
    return (
      <div
        className="h-full w-full flex flex-col items-center justify-center border border-dashed border-slate-200 rounded-2xl bg-gradient-to-br from-white via-slate-50/50 to-white hover:border-slate-300 hover:bg-slate-50/50 transition-all duration-300 cursor-pointer p-8 text-center group"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="w-16 h-16 bg-gradient-to-br from-slate-100 to-white rounded-2xl flex items-center justify-center mb-5 shadow-sm border border-slate-100 group-hover:scale-105 group-hover:shadow-md transition-all duration-300">
          <svg className="w-7 h-7 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
        </div>
        <h3 className="text-sm font-semibold text-slate-700 mb-1.5">Drop your label here</h3>
        <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
          Supports PNG, JPG, and WebP formats
        </p>
        <div className="mt-5 flex items-center gap-2 text-[11px] text-slate-400">
          <div className="w-1 h-1 rounded-full bg-slate-300"></div>
          <span>or click to browse</span>
          <div className="w-1 h-1 rounded-full bg-slate-300"></div>
        </div>
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onUpload(file);
          }}
        />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full flex items-start justify-center bg-gray-100/50 overflow-auto p-4 md:p-6">
      {/* Subtle grid pattern background */}
      <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>

      <div className="relative shadow-2xl rounded-xl overflow-hidden flex-none group ring-1 ring-black/5">
        <img
          ref={imageRef}
          src={imageSrc}
          alt="Label Analysis"
          onLoad={handleImageLoad}
          style={{ width: '1024px', maxWidth: 'none' }}
          className={`block h-auto shadow-sm transition-all duration-500 ${isProcessing ? 'opacity-40 blur-sm' : 'opacity-100'}`}
        />

        {isProcessing && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-white/20 backdrop-blur-sm">
            <div className="w-10 h-10 border-2 border-slate-200 border-t-slate-600 rounded-full animate-spin mb-3"></div>
            <p className="text-xs font-medium text-slate-700 bg-white/90 px-4 py-2 rounded-full shadow-lg backdrop-blur-sm">
              {mode === 'design' ? 'Applying changes...' : 'Analyzing...'}
            </p>
          </div>
        )}

        {/* Overlay Markers - Only visible in Audit Mode */}
        {!isProcessing && mode === 'audit' && analysisResult && imageDimensions.width > 0 && (
          <div
            className="absolute top-0 left-0 z-10 pointer-events-none"
            style={{ width: '1024px', height: imageDimensions.height }}
          >
            {analysisResult.checks.map((check) => (
              <div key={check.id} className="pointer-events-auto">
                <Marker
                  check={check}
                  isSelected={selectedCheck?.id === check.id}
                  onSelect={onSelectCheck}
                  imageDimensions={imageDimensions}
                />
              </div>
            ))}
          </div>
        )}

        {/* Design Mode Overlay - Input Field */}
        {!isProcessing && mode === 'design' && (
          <div className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex flex-col items-center justify-end h-40 transition-opacity duration-300">
            <form onSubmit={handleEditSubmit} className="w-full max-w-lg relative">
              <input
                type="text"
                value={editPrompt}
                onChange={(e) => setEditPrompt(e.target.value)}
                placeholder="Describe your edit..."
                className="block w-full pl-4 pr-12 py-3 border-none rounded-xl leading-5 bg-white/95 backdrop-blur text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-white/50 shadow-2xl text-sm"
                autoFocus
              />
              <button
                type="submit"
                disabled={!editPrompt.trim()}
                className="absolute inset-y-1.5 right-1.5 flex items-center justify-center px-3 rounded-lg bg-slate-900 text-white font-medium hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
            </form>
          </div>
        )}

        {/* Change Image Button */}
        {!isProcessing && (
          <button
            onClick={() => fileInputRef.current?.click()}
            className="absolute top-3 right-3 bg-white/90 hover:bg-white text-slate-600 p-2 rounded-lg shadow-sm text-xs font-medium z-30 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-all hover:shadow-md"
            title="Upload new image"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
            <span>Replace</span>
          </button>
        )}
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onUpload(file);
          }}
        />
      </div>
    </div>
  );
};
