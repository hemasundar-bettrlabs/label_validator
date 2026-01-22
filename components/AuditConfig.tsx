
import React, { useState } from 'react';
import { AuditOptions, RegulationStandard, RuleCategory } from '../types';
import { getRegulatoryRequirements } from '../services/regulatoryStore';

interface AuditConfigProps {
  onStartAudit: (options: AuditOptions) => void;
  onCancel: () => void;
}

export const AuditConfig: React.FC<AuditConfigProps> = ({ onStartAudit, onCancel }) => {
  const [standard, setStandard] = useState<RegulationStandard>('FSSAI');
  const [categories, setCategories] = useState<RuleCategory[]>([
    'Legal', 'Ingredients', 'Spelling', 'Regulatory', 'Fonts', 'Barcodes', 'Branding'
  ]);

  const toggleCategory = (cat: RuleCategory) => {
    if (categories.includes(cat)) {
      setCategories(categories.filter(c => c !== cat));
    } else {
      setCategories([...categories, cat]);
    }
  };

  // Get regulatory info from the store
  const selectedRegulation = getRegulatoryRequirements(standard);
  const mandatoryChecks = selectedRegulation.requirements.filter(r => r.mandatory).length;

  const regulations = [
    { id: 'FSSAI' as RegulationStandard, name: 'FSSAI', region: 'India', desc: 'Food Safety & Standards Act', icon: '🇮🇳' },
    { id: 'FDA' as RegulationStandard, name: 'FDA', region: 'USA', desc: 'CFR Title 21', icon: '🇺🇸' },
    { id: 'EU_FIC' as RegulationStandard, name: 'EU FIC', region: 'Europe', desc: 'Regulation 1169/2011', icon: '🇪🇺' },
    { id: 'GENERAL' as RegulationStandard, name: 'General', region: 'Global', desc: 'Best practices', icon: '🌐' },
  ];

  const categoryList: RuleCategory[] = ['Spelling', 'Legal', 'Regulatory', 'Ingredients', 'Fonts', 'Branding', 'Barcodes'];

  const getCategoryDescription = (cat: RuleCategory): string => {
    switch (cat) {
      case 'Spelling': return 'Typos & grammar';
      case 'Legal': return 'Name, address, MRP';
      case 'Regulatory': return 'Symbols, licenses, dates';
      case 'Ingredients': return 'List, allergens, additives';
      case 'Fonts': return 'Size & legibility';
      case 'Branding': return 'Logos & colors';
      case 'Barcodes': return 'Scannable & zones';
      default: return '';
    }
  };

  return (
    <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-slate-100 z-40 flex items-center justify-center p-6 animate-fade-in">
      <div className="max-w-xl w-full">
        {/* Header */}
        <div className="mb-6 text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-slate-100 to-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-sm border border-slate-100">
            <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
          </div>
          <h2 className="text-lg font-semibold text-slate-800">Compliance Audit Setup</h2>
          <p className="text-xs text-slate-400 mt-1">Configure regulatory standard and validation scope</p>
        </div>

        {/* Regulation Standard Selector */}
        <div className="mb-5">
          <label className="block text-[11px] font-semibold text-slate-400 mb-2 uppercase tracking-wide">Regulatory Standard</label>
          <div className="grid grid-cols-2 gap-2">
            {regulations.map((reg) => (
              <div
                key={reg.id}
                onClick={() => setStandard(reg.id as RegulationStandard)}
                className={`p-3 rounded-xl border cursor-pointer transition-all duration-200 ${
                  standard === reg.id
                    ? 'border-slate-900 bg-slate-900 text-white shadow-lg'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-xs font-semibold ${standard === reg.id ? 'text-white' : 'text-slate-700'}`}>{reg.name}</span>
                  <span className={`text-[10px] ${standard === reg.id ? 'text-slate-400' : 'text-slate-400'}`}>{reg.region}</span>
                </div>
                <p className={`text-[10px] ${standard === reg.id ? 'text-slate-400' : 'text-slate-400'}`}>{reg.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Categories Toggles */}
        <div className="mb-8">
          <label className="block text-[11px] font-semibold text-slate-400 mb-2.5 uppercase tracking-wide">Active Checks</label>
          <div className="flex flex-wrap gap-2">
            {categoryList.map((cat) => (
              <button
                key={cat}
                onClick={() => toggleCategory(cat)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  categories.includes(cat)
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                }`}
              >
                {categories.includes(cat) && (
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                )}
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-2.5 px-4 bg-white border border-slate-200 text-slate-600 text-xs font-medium rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={() => onStartAudit({ standard, categories })}
            className="flex-[2] py-2.5 px-4 bg-slate-900 text-white text-xs font-semibold rounded-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-lg shadow-slate-900/20"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
            Start Audit
          </button>
        </div>
      </div>
    </div>
  );
};
