import React from 'react';
import { useApp } from '../../contexts/AppContext';
import { KNOWLEDGE_CATEGORIES } from '../../data/mockCategories';
import {
  FolderTree,
  Wrench,
  Calculator,
  ShieldCheck,
  FileText,
  Landmark,
  Building2,
  Users,
  Truck,
  ArrowRight,
  ExternalLink,
  BookOpen,
} from 'lucide-react';

export const CategoriesPage: React.FC = () => {
  const { navigate } = useApp();

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wrench':
        return <Wrench className="w-6 h-6 text-[#263C50]" />;
      case 'Calculator':
        return <Calculator className="w-6 h-6 text-[#B48C65]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-[#66866E]" />;
      case 'FileText':
        return <FileText className="w-6 h-6 text-[#647F91]" />;
      case 'Landmark':
        return <Landmark className="w-6 h-6 text-[#819487]" />;
      case 'Building2':
        return <Building2 className="w-6 h-6 text-[#4F6676]" />;
      case 'Users':
        return <Users className="w-6 h-6 text-[#C69A5C]" />;
      case 'Truck':
        return <Truck className="w-6 h-6 text-[#737A83]" />;
      default:
        return <FolderTree className="w-6 h-6 text-[#263C50]" />;
    }
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in font-sans">
      {/* Header */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E7E5DF] shadow-subtle space-y-1">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-[#66866E]" />
          <span className="text-xs font-semibold text-[#647F91] uppercase tracking-wider">
            Operational Knowledge Hierarchy
          </span>
        </div>
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#263C50]">
          Company Knowledge Categories
        </h1>
        <p className="text-sm text-[#737A83]">
          Explore the 8 structured document domains powering VA Elevator&apos;s intelligent knowledge engine.
        </p>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {KNOWLEDGE_CATEGORIES.map(cat => (
          <div
            key={cat.id}
            onClick={() => navigate('library', cat.name)}
            className="card-subtle p-6 flex flex-col justify-between hover:-translate-y-1 transition-all cursor-pointer group"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#F7F6F2] border border-[#E7E5DF] flex items-center justify-center mb-4 group-hover:bg-[#263C50] group-hover:text-white transition-colors">
                {getCategoryIcon(cat.iconName)}
              </div>
              <h3 className="font-display font-bold text-base text-[#263C50] mb-2 group-hover:text-[#1C2E3E]">
                {cat.name}
              </h3>
              <p className="text-xs text-[#737A83] leading-relaxed mb-4">
                {cat.description}
              </p>
            </div>

            <div className="pt-3 border-t border-[#E7E5DF] space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-[#252B33]">
                <span>{cat.documentCount} Documents</span>
                <span className="text-[10px] text-[#66866E] font-medium">Verified</span>
              </div>
              <div className="text-[11px] text-[#737A83] truncate">
                Recent: <span className="font-mono text-[#263C50]">{cat.recentDoc}</span>
              </div>
              <div className="pt-1 text-xs font-semibold text-[#647F91] group-hover:text-[#263C50] flex items-center">
                <span>Browse category documents</span>
                <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
