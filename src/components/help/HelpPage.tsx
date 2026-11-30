import React from 'react';
import { useApp } from '../../contexts/AppContext';
import {
  HelpCircle,
  BookOpen,
  Keyboard,
  Sparkles,
  FileText,
  Mail,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';

export const HelpPage: React.FC = () => {
  const { navigate } = useApp();

  const faqs = [
    {
      q: 'How does the AI Assistant retrieve company knowledge?',
      a: 'The assistant uses semantic search and vector similarity over VA Elevator’s 248 indexed documents. Every generated response includes clickable source citations linking to the exact procedures or rate schedules referenced.'
    },
    {
      q: 'Can I export generated proposals to Word and PDF?',
      a: 'Yes! The Document Studio features built-in export engines that assemble genuine Microsoft Word (.docx) files and Adobe PDF (.pdf) documents formatted with VA Elevator branding.'
    },
    {
      q: 'How do I switch between Administrator and Employee modes?',
      a: 'You can use the role switcher pill in the top navigation header at any time, or log out and log in with admin@vaelevator.demo or employee@vaelevator.demo.'
    },
    {
      q: 'Are our real elevator safety codes and pricing accurate?',
      a: 'This demonstration uses realistic, elevator-industry authentic fictional mock data based on ASME A17.1, Virginia eVA guidelines, and typical commercial field service rates for sales evaluation purposes.'
    }
  ];

  return (
    <div className="space-y-6 pb-12 animate-fade-in font-sans max-w-4xl">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-[#E7E5DF] shadow-subtle space-y-1">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-[#66866E]" />
          <span className="text-xs font-semibold text-[#647F91] uppercase tracking-wider">
            Help & Documentation Center
          </span>
        </div>
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#263C50]">
          Help & User Guide
        </h1>
        <p className="text-sm text-[#737A83]">
          Learn how to get the most out of VA Elevator Intelligence.
        </p>
      </div>

      {/* Quick Keyboard Shortcuts Card */}
      <div className="bg-white rounded-2xl border border-[#E7E5DF] p-6 shadow-xs space-y-4">
        <div className="flex items-center space-x-2">
          <Keyboard className="w-5 h-5 text-[#263C50]" />
          <h3 className="font-display font-bold text-base text-[#263C50]">
            Global Keyboard Shortcuts
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-[#F7F6F2] rounded-xl border border-[#E7E5DF] flex items-center justify-between">
            <span className="text-[#252B33] font-medium">Global Search</span>
            <kbd className="px-2 py-1 bg-white border border-[#E7E5DF] rounded font-mono text-[11px] text-[#263C50] shadow-xs">
              Ctrl + K / Cmd + K
            </kbd>
          </div>
          <div className="p-3 bg-[#F7F6F2] rounded-xl border border-[#E7E5DF] flex items-center justify-between">
            <span className="text-[#252B33] font-medium">Send Chat Query</span>
            <kbd className="px-2 py-1 bg-white border border-[#E7E5DF] rounded font-mono text-[11px] text-[#263C50] shadow-xs">
              Enter
            </kbd>
          </div>
          <div className="p-3 bg-[#F7F6F2] rounded-xl border border-[#E7E5DF] flex items-center justify-between">
            <span className="text-[#252B33] font-medium">Close Modal / Search</span>
            <kbd className="px-2 py-1 bg-white border border-[#E7E5DF] rounded font-mono text-[11px] text-[#263C50] shadow-xs">
              ESC
            </kbd>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div className="bg-white rounded-2xl border border-[#E7E5DF] p-6 shadow-xs space-y-4">
        <div className="flex items-center space-x-2 pb-2 border-b border-[#E7E5DF]">
          <BookOpen className="w-5 h-5 text-[#647F91]" />
          <h3 className="font-display font-bold text-base text-[#263C50]">
            Frequently Asked Questions
          </h3>
        </div>

        <div className="space-y-4">
          {faqs.map((f, i) => (
            <div key={i} className="p-4 rounded-xl bg-[#F7F6F2] border border-[#E7E5DF] space-y-1.5">
              <h4 className="font-display font-semibold text-xs sm:text-sm text-[#263C50]">
                {f.q}
              </h4>
              <p className="text-xs text-[#737A83] leading-relaxed">
                {f.a}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Demo Support Contacts */}
      <div className="bg-white rounded-2xl border border-[#E7E5DF] p-6 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h4 className="font-display font-bold text-sm text-[#263C50]">
            Need tailored integration support?
          </h4>
          <p className="text-xs text-[#737A83] mt-0.5">
            Demonstration platform configured for VA Elevator.
          </p>
        </div>
        <button
          onClick={() => navigate('assistant')}
          className="px-4 py-2 bg-[#263C50] text-white text-xs font-semibold rounded-xl hover:bg-[#1C2E3E] transition-colors"
        >
          Ask Assistant for Help
        </button>
      </div>
    </div>
  );
};
