import React from 'react';
import { useApp } from '../../contexts/AppContext';
import {
  X,
  Download,
  Copy,
  Calendar,
  Layers,
  FileText,
  Check,
  ShieldCheck,
  ExternalLink,
} from 'lucide-react';

export const DocumentPreviewModal: React.FC = () => {
  const { previewDocument, closeDocumentPreview, showToast } = useApp();
  const [copied, setCopied] = React.useState(false);

  if (!previewDocument) return null;

  const handleCopyName = () => {
    navigator.clipboard.writeText(previewDocument.filename);
    setCopied(true);
    showToast(`Copied "${previewDocument.filename}" to clipboard.`);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    showToast(`Downloading "${previewDocument.filename}"...`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/50 backdrop-blur-xs animate-fade-in">
      <div
        className="w-full max-w-3xl bg-white rounded-2xl sm:rounded-3xl shadow-dropdown border border-[#E7E5DF] overflow-hidden flex flex-col max-h-[90vh]"
        onClick={e => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="px-5 py-4 border-b border-[#E7E5DF] flex items-center justify-between bg-[#F7F6F2]">
          <div className="flex items-center space-x-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-white border border-[#E7E5DF] flex items-center justify-center font-bold text-xs text-[#263C50] shadow-xs flex-shrink-0">
              {previewDocument.format.toUpperCase()}
            </div>
            <div className="min-w-0">
              <h3 className="font-display font-bold text-base text-[#263C50] truncate">
                {previewDocument.title}
              </h3>
              <p className="text-xs text-[#737A83] truncate font-mono">
                {previewDocument.filename}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopyName}
              title="Copy filename"
              className="p-2 text-[#737A83] hover:text-[#252B33] hover:bg-white rounded-lg transition-colors border border-transparent hover:border-[#E7E5DF]"
            >
              {copied ? <Check className="w-4 h-4 text-[#66866E]" /> : <Copy className="w-4 h-4" />}
            </button>
            <button
              onClick={handleDownload}
              title="Download file"
              className="p-2 text-[#263C50] hover:bg-white rounded-lg transition-colors border border-transparent hover:border-[#E7E5DF]"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              onClick={closeDocumentPreview}
              className="p-2 text-[#737A83] hover:text-[#252B33] hover:bg-white rounded-lg transition-colors border border-transparent hover:border-[#E7E5DF]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Metadata Strip */}
        <div className="px-5 py-2.5 bg-[#F0EFEA] border-b border-[#E7E5DF] flex flex-wrap items-center gap-4 text-xs text-[#737A83]">
          <div className="flex items-center space-x-1.5">
            <Layers className="w-3.5 h-3.5 text-[#647F91]" />
            <span className="font-medium text-[#252B33]">{previewDocument.category}</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#647F91]" />
            <span>Updated: {previewDocument.lastUpdated}</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="font-mono text-[11px] bg-white px-2 py-0.5 rounded border border-[#E7E5DF] text-[#263C50]">
              {previewDocument.version}
            </span>
          </div>
          <div className="ml-auto flex items-center space-x-1 text-[#66866E] font-medium text-[11px]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{previewDocument.indexingStatus}</span>
          </div>
        </div>

        {/* Body Preview */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm text-[#252B33] bg-white">
          {/* Description summary */}
          <div className="p-4 rounded-xl bg-[#F7F6F2] border border-[#E7E5DF] space-y-1">
            <h4 className="text-xs font-bold text-[#263C50] uppercase tracking-wider">
              Document Abstract & Purpose
            </h4>
            <p className="text-xs text-[#737A83] leading-relaxed">
              {previewDocument.description}
            </p>
          </div>

          {/* Key Excerpt */}
          {previewDocument.excerpt && (
            <div className="border-l-3 border-[#263C50] pl-4 py-1 space-y-1">
              <span className="text-[10px] uppercase font-bold text-[#B48C65] tracking-wider">
                Indexed Key Excerpt
              </span>
              <p className="text-xs sm:text-sm font-medium text-[#252B33] italic leading-relaxed">
                &ldquo;{previewDocument.excerpt}&rdquo;
              </p>
            </div>
          )}

          {/* Structured Document Sections */}
          {previewDocument.sections && previewDocument.sections.length > 0 ? (
            <div className="space-y-4 pt-2">
              <h4 className="text-xs font-bold text-[#737A83] uppercase tracking-wider border-b border-[#E7E5DF] pb-2">
                Document Sections & Content
              </h4>
              {previewDocument.sections.map((sec, idx) => (
                <div key={idx} className="space-y-1.5">
                  <h5 className="font-display font-semibold text-sm text-[#263C50]">
                    {sec.title}
                  </h5>
                  <p className="text-xs sm:text-sm text-[#737A83] leading-relaxed whitespace-pre-line">
                    {sec.content}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold text-[#737A83] uppercase tracking-wider border-b border-[#E7E5DF] pb-2">
                Operational Overview
              </h4>
              <p className="text-xs sm:text-sm text-[#737A83] leading-relaxed">
                This document serves as an official technical reference for VA Elevator employees. All procedures,
                specifications, and guidelines outlined within must be observed in full accordance with ASME
                A17.1 elevator safety standards and Virginia Department of Labor and Industry (DOLI) safety
                regulations.
              </p>
              <div className="p-3 bg-[#F7F6F2] rounded-lg text-xs font-mono text-[#737A83]">
                Full digital binary stream indexed in local enterprise knowledge store.
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom Actions */}
        <div className="px-5 py-3.5 bg-[#F7F6F2] border-t border-[#E7E5DF] flex items-center justify-between">
          <span className="text-xs text-[#737A83]">
            Simulated document viewer • 100% Client-side demo
          </span>
          <div className="flex items-center space-x-2">
            <button
              onClick={closeDocumentPreview}
              className="px-4 py-2 text-xs font-medium text-[#252B33] hover:bg-[#EFECE6] rounded-xl transition-colors"
            >
              Close
            </button>
            <button
              onClick={handleDownload}
              className="px-4 py-2 text-xs font-semibold bg-[#263C50] hover:bg-[#1C2E3E] text-white rounded-xl shadow-xs transition-colors flex items-center space-x-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download File</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
