import React from 'react';
import { ComplianceRule, CheckStatus } from '../types';

interface ComplianceCardProps {
  check: ComplianceRule;
  isSelected: boolean;
  onClick: () => void;
  onFix: (check: ComplianceRule) => void;
}

export const ComplianceCard: React.FC<ComplianceCardProps> = ({ check, isSelected, onClick, onFix }) => {
  const getStatusStyles = (status: CheckStatus) => {
    switch (status) {
      case CheckStatus.PASS: return {
        badge: 'bg-emerald-500 text-white',
        border: isSelected ? 'border-emerald-400' : 'border-emerald-100/50',
        bg: 'from-emerald-50/50 to-white'
      };
      case CheckStatus.FAIL: return {
        badge: 'bg-rose-500 text-white',
        border: isSelected ? 'border-rose-400' : 'border-rose-100/50',
        bg: 'from-rose-50/50 to-white'
      };
      case CheckStatus.WARNING: return {
        badge: 'bg-amber-500 text-white',
        border: isSelected ? 'border-amber-400' : 'border-amber-100/50',
        bg: 'from-amber-50/50 to-white'
      };
    }
  };

  const getIcon = (status: CheckStatus) => {
    switch (status) {
      case CheckStatus.PASS: return (
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
      );
      case CheckStatus.FAIL: return (
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
      );
      case CheckStatus.WARNING: return (
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01" /></svg>
      );
    }
  };

  const styles = getStatusStyles(check.status);

  return (
    <div
      id={`compliance-card-${check.id}`}
      onClick={onClick}
      className={`relative p-3 rounded-xl border cursor-pointer transition-all duration-200 bg-gradient-to-br ${styles.bg} ${styles.border} ${isSelected ? 'shadow-md ring-1 ring-slate-200' : 'hover:shadow-sm hover:border-slate-200'
        }`}
    >
      <div className="flex items-start gap-2.5">
        <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${styles.badge}`}>
          {getIcon(check.status)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h4 className="font-medium text-slate-800 text-xs truncate">{check.name}</h4>
            <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wide shrink-0">{check.category}</span>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed line-clamp-2">
            {check.feedback}
          </p>


          {/* Action button removed */}
        </div>
      </div>
    </div>
  );
};
