import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { DocumentCategory, FileFormat } from '../../types';
import { X, UploadCloud, Check, FileText } from 'lucide-react';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UploadModal: React.FC<UploadModalProps> = ({ isOpen, onClose }) => {
  const { addDocument } = useApp();

  const [filename, setFilename] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<DocumentCategory>('Operations & Procedures');
  const [format, setFormat] = useState<FileFormat>('pdf');
  const [description, setDescription] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  if (!isOpen) return null;

  const handleSimulatedFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFilename(file.name);
      setTitle(file.name.replace(/\.[^/.]+$/, ''));
      if (file.name.endsWith('.docx')) setFormat('docx');
      else if (file.name.endsWith('.xlsx')) setFormat('xlsx');
      else setFormat('pdf');
    }
  };

  const handleSampleSelect = (sampleName: string, sampleCat: DocumentCategory, sampleFmt: FileFormat) => {
    setFilename(sampleName);
    setTitle(sampleName.replace(/\.[^/.]+$/, ''));
    setCategory(sampleCat);
    setFormat(sampleFmt);
    setDescription(`Simulated technical procedure upload for ${sampleName}.`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!filename.trim()) return;

    setIsUploading(true);
    setUploadProgress(20);

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 95) {
          clearInterval(interval);
          setTimeout(() => {
            addDocument({
              title: title.trim() || filename,
              filename: filename.trim(),
              category,
              format,
              size: `${(Math.random() * 2 + 0.8).toFixed(1)} MB`,
              lastUpdated: new Date().toISOString().split('T')[0],
              version: 'v1.0',
              indexingStatus: 'Indexed',
              description: description || `Uploaded company document for ${category}.`,
              sections: [
                {
                  title: 'Document Scope',
                  content: `This newly uploaded file is indexed in the VA Elevator internal knowledge base under ${category}.`
                }
              ]
            });
            setIsUploading(false);
            setUploadProgress(0);
            onClose();
          }, 300);
          return 100;
        }
        return prev + 25;
      });
    }, 150);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fade-in">
      <div
        className="w-full max-w-xl bg-white rounded-2xl shadow-dropdown border border-[#E7E5DF] overflow-hidden flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E7E5DF] flex items-center justify-between bg-[#F7F6F2]">
          <div>
            <h3 className="font-display font-bold text-base text-[#263C50]">
              Upload Knowledge Document
            </h3>
            <p className="text-xs text-[#737A83]">
              Simulate document ingestion and indexing into VA Elevator Assistant
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#737A83] hover:text-[#252B33] rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Dropzone */}
          <div className="border-2 border-dashed border-[#E7E5DF] hover:border-[#263C50] rounded-2xl p-6 text-center bg-[#F7F6F2]/50 hover:bg-[#F7F6F2] transition-colors relative cursor-pointer">
            <input
              type="file"
              accept=".pdf,.docx,.xlsx"
              onChange={handleSimulatedFileSelect}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
            <div className="w-12 h-12 rounded-xl bg-white border border-[#E7E5DF] flex items-center justify-center mx-auto mb-2 text-[#263C50] shadow-2xs">
              <UploadCloud className="w-6 h-6" />
            </div>
            <p className="text-xs font-semibold text-[#252B33]">
              {filename ? filename : 'Click to select or drag and drop document'}
            </p>
            <p className="text-[11px] text-[#737A83] mt-0.5">
              Supports PDF, Word (.docx) and Excel (.xlsx) files up to 25 MB
            </p>
          </div>

          {/* Quick Sample Selector */}
          <div>
            <span className="text-[11px] font-semibold text-[#737A83] block mb-1.5">
              Or pick an elevator sample file:
            </span>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => handleSampleSelect('Hydraulic Oil Testing Standard.pdf', 'Operations & Procedures', 'pdf')}
                className="px-2 py-1 bg-[#F0EFEA] hover:bg-[#E7E5DF] text-[#252B33] text-[10px] font-medium rounded-md transition-colors"
              >
                Hydraulic Oil Testing Standard.pdf
              </button>
              <button
                type="button"
                onClick={() => handleSampleSelect('Virginia DOLI Annual Inspection Protocol.docx', 'Safety & Compliance', 'docx')}
                className="px-2 py-1 bg-[#F0EFEA] hover:bg-[#E7E5DF] text-[#252B33] text-[10px] font-medium rounded-md transition-colors"
              >
                Virginia DOLI Annual Inspection Protocol.docx
              </button>
              <button
                type="button"
                onClick={() => handleSampleSelect('High-Rise Cable Replacement Guide.xlsx', 'Pricing & Estimating', 'xlsx')}
                className="px-2 py-1 bg-[#F0EFEA] hover:bg-[#E7E5DF] text-[#252B33] text-[10px] font-medium rounded-md transition-colors"
              >
                High-Rise Cable Replacement Guide.xlsx
              </button>
            </div>
          </div>

          {/* Document Title */}
          <div>
            <label className="block text-xs font-semibold text-[#252B33] mb-1">
              Document Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. Modernization Rigging Standard Operating Procedure"
              className="w-full px-3.5 py-2 bg-[#F7F6F2] border border-[#E7E5DF] focus:border-[#263C50] rounded-xl text-xs text-[#252B33] outline-none"
            />
          </div>

          {/* Category & Format */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#252B33] mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as DocumentCategory)}
                className="w-full px-3 py-2 bg-[#F7F6F2] border border-[#E7E5DF] focus:border-[#263C50] rounded-xl text-xs text-[#252B33] outline-none"
              >
                <option value="Operations & Procedures">Operations & Procedures</option>
                <option value="Safety & Compliance">Safety & Compliance</option>
                <option value="Pricing & Estimating">Pricing & Estimating</option>
                <option value="Proposals & Templates">Proposals & Templates</option>
                <option value="Government Contracting">Government Contracting</option>
                <option value="Company Policies">Company Policies</option>
                <option value="Employee Handbook">Employee Handbook</option>
                <option value="Vendor Information">Vendor Information</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#252B33] mb-1">
                Format
              </label>
              <select
                value={format}
                onChange={e => setFormat(e.target.value as FileFormat)}
                className="w-full px-3 py-2 bg-[#F7F6F2] border border-[#E7E5DF] focus:border-[#263C50] rounded-xl text-xs text-[#252B33] outline-none"
              >
                <option value="pdf">PDF (.pdf)</option>
                <option value="docx">Word (.docx)</option>
                <option value="xlsx">Excel (.xlsx)</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-[#252B33] mb-1">
              Description / Abstract
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Brief summary of document content..."
              className="w-full px-3 py-2 bg-[#F7F6F2] border border-[#E7E5DF] focus:border-[#263C50] rounded-xl text-xs text-[#252B33] outline-none resize-none"
            />
          </div>

          {/* Progress Bar during upload */}
          {isUploading && (
            <div className="space-y-1.5 pt-1">
              <div className="flex justify-between text-[11px] text-[#737A83]">
                <span>Extracting text & generating vector embeddings...</span>
                <span className="font-mono font-bold text-[#263C50]">{uploadProgress}%</span>
              </div>
              <div className="w-full h-1.5 bg-[#E7E5DF] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#263C50] transition-all duration-200"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="pt-3 border-t border-[#E7E5DF] flex items-center justify-between">
            <span className="text-[11px] text-[#737A83]">
              Simulated frontend upload • Persisted locally
            </span>
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-1.5 text-xs text-[#737A83] hover:text-[#252B33] font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!filename || isUploading}
                className="px-4 py-2 bg-[#263C50] hover:bg-[#1C2E3E] disabled:bg-[#9DA4AD] text-white text-xs font-semibold rounded-xl shadow-xs transition-colors flex items-center space-x-1.5"
              >
                <UploadCloud className="w-3.5 h-3.5" />
                <span>{isUploading ? 'Indexing...' : 'Upload & Index'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
