import React, { useState } from 'react';
import { PDFViewer } from '@react-pdf/renderer';
import { AnalysisResult } from '../types';
import { ReportDocument } from './ReportDocument';

interface ReportViewProps {
    analysisResult: AnalysisResult | null;
    imageData?: string;
}

export const ReportView: React.FC<ReportViewProps> = ({ analysisResult, imageData }) => {
    const [metadata, setMetadata] = useState({
        brandName: analysisResult?.extractedMetadata?.brandName || '',
        productName: analysisResult?.extractedMetadata?.productName || '',
        fssaiCategory: analysisResult?.extractedMetadata?.fssaiCategory || '',
        licenseNo: analysisResult?.extractedMetadata?.licenseNo || '',
        sampleType: analysisResult?.extractedMetadata?.sampleType || 'Physical Pack',
        nipFormat: 'Per 100g and Per Serve',
        rdaBasis: '2000 kcal energy intake for an average adult',
        pdpArea: analysisResult?.extractedMetadata?.pdpArea || '', // In cm2
        minFontSize: '1.5 mm',
        claims: 'High Protein / No Added Sugar',
        claimsBasis: analysisResult?.extractedMetadata?.claimsBasis || 'Verified against FSSAI standards.',
        nablReportId: analysisResult?.extractedMetadata?.nablReportId || '',
        saltSugarWarning: 'None required',
        regulatoryConsultant: ''
    });

    if (!analysisResult) return <div className="p-10 text-center text-slate-400">No analysis data available to generate report.</div>;

    const handleInputChange = (field: string, value: string) => {
        setMetadata(prev => ({ ...prev, [field]: value }));
    };

    return (
        <div className="flex h-full w-full bg-slate-100 overflow-hidden">

            {/* LEFT PANEL: Editable Metadata */}
            <div className="w-1/3 min-w-[320px] bg-white border-r border-slate-200 overflow-y-auto p-6 z-10 shadow-lg">
                <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                    Report Details
                </h2>
                <p className="text-xs text-slate-500 mb-6">
                    Edit the details below. The PDF on the right will update automatically.
                </p>

                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Brand Name</label>
                        <input type="text" className="w-full p-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Enter Brand Name" value={metadata.brandName} onChange={e => handleInputChange('brandName', e.target.value)} />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Product Name</label>
                        <input type="text" className="w-full p-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Enter Product Name" value={metadata.productName} onChange={e => handleInputChange('productName', e.target.value)} />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">FSSAI Category</label>
                            <input type="text" className="w-full p-2 border border-slate-200 rounded-lg text-sm" value={metadata.fssaiCategory} onChange={e => handleInputChange('fssaiCategory', e.target.value)} />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">License No</label>
                            <input type="text" className="w-full p-2 border border-slate-200 rounded-lg text-sm" value={metadata.licenseNo} onChange={e => handleInputChange('licenseNo', e.target.value)} />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Sample Type</label>
                        <select className="w-full p-2 border border-slate-200 rounded-lg text-sm" value={metadata.sampleType} onChange={e => handleInputChange('sampleType', e.target.value)}>
                            <option>Physical Pack</option>
                            <option>Digital Artwork</option>
                            <option>Mockup</option>
                        </select>
                    </div>

                    <div className="pt-4 border-t border-slate-100">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-3">Technical Details</h3>
                        <div className="space-y-3">
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Calculated PDP Area (cm²)</label>
                                <input type="text" className="w-full p-2 border border-slate-200 rounded-lg text-sm" value={metadata.pdpArea} onChange={e => handleInputChange('pdpArea', e.target.value)} />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">NABL Report ID</label>
                                <input type="text" className="w-full p-2 border border-slate-200 rounded-lg text-sm" value={metadata.nablReportId} onChange={e => handleInputChange('nablReportId', e.target.value)} />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Regulatory Consultant</label>
                                <input type="text" className="w-full p-2 border border-slate-200 rounded-lg text-sm" value={metadata.regulatoryConsultant} onChange={e => handleInputChange('regulatoryConsultant', e.target.value)} />
                            </div>
                        </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100">
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Claim Validation Note</label>
                        <textarea className="w-full p-2 border border-slate-200 rounded-lg text-sm h-20 resize-none" value={metadata.claimsBasis} onChange={e => handleInputChange('claimsBasis', e.target.value)} />
                    </div>
                </div>
            </div>

            {/* RIGHT PANEL: Live PDF Preview */}
            <div className="flex-1 bg-slate-500/10 flex items-center justify-center overflow-hidden">
                <PDFViewer className="w-full h-full border-none" showToolbar={true}>
                    <ReportDocument
                        analysisResult={analysisResult}
                        metadata={metadata}
                        imageData={imageData}
                    />
                </PDFViewer>
            </div>

        </div>
    );
};

