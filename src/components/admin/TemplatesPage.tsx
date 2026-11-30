import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { DocumentTemplate, DocumentType, DocumentCategory } from '../../types';
import {
  Layers,
  Plus,
  Edit2,
  Trash2,
  Copy,
  FileText,
  Check,
  X,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export const TemplatesPage: React.FC = () => {
  const { templates, addTemplate, updateTemplate, deleteTemplate, navigate, showToast } = useApp();

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<DocumentTemplate | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [type, setType] = useState<DocumentType>('Customer Proposal');
  const [category, setCategory] = useState<DocumentCategory>('Proposals & Templates');
  const [description, setDescription] = useState('');
  const [contentTemplate, setContentTemplate] = useState('');

  const handleOpenCreate = () => {
    setName('');
    setType('Customer Proposal');
    setCategory('Proposals & Templates');
    setDescription('');
    setContentTemplate(`TEMPLATE TITLE
VA ELEVATOR

Client: {{customerName}}
Project: {{projectName}}
Location: {{projectLocation}}

1. SCOPE OF SERVICES
Standard boilerplate terms and conditions according to ASME A17.1 elevator safety regulations.`);
    setIsCreateOpen(true);
  };

  const handleOpenEdit = (tpl: DocumentTemplate) => {
    setEditingTemplate(tpl);
    setName(tpl.name);
    setType(tpl.type);
    setCategory(tpl.category);
    setDescription(tpl.description);
    setContentTemplate(tpl.contentTemplate);
  };

  const handleSaveCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    addTemplate({
      name: name.trim(),
      type,
      category,
      description: description.trim() || 'Custom operational document template.',
      lastUpdated: new Date().toISOString().split('T')[0],
      requiredFields: ['Customer / Organization Name', 'Project Location'],
      contentTemplate,
    });

    setIsCreateOpen(false);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTemplate || !name.trim()) return;

    updateTemplate(editingTemplate.id, {
      name: name.trim(),
      type,
      category,
      description: description.trim(),
      contentTemplate,
    });

    setEditingTemplate(null);
  };

  const handleDuplicate = (tpl: DocumentTemplate) => {
    addTemplate({
      name: `${tpl.name} (Copy)`,
      type: tpl.type,
      category: tpl.category,
      description: tpl.description,
      lastUpdated: new Date().toISOString().split('T')[0],
      requiredFields: tpl.requiredFields,
      contentTemplate: tpl.contentTemplate,
    });
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-[#E7E5DF] shadow-subtle">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#263C50]" />
            <span className="text-xs font-semibold text-[#647F91] uppercase tracking-wider">
              Document Engineering
            </span>
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#263C50]">
            Templates Management
          </h1>
          <p className="text-sm text-[#737A83]">
            Curate standardized boilerplate language, contract clauses, and scope structures.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="px-4 py-2.5 bg-[#263C50] hover:bg-[#1C2E3E] text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-colors flex items-center space-x-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Template</span>
        </button>
      </div>

      {/* Grid of Templates */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map(tpl => (
          <div
            key={tpl.id}
            className="card-subtle p-5 flex flex-col justify-between hover:-translate-y-0.5 transition-all group"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-xl bg-[#F7F6F2] border border-[#E7E5DF] flex items-center justify-center text-[#B48C65]">
                  <Layers className="w-4 h-4" />
                </div>
                <span className="text-[10px] text-[#737A83] font-mono bg-[#F7F6F2] px-2 py-0.5 rounded border border-[#E7E5DF]">
                  Updated {tpl.lastUpdated}
                </span>
              </div>

              <h3 className="font-display font-bold text-base text-[#263C50] mb-1">
                {tpl.name}
              </h3>
              <p className="text-xs text-[#737A83] leading-relaxed mb-4">
                {tpl.description}
              </p>
            </div>

            <div className="space-y-3 pt-3 border-t border-[#E7E5DF]">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#252B33]">{tpl.type}</span>
                <span className="text-[11px] text-[#647F91]">{tpl.category}</span>
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  onClick={() => navigate('generator')}
                  className="text-xs font-semibold text-[#263C50] hover:underline flex items-center"
                >
                  <Sparkles className="w-3.5 h-3.5 mr-1 text-[#B48C65]" />
                  <span>Use in Studio</span>
                </button>

                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => handleOpenEdit(tpl)}
                    className="p-1.5 text-[#647F91] hover:text-[#263C50] rounded"
                    title="Edit template"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDuplicate(tpl)}
                    className="p-1.5 text-[#737A83] hover:text-[#252B33] rounded"
                    title="Duplicate"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  {templates.length > 2 && (
                    <button
                      onClick={() => {
                        if (confirm(`Delete "${tpl.name}"?`)) {
                          deleteTemplate(tpl.id);
                        }
                      }}
                      className="p-1.5 text-[#737A83] hover:text-[#B96C65] rounded"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create / Edit Template Modal */}
      {(isCreateOpen || editingTemplate) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fade-in">
          <div
            className="w-full max-w-2xl bg-white rounded-2xl shadow-dropdown border border-[#E7E5DF] overflow-hidden flex flex-col max-h-[90vh]"
            onClick={e => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-[#E7E5DF] flex items-center justify-between bg-[#F7F6F2]">
              <h3 className="font-display font-bold text-base text-[#263C50]">
                {editingTemplate ? 'Edit Document Template' : 'Create New Document Template'}
              </h3>
              <button
                onClick={() => {
                  setIsCreateOpen(false);
                  setEditingTemplate(null);
                }}
                className="p-1 text-[#737A83] hover:text-[#252B33] rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={editingTemplate ? handleSaveEdit : handleSaveCreate} className="p-6 overflow-y-auto space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#252B33] mb-1">
                  Template Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. Turnkey Geared Traction Modernization Agreement"
                  className="w-full px-3 py-2 bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl text-xs text-[#252B33] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#252B33] mb-1">
                    Document Type
                  </label>
                  <select
                    value={type}
                    onChange={e => setType(e.target.value as DocumentType)}
                    className="w-full px-3 py-2 bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl text-xs text-[#252B33] outline-none"
                  >
                    <option value="Customer Proposal">Customer Proposal</option>
                    <option value="Scope of Work">Scope of Work</option>
                    <option value="Service Agreement">Service Agreement</option>
                    <option value="Bid Response">Bid Response</option>
                    <option value="Safety Plan">Safety Plan</option>
                    <option value="Customer Correspondence">Customer Correspondence</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#252B33] mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as DocumentCategory)}
                    className="w-full px-3 py-2 bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl text-xs text-[#252B33] outline-none"
                  >
                    <option value="Proposals & Templates">Proposals & Templates</option>
                    <option value="Operations & Procedures">Operations & Procedures</option>
                    <option value="Safety & Compliance">Safety & Compliance</option>
                    <option value="Government Contracting">Government Contracting</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252B33] mb-1">
                  Description
                </label>
                <input
                  type="text"
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Brief summary of when to apply this template..."
                  className="w-full px-3 py-2 bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl text-xs text-[#252B33] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252B33] mb-1">
                  Boilerplate Template Content (Supports Variables: &#123;&#123;customerName&#125;&#125;, &#123;&#123;projectLocation&#125;&#125;)
                </label>
                <textarea
                  rows={10}
                  value={contentTemplate}
                  onChange={e => setContentTemplate(e.target.value)}
                  className="w-full font-mono text-xs px-3 py-2.5 bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl text-[#252B33] outline-none leading-relaxed resize-y"
                />
              </div>

              <div className="pt-3 border-t border-[#E7E5DF] flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreateOpen(false);
                    setEditingTemplate(null);
                  }}
                  className="px-3.5 py-1.5 text-xs text-[#737A83] font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#263C50] text-white text-xs font-semibold rounded-xl shadow-xs"
                >
                  {editingTemplate ? 'Update Template' : 'Save Template'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
