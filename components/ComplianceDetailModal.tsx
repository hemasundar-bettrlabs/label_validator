import React, { useEffect, useRef } from 'react';
import { ComplianceRule, CheckStatus } from '../types';

interface ComplianceDetailModalProps {
    check: ComplianceRule;
    isOpen: boolean;
    onClose: () => void;
    onFix: (check: ComplianceRule) => void;
}

export const ComplianceDetailModal: React.FC<ComplianceDetailModalProps> = ({ check, isOpen, onClose, onFix }) => {
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };

        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        }

        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const handleBackdropClick = (e: React.MouseEvent) => {
        if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
            onClose();
        }
    };

    const getStatusStyles = (status: CheckStatus) => {
        switch (status) {
            case CheckStatus.PASS: return {
                bg: 'bg-emerald-50', text: 'text-emerald-700', iconBg: 'bg-emerald-500',
                border: 'border-emerald-100'
            };
            case CheckStatus.FAIL: return {
                bg: 'bg-rose-50', text: 'text-rose-700', iconBg: 'bg-rose-500',
                border: 'border-rose-100'
            };
            case CheckStatus.WARNING: return {
                bg: 'bg-amber-50', text: 'text-amber-700', iconBg: 'bg-amber-500',
                border: 'border-amber-100'
            };
        }
    };

    const getIcon = (status: CheckStatus) => {
        switch (status) {
            case CheckStatus.PASS: return (
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
            );
            case CheckStatus.FAIL: return (
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
            );
            case CheckStatus.WARNING: return (
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01" /></svg>
            );
        }
    };

    const styles = getStatusStyles(check.status);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in" onClick={handleBackdropClick}>
            <div
                ref={modalRef}
                className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all animate-scale-in"
            >
                {/* Header */}
                <div className={`p-5 border-b ${styles.border} ${styles.bg} flex items-start gap-4`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${styles.iconBg}`}>
                        {getIcon(check.status)}
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center justify-between gap-2 mb-1">
                            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/60 ${styles.text}`}>
                                {check.status}
                            </span>
                            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                                {check.category}
                            </span>
                        </div>
                        <h3 className="font-bold text-slate-800 text-lg leading-tight">
                            {check.name}
                        </h3>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-600 transition-colors p-1"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>

                {/* Content */}
                <div className="p-6">
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Auditor Feedback</h4>
                    <div className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100 max-h-60 overflow-y-auto">
                        {check.feedback}
                    </div>

                    <div className="mt-6 flex justify-end gap-3">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 transition-colors"
                        >
                            Close
                        </button>
                        {check.status === CheckStatus.FAIL && (
                            <button
                                onClick={() => {
                                    onFix(check);
                                    onClose();
                                }}
                                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-xl flex items-center gap-2 shadow-lg shadow-slate-900/20 transition-all hover:scale-[1.02]"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                Fix with AI
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
