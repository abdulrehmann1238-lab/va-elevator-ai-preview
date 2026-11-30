import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { KnowledgeDocument } from '../../types';
import {
  Search,
  FileText,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Layers,
  Clock,
  TrendingUp,
  Tag,
  CheckCircle2,
} from 'lucide-react';

export const KnowledgeSearchPage: React.FC = () => {
  const { documents, openDocumentPreview, createConversation } = useApp();
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All Documents');

  const popularSearches = [
    'modernization',
    'safety requirements',
    'service pricing',
    'public bid',
    'eVA registration',
    'maintenance procedures',
  ];

  const filterTabs = [
    'All Documents',
    'Operations & Procedures',
    'Pricing & Estimating',
    'Safety & Compliance',
    'Government Contracting',
    'Proposals & Templates',
  ];

  const cleanQuery = query.toLowerCase().trim();

  // Search logic with relevance scoring
  const searchResults = documents
    .map(doc => {
      let score = 0;
      const titleMatch = doc.title.toLowerCase().includes(cleanQuery);
      const filenameMatch = doc.filename.toLowerCase().includes(cleanQuery);
      const excerptMatch = doc.excerpt?.toLowerCase().includes(cleanQuery);
      const descMatch = doc.description.toLowerCase().includes(cleanQuery);

      if (titleMatch) score += 40;
      if (filenameMatch) score += 30;
      if (excerptMatch) score += 20;
      if (descMatch) score += 10;

      // Section matches
      doc.sections?.forEach(s => {
        if (s.title.toLowerCase().includes(cleanQuery)) score += 15;
        if (s.content.toLowerCase().includes(cleanQuery)) score += 10;
      });

      return {
        ...doc,
        relevanceScore: Math.min(score, 99),
      };
    })
    .filter(doc => {
      if (activeFilter !== 'All Documents' && doc.category !== activeFilter) return false;
      if (!cleanQuery) return true;
      return (doc.relevanceScore || 0) > 0;
    })
    .sort((a, b) => {
      if (cleanQuery) {
        return (b.relevanceScore || 0) - (a.relevanceScore || 0);
      }
      return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
    });

  // Highlight matching text helper
  const highlightMatch = (text: string, q: string) => {
    if (!q) return text;
    const parts = text.split(new RegExp(`(${q})`, 'gi'));
    return (
      <>
        {parts.map((part, i) =>
          part.toLowerCase() === q.toLowerCase() ? (
            <mark key={i} className="bg-[#B48C65]/25 text-[#263C50] font-semibold px-0.5 rounded">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </>
    );
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in font-sans">
      {/* Header */}
      <div className="bg-gradient-to-r from-white to-[#F0EFEA] p-6 sm:p-8 rounded-2xl border border-[#E7E5DF] shadow-subtle space-y-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#66866E]" />
            <span className="text-xs font-semibold text-[#647F91] uppercase tracking-wider">
              Semantic Search Engine
            </span>
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#263C50]">
            Find Anything Across Your Knowledge Base.
          </h1>
          <p className="text-sm text-[#737A83]">
            Deep full-text search across all 248 manuals, operating standards, and pricing matrices.
          </p>
        </div>

        {/* Large Search Input */}
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search keywords, elevator terms, ASME codes, hourly rates, or bid checklists..."
            className="w-full pl-12 pr-4 py-3.5 bg-white border border-[#E7E5DF] focus:border-[#263C50] rounded-2xl text-sm sm:text-base text-[#252B33] outline-none shadow-xs transition-colors"
          />
          <Search className="w-5 h-5 text-[#647F91] absolute left-4 top-1/2 -translate-y-1/2" />
        </div>

        {/* Popular Searches Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-semibold text-[#737A83] flex items-center mr-1">
            <TrendingUp className="w-3.5 h-3.5 mr-1 text-[#B48C65]" />
            Popular:
          </span>
          {popularSearches.map((term, i) => (
            <button
              key={i}
              onClick={() => setQuery(term)}
              className="px-2.5 py-1 bg-white hover:bg-[#F0EFEA] border border-[#E7E5DF] rounded-lg text-xs font-medium text-[#263C50] transition-colors"
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 bg-white p-3 rounded-xl border border-[#E7E5DF] shadow-xs">
        {filterTabs.map((tab, i) => (
          <button
            key={i}
            onClick={() => setActiveFilter(tab)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              activeFilter === tab
                ? 'bg-[#263C50] text-white shadow-2xs'
                : 'bg-[#F7F6F2] hover:bg-[#F0EFEA] text-[#737A83] hover:text-[#252B33]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Search Results Feed */}
      <div className="space-y-4">
        {cleanQuery && (
          <div className="flex items-center justify-between text-xs text-[#737A83] px-1">
            <span>
              Showing {searchResults.length} documents matching &ldquo;
              <strong className="text-[#263C50]">{cleanQuery}</strong>&rdquo;
            </span>
            <button
              onClick={() => createConversation(cleanQuery)}
              className="text-xs font-semibold text-[#263C50] hover:underline flex items-center"
            >
              <Sparkles className="w-3.5 h-3.5 mr-1 text-[#B48C65]" />
              Ask AI about this topic
            </button>
          </div>
        )}

        {searchResults.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E7E5DF] p-12 text-center space-y-3">
            <Search className="w-10 h-10 text-[#737A83] mx-auto opacity-40" />
            <h4 className="font-display font-bold text-base text-[#263C50]">
              No documents matched your query
            </h4>
            <p className="text-xs text-[#737A83] max-w-sm mx-auto">
              Try searching with broader terms like &ldquo;safety&rdquo;, &ldquo;modernization&rdquo;,
              or &ldquo;pricing&rdquo;.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {searchResults.map(doc => (
              <div
                key={doc.id}
                onClick={() => openDocumentPreview(doc)}
                className="bg-white hover:bg-[#F7F6F2]/60 p-5 rounded-2xl border border-[#E7E5DF] hover:border-[#263C50]/40 transition-all shadow-xs cursor-pointer group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div className="flex items-center space-x-2.5">
                    <span className="w-7 h-7 rounded-lg bg-[#F7F6F2] border border-[#E7E5DF] font-bold text-xs text-[#263C50] flex items-center justify-center font-mono">
                      {doc.format.toUpperCase()}
                    </span>
                    <h3 className="font-display font-bold text-sm sm:text-base text-[#263C50] group-hover:text-[#1C2E3E]">
                      {highlightMatch(doc.title, cleanQuery)}
                    </h3>
                  </div>

                  <div className="flex items-center space-x-2">
                    {cleanQuery && doc.relevanceScore && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#66866E]/15 text-[#66866E]">
                        {doc.relevanceScore}% Match
                      </span>
                    )}
                    <span className="text-[11px] text-[#737A83] font-medium bg-[#F0EFEA] px-2.5 py-0.5 rounded-full">
                      {doc.category}
                    </span>
                  </div>
                </div>

                {/* Excerpt with highlights */}
                <p className="text-xs sm:text-sm text-[#737A83] leading-relaxed line-clamp-2">
                  {highlightMatch(doc.excerpt || doc.description, cleanQuery)}
                </p>

                {/* Footer metadata */}
                <div className="mt-3 pt-3 border-t border-[#E7E5DF] flex items-center justify-between text-[11px] text-[#737A83]">
                  <div className="flex items-center space-x-3">
                    <span className="font-mono text-[#252B33]">{doc.filename}</span>
                    <span>•</span>
                    <span>{doc.size}</span>
                    <span>•</span>
                    <span>Updated {doc.lastUpdated}</span>
                  </div>

                  <span className="font-semibold text-[#263C50] group-hover:underline flex items-center">
                    <span>Open Document</span>
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
