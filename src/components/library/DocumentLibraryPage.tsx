import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { DocumentCategory, FileFormat, KnowledgeDocument } from '../../types';
import {
  BookOpen,
  Search,
  Filter,
  UploadCloud,
  LayoutGrid,
  List,
  FileText,
  Download,
  Copy,
  ExternalLink,
  ShieldCheck,
  Calendar,
  Layers,
  ArrowUpDown,
  Check,
  TrendingUp,
  HardDrive,
} from 'lucide-react';
import { UploadModal } from './UploadModal';

export const DocumentLibraryPage: React.FC = () => {
  const {
    documents,
    openDocumentPreview,
    routeQueryParam,
    showToast,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(routeQueryParam || 'All');
  const [selectedFormat, setSelectedFormat] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'date' | 'name'>('date');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories: (string | DocumentCategory)[] = [
    'All',
    'Operations & Procedures',
    'Safety & Compliance',
    'Pricing & Estimating',
    'Proposals & Templates',
    'Government Contracting',
    'Company Policies',
    'Employee Handbook',
    'Vendor Information',
  ];

  const filteredDocs = documents
    .filter(doc => {
      if (selectedCategory !== 'All' && doc.category !== selectedCategory) return false;
      if (selectedFormat !== 'All' && doc.format !== selectedFormat.toLowerCase()) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          doc.title.toLowerCase().includes(q) ||
          doc.filename.toLowerCase().includes(q) ||
          doc.category.toLowerCase().includes(q) ||
          doc.description.toLowerCase().includes(q)
        );
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'name') return a.title.localeCompare(b.title);
      return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
    });

  const handleCopyFilename = (filename: string, id: string) => {
    navigator.clipboard.writeText(filename);
    setCopiedId(id);
    showToast(`Copied "${filename}" to clipboard.`);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownload = (filename: string) => {
    showToast(`Downloading "${filename}"...`);
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in font-sans">
      {/* Top Banner & Upload Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-[#E7E5DF] shadow-subtle">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#66866E]" />
            <span className="text-xs font-semibold text-[#647F91] uppercase tracking-wider">
              Central Intelligence Repository
            </span>
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#263C50]">
            Company Knowledge Library
          </h1>
          <p className="text-sm text-[#737A83]">
            Explore and manage the documents that power VA Elevator&apos;s knowledge assistant.
          </p>
        </div>

        <button
          onClick={() => setIsUploadOpen(true)}
          className="px-4 py-2.5 bg-[#263C50] hover:bg-[#1C2E3E] text-white text-xs sm:text-sm font-semibold rounded-xl shadow-subtle transition-all flex items-center space-x-2 self-start sm:self-auto cursor-pointer"
        >
          <UploadCloud className="w-4 h-4 text-[#B48C65]" />
          <span>Upload Document</span>
        </button>
      </div>

      {/* Top Summary Metrics Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="card-subtle p-4">
          <span className="text-[11px] text-[#737A83] block">Total Documents</span>
          <span className="font-display font-extrabold text-xl text-[#263C50] mt-0.5 block">248</span>
          <span className="text-[10px] text-[#66866E] font-medium">+14 added recently</span>
        </div>
        <div className="card-subtle p-4">
          <span className="text-[11px] text-[#737A83] block">Active Categories</span>
          <span className="font-display font-extrabold text-xl text-[#263C50] mt-0.5 block">8</span>
          <span className="text-[10px] text-[#737A83]">All operational departments</span>
        </div>
        <div className="card-subtle p-4">
          <span className="text-[11px] text-[#737A83] block">Recently Updated</span>
          <span className="font-display font-extrabold text-xl text-[#263C50] mt-0.5 block">14</span>
          <span className="text-[10px] text-[#647F91]">Past 30 days</span>
        </div>
        <div className="card-subtle p-4">
          <span className="text-[11px] text-[#737A83] block">Storage Environment</span>
          <span className="font-display font-bold text-sm text-[#263C50] mt-1 block truncate">
            Demo Local Storage
          </span>
          <span className="text-[10px] text-[#66866E] font-mono">100% Vector Indexed</span>
        </div>
      </div>

      {/* Filters and Search Strip */}
      <div className="bg-white p-4 rounded-2xl border border-[#E7E5DF] shadow-xs space-y-3">
        {/* Search input + view toggles */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#737A83] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by document title, filename, category or description..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#F7F6F2] focus:bg-white border border-[#E7E5DF] focus:border-[#263C50] rounded-xl text-xs text-[#252B33] outline-none"
            />
          </div>

          <div className="flex items-center space-x-2">
            {/* Format filter */}
            <select
              value={selectedFormat}
              onChange={e => setSelectedFormat(e.target.value)}
              className="px-3 py-2 bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl text-xs text-[#252B33] outline-none font-medium"
            >
              <option value="All">All Formats</option>
              <option value="PDF">PDF</option>
              <option value="DOCX">DOCX</option>
              <option value="XLSX">XLSX</option>
            </select>

            {/* Sort */}
            <button
              onClick={() => setSortBy(sortBy === 'date' ? 'name' : 'date')}
              className="px-3 py-2 bg-[#F7F6F2] hover:bg-[#F0EFEA] border border-[#E7E5DF] rounded-xl text-xs font-medium text-[#252B33] flex items-center space-x-1.5 transition-colors"
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-[#647F91]" />
              <span>Sort: {sortBy === 'date' ? 'Recent' : 'Name'}</span>
            </button>

            {/* Grid / List toggle */}
            <div className="flex items-center bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl p-0.5">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'grid' ? 'bg-white text-[#263C50] shadow-xs' : 'text-[#737A83]'
                }`}
                title="Grid view"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'list' ? 'bg-white text-[#263C50] shadow-xs' : 'text-[#737A83]'
                }`}
                title="List view"
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[#E7E5DF]">
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#263C50] text-white shadow-2xs'
                  : 'bg-[#F7F6F2] hover:bg-[#F0EFEA] text-[#737A83] hover:text-[#252B33]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Documents Grid or List */}
      {filteredDocs.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E7E5DF] p-12 text-center space-y-3">
          <BookOpen className="w-10 h-10 text-[#737A83] mx-auto opacity-40" />
          <h4 className="font-display font-bold text-base text-[#263C50]">
            No matching documents found
          </h4>
          <p className="text-xs text-[#737A83]">
            Try clearing your search terms or filter selections.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setSelectedFormat('All');
            }}
            className="px-3.5 py-1.5 bg-[#F0EFEA] hover:bg-[#E7E5DF] text-xs font-semibold text-[#263C50] rounded-lg transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        /* Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredDocs.map(doc => (
            <div
              key={doc.id}
              className="card-subtle p-5 flex flex-col justify-between hover:-translate-y-0.5 transition-all group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <span className="w-8 h-8 rounded-lg bg-[#F7F6F2] border border-[#E7E5DF] text-[#263C50] font-bold text-xs flex items-center justify-center font-mono">
                      {doc.format.toUpperCase()}
                    </span>
                    <span className="text-[10px] font-mono text-[#737A83] bg-[#F7F6F2] px-2 py-0.5 rounded border border-[#E7E5DF]">
                      {doc.version}
                    </span>
                  </div>
                  <span className="inline-flex items-center text-[10px] text-[#66866E] font-semibold bg-[#66866E]/10 px-2 py-0.5 rounded-full">
                    <ShieldCheck className="w-3 h-3 mr-1" />
                    {doc.indexingStatus}
                  </span>
                </div>

                <h3
                  onClick={() => openDocumentPreview(doc)}
                  className="font-display font-bold text-sm text-[#263C50] hover:text-[#1C2E3E] cursor-pointer line-clamp-1 mb-1"
                >
                  {doc.title}
                </h3>
                <p className="text-[11px] font-mono text-[#737A83] mb-2 truncate">
                  {doc.filename}
                </p>
                <p className="text-xs text-[#737A83] line-clamp-2 leading-relaxed mb-4">
                  {doc.description}
                </p>
              </div>

              <div>
                <div className="pt-3 border-t border-[#E7E5DF] flex items-center justify-between text-[11px] text-[#737A83]">
                  <span className="font-medium text-[#252B33] truncate max-w-[140px]">
                    {doc.category}
                  </span>
                  <span>{doc.size}</span>
                </div>

                <div className="mt-3 flex items-center justify-between pt-2">
                  <button
                    onClick={() => openDocumentPreview(doc)}
                    className="text-xs font-semibold text-[#263C50] hover:underline flex items-center"
                  >
                    <span>Preview Document</span>
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </button>

                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => handleCopyFilename(doc.filename, doc.id)}
                      title="Copy name"
                      className="p-1.5 text-[#737A83] hover:text-[#252B33] hover:bg-[#F7F6F2] rounded-lg transition-colors"
                    >
                      {copiedId === doc.id ? (
                        <Check className="w-3.5 h-3.5 text-[#66866E]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      onClick={() => handleDownload(doc.filename)}
                      title="Download"
                      className="p-1.5 text-[#737A83] hover:text-[#263C50] hover:bg-[#F7F6F2] rounded-lg transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* List View */
        <div className="bg-white rounded-2xl border border-[#E7E5DF] shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#F0EFEA] border-b border-[#E7E5DF] text-[#263C50] font-bold">
                  <th className="py-3 px-4">Document Title & Filename</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Format</th>
                  <th className="py-3 px-4">Size</th>
                  <th className="py-3 px-4">Updated</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E5DF]">
                {filteredDocs.map(doc => (
                  <tr key={doc.id} className="hover:bg-[#F7F6F2] transition-colors group">
                    <td className="py-3.5 px-4">
                      <div
                        onClick={() => openDocumentPreview(doc)}
                        className="cursor-pointer"
                      >
                        <p className="font-semibold text-[#252B33] group-hover:text-[#263C50] transition-colors truncate max-w-sm">
                          {doc.title}
                        </p>
                        <p className="text-[10px] text-[#737A83] font-mono truncate">
                          {doc.filename}
                        </p>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-[#252B33]">
                      {doc.category}
                    </td>
                    <td className="py-3.5 px-4 font-mono uppercase text-[#647F91]">
                      {doc.format}
                    </td>
                    <td className="py-3.5 px-4 text-[#737A83] font-mono">
                      {doc.size}
                    </td>
                    <td className="py-3.5 px-4 text-[#737A83] font-mono">
                      {doc.lastUpdated}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#66866E]/15 text-[#66866E]">
                        {doc.indexingStatus}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end space-x-1">
                        <button
                          onClick={() => openDocumentPreview(doc)}
                          className="px-2 py-1 text-xs font-semibold text-[#263C50] hover:bg-white rounded transition-colors"
                        >
                          Preview
                        </button>
                        <button
                          onClick={() => handleDownload(doc.filename)}
                          className="p-1 text-[#737A83] hover:text-[#252B33] rounded"
                          title="Download"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Upload Modal */}
      <UploadModal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} />
    </div>
  );
};
