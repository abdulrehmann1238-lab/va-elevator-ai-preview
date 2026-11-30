import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { GeneratedDocument } from '../../types';
import {
  FolderArchive,
  FileText,
  Search,
  Plus,
  Edit2,
  Trash2,
  Copy,
  Download,
  Calendar,
  Building2,
  ExternalLink,
  Check,
  Filter,
} from 'lucide-react';
import { exportDocumentToWord } from '../../utils/exportDocx';
import { exportDocumentToPdf } from '../../utils/exportPdf';

export const MyDocumentsPage: React.FC = () => {
  const {
    generatedDocuments,
    setActiveEditingDocument,
    deleteGeneratedDocument,
    duplicateGeneratedDocument,
    navigate,
    showToast,
  } = useApp();

  const [filterType, setFilterType] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [editingTitleId, setEditingTitleId] = useState<string | null>(null);
  const [tempTitle, setTempTitle] = useState<string>('');

  const filterTabs = ['All', 'Proposals', 'Scopes of Work', 'Agreements', 'Reports', 'Other'];

  const filteredDocs = generatedDocuments.filter(doc => {
    // Type filter
    if (filterType === 'Proposals' && doc.type !== 'Customer Proposal' && doc.type !== 'Bid Response') return false;
    if (filterType === 'Scopes of Work' && doc.type !== 'Scope of Work') return false;
    if (filterType === 'Agreements' && doc.type !== 'Service Agreement') return false;
    if (filterType === 'Reports' && doc.type !== 'Internal Report' && doc.type !== 'Meeting Summary') return false;
    if (filterType === 'Other' && (doc.type === 'Customer Proposal' || doc.type === 'Scope of Work' || doc.type === 'Service Agreement')) return false;

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        doc.title.toLowerCase().includes(q) ||
        doc.customerName?.toLowerCase().includes(q) ||
        doc.type.toLowerCase().includes(q)
      );
    }

    return true;
  });

  const handleOpenDoc = (doc: GeneratedDocument) => {
    setActiveEditingDocument(doc);
    navigate('generator');
  };

  const handleExportWord = async (doc: GeneratedDocument) => {
    showToast(`Exporting "${doc.title}" to Word...`, 'info');
    await exportDocumentToWord(doc);
    showToast('Word (.docx) export complete!');
  };

  const handleExportPdf = (doc: GeneratedDocument) => {
    showToast(`Exporting "${doc.title}" to PDF...`, 'info');
    exportDocumentToPdf(doc);
    showToast('PDF (.pdf) export complete!');
  };

  const handleStartRename = (doc: GeneratedDocument) => {
    setEditingTitleId(doc.id);
    setTempTitle(doc.title);
  };

  const handleSaveRename = (doc: GeneratedDocument) => {
    if (tempTitle.trim()) {
      doc.title = tempTitle.trim();
      showToast('Document renamed.');
    }
    setEditingTitleId(null);
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in font-sans">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-[#E7E5DF] shadow-subtle">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#66866E]" />
            <span className="text-xs font-semibold text-[#647F91] uppercase tracking-wider">
              Document Workspace
            </span>
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#263C50]">
            My Documents
          </h1>
          <p className="text-sm text-[#737A83]">
            Access, edit, duplicate and export previously generated proposals and agreements.
          </p>
        </div>

        <button
          onClick={() => {
            setActiveEditingDocument(null);
            navigate('generator');
          }}
          className="px-4 py-2.5 bg-[#263C50] hover:bg-[#1C2E3E] text-white text-xs sm:text-sm font-semibold rounded-xl shadow-subtle transition-colors flex items-center space-x-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>New Document</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-[#E7E5DF]">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          {filterTabs.map(tab => (
            <button
              key={tab}
              onClick={() => setFilterType(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                filterType === tab
                  ? 'bg-[#263C50] text-white shadow-xs'
                  : 'bg-[#F7F6F2] hover:bg-[#F0EFEA] text-[#737A83] hover:text-[#252B33]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-[#737A83] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search documents..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-[#F7F6F2] focus:bg-white border border-[#E7E5DF] focus:border-[#263C50] rounded-lg text-xs text-[#252B33] outline-none"
          />
        </div>
      </div>

      {/* Documents Table View */}
      <div className="bg-white rounded-2xl border border-[#E7E5DF] shadow-card overflow-hidden">
        {filteredDocs.length === 0 ? (
          <div className="p-12 text-center space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#F0EFEA] flex items-center justify-center mx-auto text-[#737A83]">
              <FolderArchive className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-base text-[#263C50]">
                No generated documents found
              </h4>
              <p className="text-xs text-[#737A83] mt-1">
                Generate a proposal, scope of work, or contract in the Document Studio.
              </p>
            </div>
            <button
              onClick={() => navigate('generator')}
              className="px-4 py-2 bg-[#263C50] hover:bg-[#1C2E3E] text-white text-xs font-semibold rounded-xl shadow-xs transition-colors"
            >
              Go to Document Studio
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#F0EFEA] border-b border-[#E7E5DF] text-[#263C50] font-bold">
                  <th className="py-3 px-4">Document Title</th>
                  <th className="py-3 px-4">Document Type</th>
                  <th className="py-3 px-4">Client / Account</th>
                  <th className="py-3 px-4">Created</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E5DF]">
                {filteredDocs.map(doc => (
                  <tr key={doc.id} className="hover:bg-[#F7F6F2] transition-colors group">
                    {/* Title */}
                    <td className="py-3.5 px-4">
                      {editingTitleId === doc.id ? (
                        <div className="flex items-center space-x-1" onClick={e => e.stopPropagation()}>
                          <input
                            type="text"
                            value={tempTitle}
                            onChange={e => setTempTitle(e.target.value)}
                            onKeyDown={e => {
                              if (e.key === 'Enter') handleSaveRename(doc);
                              if (e.key === 'Escape') setEditingTitleId(null);
                            }}
                            autoFocus
                            className="px-2 py-1 bg-white border border-[#263C50] rounded text-xs outline-none"
                          />
                          <button
                            onClick={() => handleSaveRename(doc)}
                            className="p-1 text-[#66866E]"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div
                          onClick={() => handleOpenDoc(doc)}
                          className="flex items-center space-x-2.5 cursor-pointer"
                        >
                          <div className="w-7 h-7 rounded-lg bg-[#263C50]/10 text-[#263C50] flex items-center justify-center flex-shrink-0">
                            <FileText className="w-4 h-4" />
                          </div>
                          <span className="font-semibold text-[#252B33] group-hover:text-[#263C50] transition-colors truncate max-w-xs">
                            {doc.title}
                          </span>
                        </div>
                      )}
                    </td>

                    {/* Type */}
                    <td className="py-3.5 px-4 text-[#737A83]">
                      {doc.type}
                    </td>

                    {/* Customer */}
                    <td className="py-3.5 px-4 text-[#252B33] font-medium">
                      {doc.customerName || 'N/A'}
                    </td>

                    {/* Date */}
                    <td className="py-3.5 px-4 text-[#737A83] font-mono">
                      {doc.createdAt}
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#66866E]/15 text-[#66866E]">
                        {doc.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end space-x-1">
                        <button
                          onClick={() => handleOpenDoc(doc)}
                          className="p-1.5 text-[#647F91] hover:text-[#263C50] hover:bg-white rounded-lg transition-colors"
                          title="Open in Studio"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleExportWord(doc)}
                          className="p-1.5 text-[#263C50] hover:bg-white rounded-lg transition-colors"
                          title="Download Word (.docx)"
                        >
                          <span className="font-mono text-[10px] font-bold">DOCX</span>
                        </button>
                        <button
                          onClick={() => handleExportPdf(doc)}
                          className="p-1.5 text-[#B48C65] hover:bg-white rounded-lg transition-colors"
                          title="Download PDF (.pdf)"
                        >
                          <span className="font-mono text-[10px] font-bold">PDF</span>
                        </button>
                        <button
                          onClick={() => duplicateGeneratedDocument(doc.id)}
                          className="p-1.5 text-[#737A83] hover:text-[#252B33] hover:bg-white rounded-lg transition-colors"
                          title="Duplicate"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteGeneratedDocument(doc.id)}
                          className="p-1.5 text-[#737A83] hover:text-[#B96C65] hover:bg-white rounded-lg transition-colors"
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
        )}
      </div>
    </div>
  );
};
