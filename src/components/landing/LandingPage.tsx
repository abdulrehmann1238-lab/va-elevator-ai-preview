import React, { useState, useEffect } from 'react';
import { useApp } from '../../contexts/AppContext';
import {
  Sparkles,
  Search,
  FileText,
  FilePlus2,
  ShieldCheck,
  Users,
  ArrowRight,
  CheckCircle2,
  Wrench,
  Calculator,
  Briefcase,
  Layers,
  Lock,
  ChevronDown,
  Building2,
  ExternalLink,
  BookOpen,
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { navigate, isAuthenticated, createConversation, openDocumentPreview } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleStartDemo = () => {
    if (isAuthenticated) {
      navigate('dashboard');
    } else {
      navigate('login');
    }
  };

  const handleTryModernizationPrompt = () => {
    createConversation('What is our process for elevator modernization projects?');
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#252B33] selection:bg-[#263C50] selection:text-white font-sans">
      {/* Top Navigation */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-subtle border-b border-[#E7E5DF] py-3'
            : 'bg-white/60 backdrop-blur-sm border-b border-[#E7E5DF]/60 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-[#263C50] text-white flex items-center justify-center font-display font-extrabold text-base shadow-sm group-hover:bg-[#1C2E3E] transition-colors">
              VA
            </div>
            <div>
              <span className="font-display font-bold text-lg tracking-tight text-[#263C50] leading-none block">
                VA ELEVATOR
              </span>
              <span className="text-[10px] uppercase font-semibold text-[#B48C65] tracking-widest block">
                Intelligence
              </span>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center space-x-7 text-sm font-medium text-[#252B33]">
            <a href="#capabilities" className="hover:text-[#263C50] transition-colors">
              Capabilities
            </a>
            <a href="#how-it-works" className="hover:text-[#263C50] transition-colors">
              How It Works
            </a>
            <a href="#use-cases" className="hover:text-[#263C50] transition-colors">
              Operational Areas
            </a>
            <a href="#security" className="hover:text-[#263C50] transition-colors">
              Security & Control
            </a>
          </nav>

          {/* Action Button */}
          <div className="flex items-center space-x-3">
            {isAuthenticated ? (
              <button
                onClick={() => navigate('dashboard')}
                className="px-4 py-2 rounded-xl bg-[#263C50] hover:bg-[#1C2E3E] text-white text-xs sm:text-sm font-semibold transition-all shadow-subtle flex items-center space-x-2"
              >
                <span>Open Workspace</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <>
                <button
                  onClick={() => navigate('login')}
                  className="px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#263C50] hover:text-[#1C2E3E] transition-colors"
                >
                  Sign In
                </button>
                <button
                  onClick={() => navigate('login')}
                  className="px-4 py-2 rounded-xl bg-[#263C50] hover:bg-[#1C2E3E] text-white text-xs sm:text-sm font-semibold transition-all shadow-subtle flex items-center space-x-1.5"
                >
                  <span>Explore Platform</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden border-b border-[#E7E5DF]">
        {/* Subtle architectural background simulation */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F0EFEA]/80 via-[#F7F6F2] to-[#F7F6F2] -z-10" />
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#263C50_1px,transparent_1px)] [background-size:24px_24px] -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white border border-[#E7E5DF] shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#66866E] animate-pulse" />
                <span className="text-xs font-semibold text-[#263C50] tracking-wide uppercase">
                  Enterprise AI Knowledge Assistant
                </span>
                <span className="text-xs text-[#737A83]">• VA Elevator Internal</span>
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#263C50] leading-[1.12]">
                Your Company&apos;s Knowledge.{' '}
                <span className="text-[#647F91] block sm:inline">One Intelligent Assistant.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#737A83] max-w-2xl leading-relaxed">
                Empower every VA Elevator employee with instant access to company knowledge, operational
                procedures, pricing information and intelligent document generation.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
                <button
                  onClick={handleStartDemo}
                  className="px-6 py-3.5 rounded-xl bg-[#263C50] hover:bg-[#1C2E3E] text-white font-semibold text-sm sm:text-base shadow-elevated transition-all flex items-center justify-center space-x-2.5 group"
                >
                  <span>Explore the Platform</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <a
                  href="#how-it-works"
                  className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#F0EFEA] border border-[#E7E5DF] text-[#252B33] font-semibold text-sm sm:text-base shadow-subtle transition-all flex items-center justify-center"
                >
                  See How It Works
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 border-t border-[#E7E5DF] grid grid-cols-3 gap-4 max-w-lg">
                <div>
                  <div className="font-display font-bold text-xl text-[#263C50]">248+</div>
                  <div className="text-xs text-[#737A83]">Indexed Documents</div>
                </div>
                <div>
                  <div className="font-display font-bold text-xl text-[#263C50]">ASME A17.1</div>
                  <div className="text-xs text-[#737A83]">Safety & Code Aware</div>
                </div>
                <div>
                  <div className="font-display font-bold text-xl text-[#263C50]">Role-Based</div>
                  <div className="text-xs text-[#737A83]">Internal Access Control</div>
                </div>
              </div>
            </div>

            {/* Right Hero: Floating Live Assistant Preview */}
            <div className="lg:col-span-5 relative">
              {/* Subtle decorative glow */}
              <div className="absolute -inset-2 bg-gradient-to-r from-[#263C50]/10 to-[#B48C65]/10 rounded-3xl filter blur-xl opacity-70 -z-10" />

              {/* Assistant Preview Card */}
              <div className="bg-white rounded-2xl shadow-elevated border border-[#E7E5DF] p-5 sm:p-6 space-y-4">
                {/* Header of preview */}
                <div className="flex items-center justify-between pb-3 border-b border-[#E7E5DF]">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#263C50] text-white flex items-center justify-center shadow-xs">
                      <Sparkles className="w-4 h-4 text-[#B48C65]" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#263C50] leading-none">
                        VA Elevator Assistant
                      </h4>
                      <span className="text-[10px] text-[#737A83]">Internal Knowledge Expert</span>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#66866E]/15 text-[#66866E] flex items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#66866E] mr-1" />
                    Operational
                  </span>
                </div>

                {/* Simulated User Question */}
                <div className="flex items-start justify-end space-x-2">
                  <div className="bg-[#263C50] text-white p-3 rounded-2xl rounded-tr-xs text-xs sm:text-sm font-medium max-w-[85%] shadow-xs">
                    What is our process for elevator modernization projects?
                  </div>
                </div>

                {/* Simulated Assistant Answer */}
                <div className="space-y-3">
                  <div className="bg-[#F7F6F2] border border-[#E7E5DF] p-3.5 rounded-2xl rounded-tl-xs text-xs text-[#252B33] leading-relaxed space-y-2">
                    <p className="font-semibold text-[#263C50]">
                      Our modernization workflow follows a structured 6-phase engineering lifecycle:
                    </p>
                    <ul className="space-y-1 text-[#737A83]">
                      <li><strong className="text-[#252B33]">1. Site Assessment:</strong> Machine room & hoistway audit.</li>
                      <li><strong className="text-[#252B33]">2. Scope Development:</strong> Controllers, VVVF drives & door operators.</li>
                      <li><strong className="text-[#252B33]">3. Proposal & Estimating:</strong> Code-compliant customer quotation.</li>
                      <li><strong className="text-[#252B33]">4. Project Planning & Rigging:</strong> Certified mechanics & logistics.</li>
                      <li><strong className="text-[#252B33]">5. Testing & State Handover:</strong> Full-load buffer & safety tests.</li>
                    </ul>
                  </div>

                  {/* Cited Internal Sources */}
                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-center justify-between text-[11px] text-[#737A83]">
                      <span className="font-semibold flex items-center text-[#263C50]">
                        <CheckCircle2 className="w-3 h-3 text-[#66866E] mr-1" />
                        Based on 3 company sources:
                      </span>
                      <span className="text-[10px]">Indexed & Verified</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        onClick={() => openDocumentPreview('Modernization Project Procedure.pdf')}
                        className="px-2 py-1 rounded bg-white hover:bg-[#F0EFEA] border border-[#E7E5DF] text-[10px] font-medium text-[#263C50] flex items-center shadow-2xs transition-colors"
                      >
                        <FileText className="w-3 h-3 text-[#647F91] mr-1" />
                        Modernization Project Procedure.pdf
                      </button>
                      <button
                        onClick={() => openDocumentPreview('Project Execution Checklist.docx')}
                        className="px-2 py-1 rounded bg-white hover:bg-[#F0EFEA] border border-[#E7E5DF] text-[10px] font-medium text-[#263C50] flex items-center shadow-2xs transition-colors"
                      >
                        <FileText className="w-3 h-3 text-[#647F91] mr-1" />
                        Project Execution Checklist.docx
                      </button>
                      <button
                        onClick={() => openDocumentPreview('Proposal Template - Modernization.docx')}
                        className="px-2 py-1 rounded bg-white hover:bg-[#F0EFEA] border border-[#E7E5DF] text-[10px] font-medium text-[#263C50] flex items-center shadow-2xs transition-colors"
                      >
                        <FileText className="w-3 h-3 text-[#647F91] mr-1" />
                        Proposal Template - Modernization.docx
                      </button>
                    </div>
                  </div>

                  {/* Try in Chat prompt button */}
                  <button
                    onClick={handleTryModernizationPrompt}
                    className="w-full mt-2 py-2 px-3 bg-[#263C50]/5 hover:bg-[#263C50]/10 border border-[#263C50]/20 rounded-xl text-xs font-semibold text-[#263C50] transition-colors flex items-center justify-center space-x-1.5"
                  >
                    <span>Open in AI Assistant</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Capabilities Section */}
      <section id="capabilities" className="py-20 lg:py-28 bg-white border-b border-[#E7E5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#263C50] tracking-tight">
              Everything Your Team Needs. In One Place.
            </h2>
            <p className="text-base sm:text-lg text-[#737A83]">
              A specialized knowledge intelligence architecture built specifically for elevator field
              operations, project managers, sales estimators, and administrative teams.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* 1. Knowledge Search */}
            <div className="card-subtle p-6 hover:-translate-y-1 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#263C50]/10 text-[#263C50] flex items-center justify-center mb-5 group-hover:bg-[#263C50] group-hover:text-white transition-colors">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-[#263C50] mb-2">
                Intelligent Knowledge Search
              </h3>
              <p className="text-sm text-[#737A83] leading-relaxed mb-4">
                Find company information across 248+ internal documents, manuals, and code sheets in seconds
                with contextual semantics.
              </p>
              <div className="text-xs font-semibold text-[#647F91] flex items-center group-hover:text-[#263C50]">
                Search across all formats <ChevronDown className="w-3.5 h-3.5 ml-1 -rotate-90" />
              </div>
            </div>

            {/* 2. Document Generation */}
            <div className="card-subtle p-6 hover:-translate-y-1 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#66866E]/15 text-[#66866E] flex items-center justify-center mb-5 group-hover:bg-[#66866E] group-hover:text-white transition-colors">
                <FilePlus2 className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-[#263C50] mb-2">
                AI-Powered Document Generation
              </h3>
              <p className="text-sm text-[#737A83] leading-relaxed mb-4">
                Generate client proposals, scopes of work, maintenance contracts, and reports using verified
                pricing and approved company templates.
              </p>
              <div className="text-xs font-semibold text-[#66866E] flex items-center">
                Word & PDF instant export <ChevronDown className="w-3.5 h-3.5 ml-1 -rotate-90" />
              </div>
            </div>

            {/* 3. Centralized Document Library */}
            <div className="card-subtle p-6 hover:-translate-y-1 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#647F91]/15 text-[#647F91] flex items-center justify-center mb-5 group-hover:bg-[#647F91] group-hover:text-white transition-colors">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-[#263C50] mb-2">
                Centralized Document Library
              </h3>
              <p className="text-sm text-[#737A83] leading-relaxed mb-4">
                Organize policies, SOPs, pricing schedules, safety guides, and operational resources in 8
                structured corporate directories.
              </p>
              <div className="text-xs font-semibold text-[#647F91] flex items-center group-hover:text-[#263C50]">
                Filter by category & type <ChevronDown className="w-3.5 h-3.5 ml-1 -rotate-90" />
              </div>
            </div>

            {/* 4. Operational Intelligence */}
            <div className="card-subtle p-6 hover:-translate-y-1 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#B48C65]/15 text-[#B48C65] flex items-center justify-center mb-5 group-hover:bg-[#B48C65] group-hover:text-white transition-colors">
                <Wrench className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-[#263C50] mb-2">
                Operational Intelligence
              </h3>
              <p className="text-sm text-[#737A83] leading-relaxed mb-4">
                Instant access to procedures for modernization, preventive maintenance, emergency entrapment
                responses, and field rigging.
              </p>
              <div className="text-xs font-semibold text-[#B48C65] flex items-center">
                Field-tested workflows <ChevronDown className="w-3.5 h-3.5 ml-1 -rotate-90" />
              </div>
            </div>

            {/* 5. Secure Employee Access */}
            <div className="card-subtle p-6 hover:-translate-y-1 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#819487]/15 text-[#819487] flex items-center justify-center mb-5 group-hover:bg-[#819487] group-hover:text-white transition-colors">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-[#263C50] mb-2">
                Secure Employee Access
              </h3>
              <p className="text-sm text-[#737A83] leading-relaxed mb-4">
                Provide controlled access based on employee roles and departments. Strict separation between
                standard users and administrative executives.
              </p>
              <div className="text-xs font-semibold text-[#819487] flex items-center">
                Role-based controls <ChevronDown className="w-3.5 h-3.5 ml-1 -rotate-90" />
              </div>
            </div>

            {/* 6. Administrative Control */}
            <div className="card-subtle p-6 hover:-translate-y-1 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#263C50]/10 text-[#263C50] flex items-center justify-center mb-5 group-hover:bg-[#263C50] group-hover:text-white transition-colors">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-[#263C50] mb-2">
                Administrative Control
              </h3>
              <p className="text-sm text-[#737A83] leading-relaxed mb-4">
                Comprehensive oversight to manage users, monitor indexing health, modify document templates,
                and review auditable system activity.
              </p>
              <div className="text-xs font-semibold text-[#263C50] flex items-center">
                Complete audit trails <ChevronDown className="w-3.5 h-3.5 ml-1 -rotate-90" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 lg:py-28 bg-[#F0EFEA] border-b border-[#E7E5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#263C50] tracking-tight">
              A Sophisticated Three-Step Visual Workflow
            </h2>
            <p className="text-base sm:text-lg text-[#737A83]">
              From ingestion to generation, how VA Elevator Intelligence turns institutional know-how into
              immediate operational results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Step 1 */}
            <div className="bg-white rounded-2xl p-7 border border-[#E7E5DF] shadow-subtle flex flex-col justify-between">
              <div>
                <div className="text-3xl font-display font-extrabold text-[#B48C65] mb-4">01</div>
                <h3 className="font-display font-bold text-lg text-[#263C50] mb-2">
                  Connect Company Knowledge
                </h3>
                <p className="text-sm text-[#737A83] leading-relaxed">
                  Upload and index company operating procedures, technician manuals, maintenance pricing
                  schedules, state code standards, and approved contract templates.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E7E5DF] flex items-center text-xs text-[#263C50] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B48C65] mr-2" />
                Indexed across 8 operational folders
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-2xl p-7 border border-[#E7E5DF] shadow-subtle flex flex-col justify-between">
              <div>
                <div className="text-3xl font-display font-extrabold text-[#263C50] mb-4">02</div>
                <h3 className="font-display font-bold text-lg text-[#263C50] mb-2">
                  Ask and Discover
                </h3>
                <p className="text-sm text-[#737A83] leading-relaxed">
                  Employees ask natural-language questions regarding elevator codes, service rates, or public
                  bids, receiving structured answers backed by clickable source citations.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E7E5DF] flex items-center text-xs text-[#263C50] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#263C50] mr-2" />
                Transparent source citations & previews
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-2xl p-7 border border-[#E7E5DF] shadow-subtle flex flex-col justify-between">
              <div>
                <div className="text-3xl font-display font-extrabold text-[#66866E] mb-4">03</div>
                <h3 className="font-display font-bold text-lg text-[#263C50] mb-2">
                  Create and Execute
                </h3>
                <p className="text-sm text-[#737A83] leading-relaxed">
                  Generate professional proposals, scopes of work, and service agreements in seconds. Edit
                  directly in the studio and export directly to Microsoft Word or PDF.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E7E5DF] flex items-center text-xs text-[#263C50] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#66866E] mr-2" />
                Production-ready DOCX & PDF exports
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Use Cases Section */}
      <section id="use-cases" className="py-20 lg:py-28 bg-white border-b border-[#E7E5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#263C50] tracking-tight">
              Built Around the Way VA Elevator Works.
            </h2>
            <p className="text-base sm:text-lg text-[#737A83]">
              Realistic operational scenarios across the key divisions of an elevator service company.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 1 */}
            <div className="p-6 rounded-2xl bg-[#F7F6F2] border border-[#E7E5DF] space-y-3">
              <div className="flex items-center space-x-3 text-[#263C50]">
                <Wrench className="w-5 h-5 text-[#263C50]" />
                <h3 className="font-display font-bold text-base">Operations & Service</h3>
              </div>
              <p className="text-xs text-[#737A83] leading-relaxed">
                Field mechanics quickly pull up wiring interlock diagrams, passenger extraction SOPs, and
                hydraulic valve adjustment standards directly on mobile devices.
              </p>
              <div className="text-[11px] font-mono text-[#647F91] pt-1">
                &ldquo;What is the protocol for emergency entrapment release?&rdquo;
              </div>
            </div>

            {/* 2 */}
            <div className="p-6 rounded-2xl bg-[#F7F6F2] border border-[#E7E5DF] space-y-3">
              <div className="flex items-center space-x-3 text-[#263C50]">
                <Calculator className="w-5 h-5 text-[#B48C65]" />
                <h3 className="font-display font-bold text-base">Sales & Estimating</h3>
              </div>
              <p className="text-xs text-[#737A83] leading-relaxed">
                Account executives rapidly calculate modernization labor hours, look up standard hourly field
                rates, and assemble comprehensive multi-car proposals.
              </p>
              <div className="text-[11px] font-mono text-[#647F91] pt-1">
                &ldquo;What are our standard service rates and volume discounts?&rdquo;
              </div>
            </div>

            {/* 3 */}
            <div className="p-6 rounded-2xl bg-[#F7F6F2] border border-[#E7E5DF] space-y-3">
              <div className="flex items-center space-x-3 text-[#263C50]">
                <Briefcase className="w-5 h-5 text-[#647F91]" />
                <h3 className="font-display font-bold text-base">Project Management</h3>
              </div>
              <p className="text-xs text-[#737A83] leading-relaxed">
                Modernization project managers coordinate crane rigging schedules, verify ASME A17.1 inspection
                milestones, and produce structured punch lists.
              </p>
              <div className="text-[11px] font-mono text-[#647F91] pt-1">
                &ldquo;Show me the 6-phase modernization project checklist.&rdquo;
              </div>
            </div>

            {/* 4 */}
            <div className="p-6 rounded-2xl bg-[#F7F6F2] border border-[#E7E5DF] space-y-3">
              <div className="flex items-center space-x-3 text-[#263C50]">
                <ShieldCheck className="w-5 h-5 text-[#66866E]" />
                <h3 className="font-display font-bold text-base">Safety & Compliance</h3>
              </div>
              <p className="text-xs text-[#737A83] leading-relaxed">
                Field safety officers ensure NFPA 70E arc flash precautions, pit entry safety stop switch tests,
                and top-of-car fall protection procedures are strictly enforced.
              </p>
              <div className="text-[11px] font-mono text-[#647F91] pt-1">
                &ldquo;What safety requirements apply to pit entry and LOTO?&rdquo;
              </div>
            </div>

            {/* 5 */}
            <div className="p-6 rounded-2xl bg-[#F7F6F2] border border-[#E7E5DF] space-y-3">
              <div className="flex items-center space-x-3 text-[#263C50]">
                <Building2 className="w-5 h-5 text-[#819487]" />
                <h3 className="font-display font-bold text-base">Government Contracting</h3>
              </div>
              <p className="text-xs text-[#737A83] leading-relaxed">
                Procurement specialists verify Virginia eVA portal commodity codes (NIGP 295-70), bonding
                capacity statements, and Davis-Bacon prevailing wage compliance.
              </p>
              <div className="text-[11px] font-mono text-[#647F91] pt-1">
                &ldquo;What is required for a public municipal bid submission?&rdquo;
              </div>
            </div>

            {/* 6 */}
            <div className="p-6 rounded-2xl bg-[#F7F6F2] border border-[#E7E5DF] space-y-3">
              <div className="flex items-center space-x-3 text-[#263C50]">
                <Users className="w-5 h-5 text-[#263C50]" />
                <h3 className="font-display font-bold text-base">Administration</h3>
              </div>
              <p className="text-xs text-[#737A83] leading-relaxed">
                Executive leadership audits platform queries, oversees employee onboarding, maintains vendor
                directories, and approves official proposal templates.
              </p>
              <div className="text-[11px] font-mono text-[#647F91] pt-1">
                &ldquo;Review all proposal generations and user access logs.&rdquo;
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="py-20 lg:py-28 bg-[#F7F6F2] border-b border-[#E7E5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white border border-[#E7E5DF] text-xs font-semibold text-[#263C50]">
                <Lock className="w-3.5 h-3.5 text-[#647F91]" />
                <span>Governance & Control</span>
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#263C50] tracking-tight">
                Company Knowledge. Controlled Access.
              </h2>
              <p className="text-base text-[#737A83] leading-relaxed">
                Built to protect your proprietary pricing models, confidential client proposals, and operational
                data through role-based employee boundaries and comprehensive audit logging.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-white rounded-xl border border-[#E7E5DF] shadow-xs space-y-2">
                <div className="text-[#263C50] font-bold text-sm flex items-center">
                  <CheckCircle2 className="w-4 h-4 text-[#66866E] mr-2" />
                  Employee Authentication
                </div>
                <p className="text-xs text-[#737A83]">
                  Internal credentials with session verification and role determination.
                </p>
              </div>

              <div className="p-5 bg-white rounded-xl border border-[#E7E5DF] shadow-xs space-y-2">
                <div className="text-[#263C50] font-bold text-sm flex items-center">
                  <CheckCircle2 className="w-4 h-4 text-[#66866E] mr-2" />
                  Role-Based Access
                </div>
                <p className="text-xs text-[#737A83]">
                  Granular administrative permissions separating field staff from executive management.
                </p>
              </div>

              <div className="p-5 bg-white rounded-xl border border-[#E7E5DF] shadow-xs space-y-2">
                <div className="text-[#263C50] font-bold text-sm flex items-center">
                  <CheckCircle2 className="w-4 h-4 text-[#66866E] mr-2" />
                  Administrative Oversight
                </div>
                <p className="text-xs text-[#737A83]">
                  Full visibility into knowledge source indexing, user accounts, and document templates.
                </p>
              </div>

              <div className="p-5 bg-white rounded-xl border border-[#E7E5DF] shadow-xs space-y-2">
                <div className="text-[#263C50] font-bold text-sm flex items-center">
                  <CheckCircle2 className="w-4 h-4 text-[#66866E] mr-2" />
                  Document Source References
                </div>
                <p className="text-xs text-[#737A83]">
                  Every generated answer is anchored to verified company files with inspectable citations.
                </p>
              </div>

              <div className="p-5 bg-white rounded-xl border border-[#E7E5DF] shadow-xs space-y-2">
                <div className="text-[#263C50] font-bold text-sm flex items-center">
                  <CheckCircle2 className="w-4 h-4 text-[#66866E] mr-2" />
                  Activity & Audit Visibility
                </div>
                <p className="text-xs text-[#737A83]">
                  Complete log of AI questions, document downloads, and template modifications.
                </p>
              </div>

              <div className="p-5 bg-white rounded-xl border border-[#E7E5DF] shadow-xs space-y-2">
                <div className="text-[#263C50] font-bold text-sm flex items-center">
                  <CheckCircle2 className="w-4 h-4 text-[#66866E] mr-2" />
                  Local Workspace Isolation
                </div>
                <p className="text-xs text-[#737A83]">
                  Demonstration state maintained cleanly in local client-side memory without cloud exposure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-20 lg:py-28 bg-[#263C50] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
            Make Your Company&apos;s Knowledge Work Smarter.
          </h2>
          <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto">
            Give your team a faster, more intelligent way to find information and get work done. Experience
            the live enterprise demo now.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              onClick={handleStartDemo}
              className="px-8 py-4 rounded-xl bg-white hover:bg-[#F7F6F2] text-[#263C50] font-bold text-base shadow-elevated transition-all flex items-center space-x-2 group"
            >
              <span>Enter VA Elevator Intelligence</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => navigate('login')}
              className="px-6 py-4 rounded-xl bg-[#263C50] hover:bg-[#1C2E3E] border border-white/20 text-white font-semibold text-sm transition-all"
            >
              Sign In with Demo Credentials
            </button>
          </div>
        </div>
      </section>

      {/* Premium Footer */}
      <footer className="bg-white border-t border-[#E7E5DF] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            {/* Col 1: Wordmark & Info */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-[#263C50] text-white flex items-center justify-center font-display font-extrabold text-sm">
                  VA
                </div>
                <div>
                  <span className="font-display font-bold text-base tracking-tight text-[#263C50] block">
                    VA ELEVATOR
                  </span>
                  <span className="text-[10px] uppercase font-semibold text-[#B48C65] tracking-widest block">
                    Intelligence
                  </span>
                </div>
              </div>
              <p className="text-xs text-[#737A83] max-w-sm leading-relaxed">
                Internal AI-Powered Knowledge & Document Assistant. A centralized intelligence ecosystem for
                commercial elevator operations, safety compliance, estimating and execution.
              </p>
              <div className="text-[11px] text-[#737A83]">
                Demo Environment • Fictional Demonstration Data for VA Elevator
              </div>
            </div>

            {/* Col 2: Platform Links */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-[#263C50] uppercase tracking-wider">Platform</h4>
              <ul className="space-y-2 text-xs text-[#737A83]">
                <li>
                  <button onClick={() => navigate('dashboard')} className="hover:text-[#263C50]">
                    Operational Dashboard
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate('assistant')} className="hover:text-[#263C50]">
                    AI Knowledge Assistant
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate('library')} className="hover:text-[#263C50]">
                    Document Library
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate('generator')} className="hover:text-[#263C50]">
                    Document Studio
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 3: Capabilities Links */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-[#263C50] uppercase tracking-wider">Capabilities</h4>
              <ul className="space-y-2 text-xs text-[#737A83]">
                <li>
                  <button onClick={() => navigate('search')} className="hover:text-[#263C50]">
                    Semantic Search
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate('categories')} className="hover:text-[#263C50]">
                    Category Exploration
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate('templates')} className="hover:text-[#263C50]">
                    Contract Templates
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate('my-documents')} className="hover:text-[#263C50]">
                    Export to DOCX / PDF
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 4: Demo Contacts & Admin */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-[#263C50] uppercase tracking-wider">Administration</h4>
              <ul className="space-y-2 text-xs text-[#737A83]">
                <li>
                  <button onClick={() => navigate('admin-dashboard')} className="hover:text-[#263C50]">
                    Admin Control Center
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate('user-management')} className="hover:text-[#263C50]">
                    User Access Management
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate('activity-logs')} className="hover:text-[#263C50]">
                    System Activity Logs
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate('help')} className="hover:text-[#263C50]">
                    Help & Documentation
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-[#E7E5DF] flex flex-col sm:flex-row items-center justify-between text-xs text-[#737A83] space-y-3 sm:space-y-0">
            <div>
              &copy; {new Date().getFullYear()} VA Elevator. All rights reserved. Enterprise AI Knowledge Prototype.
            </div>
            <div className="flex items-center space-x-5">
              <span>Confidential & Proprietary</span>
              <span>Demo Build v1.0</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
