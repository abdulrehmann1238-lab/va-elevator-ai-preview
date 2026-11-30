import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import {
  Database,
  UploadCloud,
  RotateCcw,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Search,
  Filter,
  Layers,
  ShieldCheck,
  FileText,
} from 'lucide-react';
import { UploadModal } from '../library/UploadModal';

export const KnowledgeManagementPage: React.FC = () => {
  const { documents, reindexDocument, deleteDocument, openDocumentPreview, showToast } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const filteredDocs = documents.filter(doc => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      doc.title.toLowerCase().includes(q) ||
      doc.filename.toLowerCase().includes(q) ||
      doc.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 pb-12 animate-fade-in font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-[#E7E5DF] shadow-subtle">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#263C50]" />
            <span className="text-xs font-semibold text-[#647F91] uppercase tracking-wider">
              Document Ingestion & Indexing Engine
            </span>
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#263C50]">
            Knowledge Base Management
          </h1>
          <p className="text-sm text-[#737A83]">
            Monitor indexing health, re-index modified files, and configure company knowledge sources.
          </p>
        </div>

        <button
          onClick={() => setIsUploadModalOpen(true)}
          className="px-4 py-2.5 bg-[#263C50] hover:bg-[#1C2E3E] text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-colors flex items-center space-x-1.5 self-start sm:self-auto cursor-pointer"
        >
          <UploadCloud className="w-4 h-4" />
          <span>Add Knowledge Source</span>
        </button>
      </div>

      {/* Indexing Stats Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="card-subtle p-4">
          <span className="text-[11px] text-[#737A83] block">Indexed Sources</span>
          <span className="font-display font-extrabold text-2xl text-[#66866E] mt-0.5 block">
            {documents.filter(d => d.indexingStatus === 'Indexed').length}
          </span>
          <span className="text-[10px] text-[#66866E] font-medium">Ready for AI retrieval</span>
        </div>
        <div className="card-subtle p-4">
          <span className="text-[11px] text-[#737A83] block">Processing Embeddings</span>
          <span className="font-display font-extrabold text-2xl text-[#B48C65] mt-0.5 block">
            {documents.filter(d => d.indexingStatus === 'Processing').length}
          </span>
          <span className="text-[10px] text-[#737A83]">In flight</span>
        </div>
        <div className="card-subtle p-4">
          <span className="text-[11px] text-[#737A83] block">Pending Upload</span>
          <span className="font-display font-extrabold text-2xl text-[#263C50] mt-0.5 block">
            {documents.filter(d => d.indexingStatus === 'Uploaded').length}
          </span>
          <span className="text-[10px] text-[#737A83]">Queued</span>
        </div>
        <div className="card-subtle p-4">
          <span className="text-[11px] text-[#737A83] block">Needs Attention</span>
          <span className="font-display font-extrabold text-2xl text-[#B96C65] mt-0.5 block">
            {documents.filter(d => d.indexingStatus === 'Needs Attention').length}
          </span>
          <span className="text-[10px] text-[#737A83]">0 errors recorded</span>
        </div>
      </div>

      {/* Table of Knowledge Sources */}
      <div className="bg-white rounded-2xl border border-[#E7E5DF] shadow-card overflow-hidden">
        <div className="p-4 border-b border-[#E7E5DF] flex items-center justify-between">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#737A83] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search knowledge sources..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-[#F7F6F2] focus:bg-white border border-[#E7E5DF] focus:border-[#263C50] rounded-lg text-xs text-[#252B33] outline-none"
            />
          </div>
          <span className="text-xs text-[#737A83]">
            {filteredDocs.length} total source files
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#F0EFEA] border-b border-[#E7E5DF] text-[#263C50] font-bold">
                <th className="py-3 px-4">Knowledge Source</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Indexing State</th>
                <th className="py-3 px-4">Version</th>
                <th className="py-3 px-4">Last Ingestion</th>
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

                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center space-x-1 ${
                        doc.indexingStatus === 'Indexed'
                          ? 'bg-[#66866E]/15 text-[#66866E]'
                          : doc.indexingStatus === 'Processing'
                          ? 'bg-[#B48C65]/15 text-[#B48C65] animate-pulse'
                          : 'bg-[#737A83]/15 text-[#737A83]'
                      }`}
                    >
                      <span>{doc.indexingStatus}</span>
                    </span>
                  </td>

                  <td className="py-3.5 px-4 font-mono text-[#737A83]">
                    {doc.version}
                  </td>

                  <td className="py-3.5 px-4 font-mono text-[#737A83]">
                    {doc.lastUpdated}
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end space-x-1.5">
                      <button
                        onClick={() => reindexDocument(doc.id)}
                        className="px-2 py-1 text-xs font-medium text-[#263C50] hover:bg-white rounded transition-colors flex items-center space-x-1"
                        title="Simulate Re-Index"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Re-index</span>
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Remove "${doc.title}" from knowledge base?`)) {
                            deleteDocument(doc.id);
                          }
                        }}
                        className="p-1 text-[#737A83] hover:text-[#B96C65] rounded"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <UploadModal isOpen={isUploadModalOpen} onClose={() => setIsUploadModalOpen(false)} />
    </div>
  );
};
