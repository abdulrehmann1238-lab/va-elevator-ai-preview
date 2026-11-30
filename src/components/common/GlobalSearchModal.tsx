import React, { useState, useEffect } from 'react';
import { useApp } from '../../contexts/AppContext';
import {
  Search,
  X,
  FileText,
  MessageSquare,
  Sparkles,
  Layers,
  ArrowRight,
  BookOpen,
} from 'lucide-react';

export const GlobalSearchModal: React.FC = () => {
  const {
    isGlobalSearchOpen,
    closeGlobalSearch,
    documents,
    openDocumentPreview,
    navigate,
    templates,
    generatedDocuments,
  } = useApp();

  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isGlobalSearchOpen) {
      setQuery('');
    }
  }, [isGlobalSearchOpen]);

  if (!isGlobalSearchOpen) return null;

  const q = query.toLowerCase().trim();

  // Filter results
  const matchedDocs = q
    ? documents.filter(
        d =>
          d.title.toLowerCase().includes(q) ||
          d.filename.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q)
      )
    : documents.slice(0, 4);

  const matchedTemplates = q
    ? templates.filter(
        t =>
          t.name.toLowerCase().includes(q) ||
          t.type.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q)
      )
    : templates.slice(0, 2);

  const matchedGenerated = q
    ? generatedDocuments.filter(
        g =>
          g.title.toLowerCase().includes(q) ||
          g.customerName?.toLowerCase().includes(q) ||
          g.type.toLowerCase().includes(q)
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div
        className="w-full max-w-2xl bg-white rounded-2xl shadow-dropdown border border-[#E7E5DF] overflow-hidden flex flex-col max-h-[80vh]"
        onClick={e => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-[#E7E5DF] bg-[#F7F6F2]">
          <Search className="w-5 h-5 text-[#647F91] mr-3" />
          <input
            type="text"
            placeholder="Search documents, procedures, rates, templates, or ask AI..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent border-none outline-none text-[#252B33] text-sm sm:text-base placeholder:text-[#737A83]"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-[#737A83] hover:text-[#252B33] rounded mr-2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono bg-white border border-[#E7E5DF] rounded text-[#737A83]">
            ESC
          </kbd>
        </div>

        {/* Results Body */}
        <div className="overflow-y-auto p-4 space-y-5 divide-y divide-[#E7E5DF]">
          {/* Ask AI Quick Link */}
          {query && (
            <div className="pt-1">
              <button
                onClick={() => {
                  closeGlobalSearch();
                  navigate('assistant');
                }}
                className="w-full flex items-center justify-between p-3 rounded-xl bg-[#263C50]/5 hover:bg-[#263C50]/10 border border-[#263C50]/20 text-[#263C50] transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-[#263C50] text-white flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold">Ask VA Elevator Assistant</p>
                    <p className="text-xs text-[#737A83]">Search AI knowledge base for &ldquo;{query}&rdquo;</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#263C50]" />
              </button>
            </div>
          )}

          {/* Knowledge Documents */}
          <div className="pt-3">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-semibold text-[#737A83] uppercase tracking-wider flex items-center">
                <FileText className="w-3.5 h-3.5 mr-1.5" />
                Knowledge Documents ({matchedDocs.length})
              </h4>
              <button
                onClick={() => {
                  closeGlobalSearch();
                  navigate('library');
                }}
                className="text-xs text-[#647F91] hover:underline"
              >
                View Library
              </button>
            </div>

            {matchedDocs.length === 0 ? (
              <p className="text-xs text-[#737A83] italic py-2">No documents found matching &ldquo;{query}&rdquo;.</p>
            ) : (
              <div className="space-y-1.5">
                {matchedDocs.map(doc => (
                  <div
                    key={doc.id}
                    onClick={() => {
                      closeGlobalSearch();
                      openDocumentPreview(doc);
                    }}
                    className="flex items-center justify-between p-2.5 rounded-lg hover:bg-[#F7F6F2] cursor-pointer group transition-colors"
                  >
                    <div className="flex items-center space-x-3 min-w-0">
                      <div className="w-8 h-8 rounded bg-white border border-[#E7E5DF] flex items-center justify-center text-xs font-bold text-[#647F91] group-hover:border-[#263C50]/30">
                        {doc.format.toUpperCase()}
                      </div>
                      <div className="truncate">
                        <p className="text-sm font-medium text-[#252B33] group-hover:text-[#263C50] truncate">
                          {doc.title}
                        </p>
                        <p className="text-xs text-[#737A83]">{doc.category} • {doc.size}</p>
                      </div>
                    </div>
                    <span className="text-xs text-[#647F91] opacity-0 group-hover:opacity-100 transition-opacity">
                      Preview
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Templates */}
          {matchedTemplates.length > 0 && (
            <div className="pt-3">
              <h4 className="text-xs font-semibold text-[#737A83] uppercase tracking-wider flex items-center mb-2">
                <Layers className="w-3.5 h-3.5 mr-1.5" />
                Document Templates
              </h4>
              <div className="space-y-1.5">
                {matchedTemplates.map(tpl => (
                  <div
                    key={tpl.id}
                    onClick={() => {
                      closeGlobalSearch();
                      navigate('generator');
                    }}
                    className="flex items-center justify-between p-2.5 rounded-lg hover:bg-[#F7F6F2] cursor-pointer group transition-colors"
                  >
                    <div className="flex items-center space-x-3 truncate">
                      <BookOpen className="w-4 h-4 text-[#B48C65]" />
                      <div className="truncate">
                        <p className="text-sm font-medium text-[#252B33] group-hover:text-[#263C50] truncate">
                          {tpl.name}
                        </p>
                        <p className="text-xs text-[#737A83] truncate">{tpl.description}</p>
                      </div>
                    </div>
                    <span className="text-xs text-[#263C50] font-medium">Use in Studio</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Generated Documents */}
          {matchedGenerated.length > 0 && (
            <div className="pt-3">
              <h4 className="text-xs font-semibold text-[#737A83] uppercase tracking-wider flex items-center mb-2">
                <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
                My Generated Documents
              </h4>
              <div className="space-y-1.5">
                {matchedGenerated.map(gen => (
                  <div
                    key={gen.id}
                    onClick={() => {
                      closeGlobalSearch();
                      navigate('my-documents');
                    }}
                    className="flex items-center justify-between p-2.5 rounded-lg hover:bg-[#F7F6F2] cursor-pointer group transition-colors"
                  >
                    <div className="truncate">
                      <p className="text-sm font-medium text-[#252B33] group-hover:text-[#263C50] truncate">
                        {gen.title}
                      </p>
                      <p className="text-xs text-[#737A83]">Client: {gen.customerName} • {gen.createdAt}</p>
                    </div>
                    <span className="text-xs text-[#647F91]">Open</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="p-3 bg-[#F0EFEA] border-t border-[#E7E5DF] flex items-center justify-between text-xs text-[#737A83]">
          <div className="flex items-center space-x-3">
            <span>Press <kbd className="px-1.5 py-0.5 bg-white border border-[#E7E5DF] rounded text-[10px]">Enter</kbd> to open</span>
            <span>Use <kbd className="px-1.5 py-0.5 bg-white border border-[#E7E5DF] rounded text-[10px]">ESC</kbd> to close</span>
          </div>
          <span className="text-[11px] font-mono">248 Indexed Sources</span>
        </div>
      </div>
    </div>
  );
};
