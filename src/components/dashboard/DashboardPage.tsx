import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import {
  Sparkles,
  BookOpen,
  FilePlus2,
  Clock,
  ArrowRight,
  Search,
  Wrench,
  Calculator,
  ShieldCheck,
  Building2,
  FileText,
  Users,
  ChevronRight,
  TrendingUp,
  FolderTree,
} from 'lucide-react';
import {
  TOTAL_DOCUMENTS_COUNT,
  TOTAL_TEMPLATES_COUNT,
  TOTAL_SEARCHES_COUNT,
  TOTAL_GENERATED_COUNT,
} from '../../data/mockDocuments';
import { KNOWLEDGE_CATEGORIES } from '../../data/mockCategories';

export const DashboardPage: React.FC = () => {
  const {
    currentUser,
    navigate,
    createConversation,
    activityLogs,
    openDocumentPreview,
  } = useApp();

  const [inputQuery, setInputQuery] = useState('');

  const suggestedPrompts = [
    'How do we handle elevator modernization projects?',
    'What are our standard service rates?',
    'What is required for a public bid submission?',
    'What safety requirements apply to technicians?',
    'Show me our standard modernization proposal language.',
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputQuery.trim()) {
      createConversation(inputQuery.trim());
    }
  };

  const handlePromptClick = (prompt: string) => {
    createConversation(prompt);
  };

  const firstName = currentUser.name.split(' ')[0] || 'Alex';

  return (
    <div className="space-y-8 pb-12 animate-fade-in font-sans">
      {/* Welcome Greeting Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-white to-[#F0EFEA] p-6 sm:p-8 rounded-2xl border border-[#E7E5DF] shadow-subtle">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#66866E]" />
            <span className="text-xs font-semibold text-[#647F91] uppercase tracking-wider">
              VA Elevator Intelligence Hub
            </span>
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#263C50]">
            Good morning, {firstName}.
          </h1>
          <p className="text-sm text-[#737A83]">
            Your company knowledge is ready when you need it.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => createConversation()}
            className="px-4 py-2.5 rounded-xl bg-[#263C50] hover:bg-[#1C2E3E] text-white text-xs sm:text-sm font-semibold shadow-subtle transition-all flex items-center space-x-2 group"
          >
            <Sparkles className="w-4 h-4 text-[#B48C65]" />
            <span>New AI Query</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
          <button
            onClick={() => navigate('generator')}
            className="px-4 py-2.5 rounded-xl bg-white hover:bg-[#F7F6F2] border border-[#E7E5DF] text-[#252B33] text-xs sm:text-sm font-semibold transition-all flex items-center space-x-2"
          >
            <FilePlus2 className="w-4 h-4 text-[#66866E]" />
            <span>Generate Document</span>
          </button>
        </div>
      </div>

      {/* 4 Dashboard Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Card 1: Knowledge Documents */}
        <div
          onClick={() => navigate('library')}
          className="card-subtle p-5 cursor-pointer hover:-translate-y-0.5 transition-all group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-[#263C50]/10 text-[#263C50] flex items-center justify-center group-hover:bg-[#263C50] group-hover:text-white transition-colors">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="flex items-center text-[11px] font-semibold text-[#66866E] bg-[#66866E]/10 px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3 mr-1" />
              +14 this mo
            </div>
          </div>
          <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#263C50]">
            {TOTAL_DOCUMENTS_COUNT}
          </div>
          <div className="text-xs font-semibold text-[#252B33] mt-1">Knowledge Documents</div>
          <div className="text-[11px] text-[#737A83] mt-0.5">Indexed across 8 core categories</div>
        </div>

        {/* Card 2: Available Templates */}
        <div
          onClick={() => navigate('templates')}
          className="card-subtle p-5 cursor-pointer hover:-translate-y-0.5 transition-all group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-[#647F91]/15 text-[#647F91] flex items-center justify-center group-hover:bg-[#647F91] group-hover:text-white transition-colors">
              <FileText className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-medium text-[#737A83]">6 active formats</span>
          </div>
          <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#263C50]">
            {TOTAL_TEMPLATES_COUNT}
          </div>
          <div className="text-xs font-semibold text-[#252B33] mt-1">Available Templates</div>
          <div className="text-[11px] text-[#737A83] mt-0.5">Approved modernization & service forms</div>
        </div>

        {/* Card 3: Recent Searches */}
        <div
          onClick={() => navigate('search')}
          className="card-subtle p-5 cursor-pointer hover:-translate-y-0.5 transition-all group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-[#B48C65]/15 text-[#B48C65] flex items-center justify-center group-hover:bg-[#B48C65] group-hover:text-white transition-colors">
              <Search className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-medium text-[#737A83]">Today</span>
          </div>
          <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#263C50]">
            {TOTAL_SEARCHES_COUNT}
          </div>
          <div className="text-xs font-semibold text-[#252B33] mt-1">Recent Searches</div>
          <div className="text-[11px] text-[#737A83] mt-0.5">Operational queries across departments</div>
        </div>

        {/* Card 4: Documents Generated */}
        <div
          onClick={() => navigate('my-documents')}
          className="card-subtle p-5 cursor-pointer hover:-translate-y-0.5 transition-all group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-[#66866E]/15 text-[#66866E] flex items-center justify-center group-hover:bg-[#66866E] group-hover:text-white transition-colors">
              <FilePlus2 className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-semibold text-[#66866E] bg-[#66866E]/10 px-2 py-0.5 rounded-full">
              Export ready
            </span>
          </div>
          <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#263C50]">
            {TOTAL_GENERATED_COUNT}
          </div>
          <div className="text-xs font-semibold text-[#252B33] mt-1">Documents Generated</div>
          <div className="text-[11px] text-[#737A83] mt-0.5">Turnkey proposals & client agreements</div>
        </div>
      </div>

      {/* Main AI Search Panel (PRD Required Prompts) */}
      <div className="bg-white rounded-2xl border border-[#E7E5DF] p-6 sm:p-8 shadow-card space-y-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-[#B48C65]/15 text-[#B48C65] text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Intelligent Semantic Assistant</span>
          </div>
          <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#263C50]">
            What would you like to know?
          </h2>
          <p className="text-xs sm:text-sm text-[#737A83] mt-1">
            Ask anything about VA Elevator&apos;s operations, procedures, policies and resources.
          </p>
        </div>

        {/* Big Search Input */}
        <form onSubmit={handleSearchSubmit} className="relative">
          <input
            type="text"
            value={inputQuery}
            onChange={e => setInputQuery(e.target.value)}
            placeholder="Ask a question about modernization, service rates, technician safety, or public bids..."
            className="w-full pl-12 pr-28 py-4 bg-[#F7F6F2] hover:bg-[#F0EFEA] focus:bg-white border border-[#E7E5DF] focus:border-[#263C50] rounded-2xl text-sm sm:text-base text-[#252B33] outline-none shadow-xs transition-colors"
          />
          <Search className="w-5 h-5 text-[#647F91] absolute left-4 top-1/2 -translate-y-1/2" />
          <button
            type="submit"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 px-4 py-2 bg-[#263C50] hover:bg-[#1C2E3E] text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-colors flex items-center space-x-1.5"
          >
            <span>Ask AI</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        {/* Suggested Prompts Grid */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-[#737A83] uppercase tracking-wider">
            Suggested Operational Questions:
          </p>
          <div className="flex flex-wrap gap-2">
            {suggestedPrompts.map((prompt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handlePromptClick(prompt)}
                className="px-3.5 py-2 bg-[#F7F6F2] hover:bg-white border border-[#E7E5DF] hover:border-[#263C50] text-[#252B33] hover:text-[#263C50] rounded-xl text-xs font-medium transition-all shadow-2xs text-left flex items-center space-x-2 group"
              >
                <span>{prompt}</span>
                <ChevronRight className="w-3 h-3 text-[#737A83] group-hover:text-[#263C50] group-hover:translate-x-0.5 transition-transform" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Action Cards (4 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Action 1: Ask a Question */}
        <button
          onClick={() => navigate('assistant')}
          className="p-5 rounded-2xl bg-white border border-[#E7E5DF] hover:border-[#263C50] shadow-xs text-left transition-all hover:-translate-y-0.5 group"
        >
          <div className="w-9 h-9 rounded-xl bg-[#263C50] text-white flex items-center justify-center mb-3">
            <Sparkles className="w-4 h-4 text-[#B48C65]" />
          </div>
          <h4 className="font-display font-bold text-sm text-[#263C50] group-hover:text-[#1C2E3E]">
            Ask a Question
          </h4>
          <p className="text-xs text-[#737A83] mt-1">
            Query the conversational AI with verified document citations.
          </p>
        </button>

        {/* Action 2: Search Documents */}
        <button
          onClick={() => navigate('search')}
          className="p-5 rounded-2xl bg-white border border-[#E7E5DF] hover:border-[#263C50] shadow-xs text-left transition-all hover:-translate-y-0.5 group"
        >
          <div className="w-9 h-9 rounded-xl bg-[#647F91]/15 text-[#647F91] flex items-center justify-center mb-3">
            <Search className="w-4 h-4 text-[#647F91]" />
          </div>
          <h4 className="font-display font-bold text-sm text-[#263C50] group-hover:text-[#1C2E3E]">
            Search Documents
          </h4>
          <p className="text-xs text-[#737A83] mt-1">
            Perform targeted semantic searches across all manual indexes.
          </p>
        </button>

        {/* Action 3: Generate a Proposal */}
        <button
          onClick={() => navigate('generator')}
          className="p-5 rounded-2xl bg-white border border-[#E7E5DF] hover:border-[#263C50] shadow-xs text-left transition-all hover:-translate-y-0.5 group"
        >
          <div className="w-9 h-9 rounded-xl bg-[#66866E]/15 text-[#66866E] flex items-center justify-center mb-3">
            <FilePlus2 className="w-4 h-4 text-[#66866E]" />
          </div>
          <h4 className="font-display font-bold text-sm text-[#263C50] group-hover:text-[#1C2E3E]">
            Generate a Proposal
          </h4>
          <p className="text-xs text-[#737A83] mt-1">
            Draft turnkey modernization proposals with live pricing tables.
          </p>
        </button>

        {/* Action 4: Find a Procedure */}
        <button
          onClick={() => navigate('library', 'Operations & Procedures')}
          className="p-5 rounded-2xl bg-white border border-[#E7E5DF] hover:border-[#263C50] shadow-xs text-left transition-all hover:-translate-y-0.5 group"
        >
          <div className="w-9 h-9 rounded-xl bg-[#B48C65]/15 text-[#B48C65] flex items-center justify-center mb-3">
            <Wrench className="w-4 h-4 text-[#B48C65]" />
          </div>
          <h4 className="font-display font-bold text-sm text-[#263C50] group-hover:text-[#1C2E3E]">
            Find a Procedure
          </h4>
          <p className="text-xs text-[#737A83] mt-1">
            Locate SOPs for maintenance, rigging, safety, and entrapments.
          </p>
        </button>
      </div>

      {/* Two Column Layout: Recent Activity & Knowledge Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 7 cols: Knowledge Categories Exploration */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display font-bold text-lg text-[#263C50]">
                Company Knowledge Categories
              </h3>
              <p className="text-xs text-[#737A83]">
                Explore indexed documentation by operational department
              </p>
            </div>
            <button
              onClick={() => navigate('categories')}
              className="text-xs font-semibold text-[#647F91] hover:text-[#263C50] flex items-center"
            >
              <span>View All 8</span>
              <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {KNOWLEDGE_CATEGORIES.slice(0, 6).map(cat => (
              <div
                key={cat.id}
                onClick={() => navigate('library', cat.name)}
                className="p-4 rounded-xl bg-white border border-[#E7E5DF] hover:border-[#263C50] shadow-2xs hover:shadow-subtle transition-all cursor-pointer group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#F7F6F2] border border-[#E7E5DF] flex items-center justify-center text-[#263C50] group-hover:bg-[#263C50] group-hover:text-white transition-colors">
                      <FolderTree className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-xs text-[#252B33] group-hover:text-[#263C50]">
                        {cat.name}
                      </h4>
                      <span className="text-[10px] text-[#737A83] font-mono">
                        {cat.documentCount} Documents
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-[#9DA4AD] group-hover:text-[#263C50] group-hover:translate-x-0.5 transition-transform" />
                </div>
                <p className="text-[11px] text-[#737A83] mt-2 line-clamp-1 leading-snug">
                  {cat.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right 5 cols: Recent System Activity Feed */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display font-bold text-lg text-[#263C50]">
                Recent Activity
              </h3>
              <p className="text-xs text-[#737A83]">
                Audit trail of recent team interactions
              </p>
            </div>
            <button
              onClick={() => navigate('activity-logs')}
              className="text-xs font-semibold text-[#647F91] hover:text-[#263C50] flex items-center"
            >
              <span>Audit Logs</span>
              <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-[#E7E5DF] p-2 divide-y divide-[#E7E5DF] shadow-2xs">
            {activityLogs.slice(0, 5).map(act => (
              <div
                key={act.id}
                onClick={() => {
                  if (act.resource.includes('.pdf') || act.resource.includes('.docx') || act.resource.includes('.xlsx')) {
                    openDocumentPreview(act.resource);
                  }
                }}
                className="p-3 hover:bg-[#F7F6F2] rounded-xl transition-colors cursor-pointer flex items-start space-x-3"
              >
                <div className="w-7 h-7 rounded-lg bg-[#F0EFEA] border border-[#E7E5DF] flex items-center justify-center text-[#263C50] mt-0.5 flex-shrink-0">
                  <Clock className="w-3.5 h-3.5 text-[#647F91]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-[#252B33] truncate">
                      {act.activity}
                    </p>
                    <span className="text-[10px] text-[#737A83] ml-2 flex-shrink-0">
                      {act.timestamp}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#737A83] truncate mt-0.5">
                    {act.resource}
                  </p>
                  <span className="text-[10px] text-[#647F91] font-medium">
                    {act.user} • {act.department}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
