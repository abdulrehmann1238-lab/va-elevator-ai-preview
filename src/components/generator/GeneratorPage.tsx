import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { DocumentType, GeneratedDocument } from '../../types';
import {
  FilePlus2,
  FileText,
  Briefcase,
  Layers,
  Sparkles,
  Check,
  Download,
  Copy,
  RotateCcw,
  Save,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Building2,
  Calendar,
  DollarSign,
  Clock,
  ArrowLeft,
  FileCheck,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { exportDocumentToWord } from '../../utils/exportDocx';
import { exportDocumentToPdf } from '../../utils/exportPdf';

export const GeneratorPage: React.FC = () => {
  const {
    saveGeneratedDocument,
    activeEditingDocument,
    setActiveEditingDocument,
    documents,
    templates,
    navigate,
    showToast,
  } = useApp();

  const [selectedType, setSelectedType] = useState<DocumentType>('Customer Proposal');
  const [isConfiguring, setIsConfiguring] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(0);

  // Form State
  const [customerName, setCustomerName] = useState('Fairfax Health Systems');
  const [contactPerson, setContactPerson] = useState('Dr. Gregory Vance, VP Facilities');
  const [contactEmail, setContactEmail] = useState('gvance@fairfaxhealth.demo');
  const [projectName, setProjectName] = useState('Fairfax Medical Pavilion — Elevator Modernization');
  const [projectLocation, setProjectLocation] = useState('8400 Arlington Blvd, Fairfax, VA 22031');
  const [projectType, setProjectType] = useState('Overhead Geared Traction Modernization (2 Cars)');
  const [existingEquipment, setExistingEquipment] = useState('1994 Relay-Logic Geared Traction, 350 FPM, 8 Landings');
  const [scopeDescription, setScopeDescription] = useState('Full controller modernization with VVVF regenerative drives, closed-loop door operators, LED fixtures, and Code Blue medical priority.');
  const [estimatedTimeline, setEstimatedTimeline] = useState('12-14 Weeks from Engineering Release');
  const [pricingInfo, setPricingInfo] = useState('$148,500.00 Turnkey (Standard Commercial Pricing Schedule)');
  const [selectedSources, setSelectedSources] = useState<string[]>([
    'Modernization Project Procedure.pdf',
    'Service Pricing Schedule.xlsx',
    'Standard Modernization Proposal.docx',
  ]);
  const [selectedTemplate, setSelectedTemplate] = useState('Standard Modernization Proposal');

  // Active Editor State
  const [editorDoc, setEditorDoc] = useState<GeneratedDocument | null>(activeEditingDocument);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const documentTypes: { type: DocumentType; icon: React.ReactNode; desc: string; useCase: string }[] = [
    {
      type: 'Customer Proposal',
      icon: <FileText className="w-5 h-5 text-[#263C50]" />,
      desc: 'Complete turnkey proposals for elevator modernizations, repairs and new installations.',
      useCase: 'Modernization projects & major equipment overhauls'
    },
    {
      type: 'Scope of Work',
      icon: <Briefcase className="w-5 h-5 text-[#647F91]" />,
      desc: 'Detailed engineering specifications outlining mechanical, electrical and safety boundaries.',
      useCase: 'Subcontractor tenders & project management staging'
    },
    {
      type: 'Service Agreement',
      icon: <Layers className="w-5 h-5 text-[#66866E]" />,
      desc: 'Annual and multi-year preventive maintenance contracts with SLA guarantees.',
      useCase: 'Commercial property managers & residential high-rises'
    },
    {
      type: 'Bid Response',
      icon: <Building2 className="w-5 h-5 text-[#819487]" />,
      desc: 'Official responses to state, municipal, and educational public elevator solicitations.',
      useCase: 'Commonwealth of Virginia eVA tender submissions'
    },
    {
      type: 'Safety Plan',
      icon: <ShieldCheck className="w-5 h-5 text-[#B48C65]" />,
      desc: 'Site-specific hoistway safety plans, LOTO checklists, and OSHA hazard assessments.',
      useCase: 'General contractor safety audits & high-risk field work'
    },
    {
      type: 'Customer Correspondence',
      icon: <FileCheck className="w-5 h-5 text-[#4F6676]" />,
      desc: 'Official letters detailing state inspection results, deficiency remedies, and scheduling.',
      useCase: 'Municipal inspection pass/fail resolution'
    },
    {
      type: 'Internal Report',
      icon: <Calendar className="w-5 h-5 text-[#737A83]" />,
      desc: 'Executive summaries of quarterly route maintenance, call-back frequency, and parts expenditure.',
      useCase: 'Operations director review & fleet tracking'
    },
    {
      type: 'Meeting Summary',
      icon: <Clock className="w-5 h-5 text-[#C69A5C]" />,
      desc: 'Formal minutes and action items from building owner design consultations and pre-bid walk-throughs.',
      useCase: 'Owner kickoff meetings & architect coordination'
    }
  ];

  const handleSelectType = (type: DocumentType) => {
    setSelectedType(type);
    setIsConfiguring(true);
  };

  const handleToggleSource = (filename: string) => {
    setSelectedSources(prev =>
      prev.includes(filename) ? prev.filter(s => s !== filename) : [...prev, filename]
    );
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setCurrentStep(0);

    // Progress step simulation
    const steps = [
      'Reviewing project information and parameters...',
      'Referencing company knowledge & safety standards (ASME A17.1)...',
      'Applying selected template & approved commercial pricing...',
      'Preparing finalized executive document & formatting...'
    ];

    for (let i = 0; i < steps.length; i++) {
      setCurrentStep(i);
      await new Promise(r => setTimeout(r, 650));
    }

    // Build complete mock document with rich, realistic content
    const newDoc: GeneratedDocument = {
      id: 'gen-' + Date.now(),
      title: `${customerName} — ${selectedType}`,
      type: selectedType,
      customerName,
      projectName,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      status: 'Finalized',
      referencedSources: selectedSources,
      templateUsed: selectedTemplate,
      metadata: {
        location: projectLocation,
        contactPerson,
        contactEmail,
        estimatedValue: pricingInfo,
        timeline: estimatedTimeline
      },
      content: `ELEVATOR MODERNIZATION PROPOSAL
VA ELEVATOR SERVICES & SYSTEMS

Prepared for: ${customerName}
Attention: ${contactPerson} (${contactEmail})
Project Location: ${projectLocation}
Date: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
Document Reference: VA-PROP-${Math.floor(Math.random() * 90000 + 10000)}

1. EXECUTIVE SUMMARY & STATEMENT OF WORK
VA Elevator is pleased to submit this comprehensive modernization proposal for the vertical transportation equipment located at ${projectLocation}. Our proposed modernization will transform elevator ride performance, dispatching efficiency, energy utilization, and passenger safety while ensuring 100% compliance with current ASME A17.1 / CSA B44 Safety Code for Elevators and Escalators.

2. EXISTING EQUIPMENT ANALYSIS
• Installation Overview: ${existingEquipment}
• Primary Challenges: Obsolescence of relay-logic components, intermittent door lock circuit faults, high heat dissipation in machine room, and leveling variance exceeding code tolerance.
• Environmental Considerations: Healthcare facility requiring continuous accessibility and rapid emergency recall priority.

3. PROPOSED SCOPE OF MODERNIZATION
VA Elevator shall supply all certified labor, engineering, equipment, scaffolding, and municipal filing required to execute the following scope:

a) Microprocessor Dispatch Controller Upgrade:
Furnish and install a non-proprietary microprocessor duplex dispatch controller. System features solid-state variable voltage variable frequency (VVVF) regenerative motor drive, reducing electrical power consumption by up to 35% while delivering smooth S-curve acceleration and deceleration.

b) Closed-Loop Door Operator Retrofit:
Install high-duty closed-loop solid-state door operator on each car. Includes infrared 3D multi-beam curtain-of-light door protection detectors to eliminate passenger door strikes.

c) Architectural Cab & Landing Fixtures:
Install new heavy-gauge brushed 304 stainless steel Car Operating Panels (COP) featuring high-intensity LED position indicators, braille ADA tactile plates, hands-free emergency communication system, and Code Blue emergency medical priority key switches.

d) Machine Room & Hoistway Enhancements:
Replace governor cable, inspect car safety gear, install auxiliary battery emergency lowering unit, and replace traveling cable with modern shielded pairs.

4. ESTIMATED PROJECT TIMELINE
• Engineering, Approvals & Submittals: 3 Weeks
• OEM Equipment Manufacturing & Delivery: 6 Weeks
• Mechanical & Electrical Hoistway Installation: 3 Weeks per elevator car
• Municipal Inspection & State Certification: 1 Week
Project Target Completion: ${estimatedTimeline}

5. COMMERCIAL TERMS & INVESTMENT SUMMARY
Total Turnkey Modernization Investment: ${pricingInfo}
Milestone Billing Schedule:
• 30% Upon contract execution and engineering release
• 40% Upon delivery of controllers, drives, and fixtures to site
• 20% Upon mechanical completion and initial running on inspection
• 10% Upon final municipal certificate of operation and customer handover

6. STANDARD EXCLUSIONS
• Incoming 3-phase electrical power feeders to machine room main disconnect.
• Machine room heating, ventilation, and air conditioning (HVAC) to maintain temperature between 55°F and 90°F.
• Structural hoistway alterations, shaft enlargement, or architectural drywall enclosures.

7. WARRANTY & SERVICE COMMITMENT
All newly installed equipment is backed by VA Elevator's comprehensive twelve (12) month warranty covering all parts and labor, supplemented by three (3) months of complimentary monthly preventive maintenance examinations.

8. AUTHORIZATION & ACCEPTANCE
IN WITNESS WHEREOF, the parties hereto have executed this Modernization Proposal as of the date written below:

Accepted for ${customerName}:
Signature: _________________________________________
Name: ${contactPerson}
Title: _____________________________________________
Date: ______________________________________________`
    };

    saveGeneratedDocument(newDoc);
    setEditorDoc(newDoc);
    setIsGenerating(false);

    // Trigger celebration confetti
    confetti({
      particleCount: 65,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  const handleSaveEditor = () => {
    if (!editorDoc) return;
    setIsSaving(true);
    setTimeout(() => {
      saveGeneratedDocument(editorDoc);
      setIsSaving(false);
      showToast('Document saved successfully.');
    }, 300);
  };

  const handleExportDocx = async () => {
    if (!editorDoc) return;
    showToast('Exporting to Microsoft Word (.docx)...', 'info');
    await exportDocumentToWord(editorDoc);
    showToast(`"${editorDoc.title}.docx" downloaded successfully!`);
  };

  const handleExportPdf = () => {
    if (!editorDoc) return;
    showToast('Exporting to Adobe PDF (.pdf)...', 'info');
    exportDocumentToPdf(editorDoc);
    showToast(`"${editorDoc.title}.pdf" downloaded successfully!`);
  };

  // If in Editor Mode
  if (editorDoc) {
    return (
      <div className="space-y-6 pb-12 animate-fade-in font-sans">
        {/* Editor Top Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-[#E7E5DF] shadow-subtle">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => {
                setEditorDoc(null);
                setActiveEditingDocument(null);
              }}
              className="p-2 text-[#737A83] hover:text-[#252B33] hover:bg-[#F7F6F2] rounded-xl transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] uppercase font-bold text-[#66866E] bg-[#66866E]/10 px-2 py-0.5 rounded-full">
                  {editorDoc.status}
                </span>
                <span className="text-xs text-[#737A83] font-mono">{editorDoc.type}</span>
              </div>
              <input
                type="text"
                value={editorDoc.title}
                onChange={e => setEditorDoc({ ...editorDoc, title: e.target.value })}
                className="font-display font-bold text-lg sm:text-xl text-[#263C50] bg-transparent border-none outline-none focus:ring-1 focus:ring-[#263C50] rounded px-1 -ml-1 mt-0.5 w-full max-w-xl"
              />
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleSaveEditor}
              disabled={isSaving}
              className="px-3.5 py-2 bg-white hover:bg-[#F7F6F2] border border-[#E7E5DF] text-[#252B33] text-xs font-semibold rounded-xl transition-colors flex items-center space-x-1.5 shadow-2xs"
            >
              <Save className="w-3.5 h-3.5 text-[#647F91]" />
              <span>{isSaving ? 'Saving...' : 'Save Draft'}</span>
            </button>

            <button
              onClick={handleExportDocx}
              className="px-3.5 py-2 bg-[#263C50] hover:bg-[#1C2E3E] text-white text-xs font-semibold rounded-xl shadow-xs transition-colors flex items-center space-x-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Word (.docx)</span>
            </button>

            <button
              onClick={handleExportPdf}
              className="px-3.5 py-2 bg-[#B48C65] hover:bg-[#9E7854] text-white text-xs font-semibold rounded-xl shadow-xs transition-colors flex items-center space-x-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF (.pdf)</span>
            </button>

            <button
              onClick={() => {
                navigator.clipboard.writeText(editorDoc.content);
                showToast('Document text copied to clipboard.');
              }}
              className="p-2 text-[#737A83] hover:text-[#252B33] hover:bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl transition-colors"
              title="Copy all text"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Editor Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Document View/Editor */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-[#E7E5DF] shadow-card overflow-hidden">
            {/* Formatting tool strip */}
            <div className="px-5 py-2.5 bg-[#F7F6F2] border-b border-[#E7E5DF] flex items-center justify-between text-xs text-[#737A83]">
              <span className="font-semibold text-[#263C50]">Interactive Document Editor</span>
              <span>Changes reflect immediately in Word & PDF exports</span>
            </div>

            <div className="p-6 sm:p-8">
              <textarea
                rows={28}
                value={editorDoc.content}
                onChange={e => setEditorDoc({ ...editorDoc, content: e.target.value })}
                className="w-full font-mono text-xs sm:text-sm text-[#252B33] bg-[#F7F6F2]/40 hover:bg-[#F7F6F2]/80 focus:bg-white p-5 border border-[#E7E5DF] focus:border-[#263C50] rounded-xl outline-none leading-relaxed transition-colors resize-y"
              />
            </div>
          </div>

          {/* Sidebar: Metadata & Source Citations */}
          <div className="lg:col-span-4 space-y-5">
            {/* Metadata Card */}
            <div className="bg-white rounded-2xl border border-[#E7E5DF] p-5 shadow-xs space-y-4">
              <h4 className="font-display font-bold text-sm text-[#263C50]">
                Document Parameters
              </h4>
              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-[#737A83] block">Account / Client:</span>
                  <span className="font-semibold text-[#252B33]">{editorDoc.customerName}</span>
                </div>
                <div>
                  <span className="text-[#737A83] block">Project:</span>
                  <span className="font-semibold text-[#252B33]">{editorDoc.projectName}</span>
                </div>
                <div>
                  <span className="text-[#737A83] block">Facility Location:</span>
                  <span className="font-medium text-[#252B33]">{editorDoc.metadata?.location || 'Fairfax, VA'}</span>
                </div>
                <div>
                  <span className="text-[#737A83] block">Estimated Value:</span>
                  <span className="font-mono font-bold text-[#263C50]">{editorDoc.metadata?.estimatedValue || '$148,500.00'}</span>
                </div>
                <div>
                  <span className="text-[#737A83] block">Template Applied:</span>
                  <span className="font-medium text-[#647F91]">{editorDoc.templateUsed}</span>
                </div>
              </div>
            </div>

            {/* Knowledge Sources Cited */}
            <div className="bg-white rounded-2xl border border-[#E7E5DF] p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-display font-bold text-sm text-[#263C50]">
                  Grounded Knowledge Sources
                </h4>
                <ShieldCheck className="w-4 h-4 text-[#66866E]" />
              </div>
              <div className="space-y-2">
                {editorDoc.referencedSources.map((src, i) => (
                  <div
                    key={i}
                    className="p-2.5 bg-[#F7F6F2] rounded-xl border border-[#E7E5DF] text-xs font-medium text-[#252B33] flex items-center space-x-2"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#647F91]" />
                    <span className="truncate">{src}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // If in Generation Progress Modal State
  if (isGenerating) {
    const steps = [
      'Reviewing project information and parameters',
      'Referencing company knowledge & safety standards (ASME A17.1)',
      'Applying selected template & approved commercial pricing',
      'Preparing finalized executive document & formatting'
    ];

    return (
      <div className="max-w-xl mx-auto py-16 text-center space-y-8 animate-fade-in font-sans">
        <div className="w-16 h-16 rounded-2xl bg-[#263C50] text-white flex items-center justify-center mx-auto shadow-elevated">
          <Sparkles className="w-8 h-8 text-[#B48C65] animate-spin" />
        </div>

        <div className="space-y-2">
          <h2 className="font-display font-extrabold text-2xl text-[#263C50]">
            Generating {selectedType}...
          </h2>
          <p className="text-xs sm:text-sm text-[#737A83]">
            Synthesizing VA Elevator engineering procedures, pricing models and compliance language.
          </p>
        </div>

        {/* Steps Progress */}
        <div className="bg-white p-6 rounded-2xl border border-[#E7E5DF] shadow-subtle space-y-3 text-left">
          {steps.map((st, idx) => (
            <div key={idx} className="flex items-center space-x-3 text-xs sm:text-sm">
              {idx < currentStep ? (
                <div className="w-5 h-5 rounded-full bg-[#66866E] text-white flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </div>
              ) : idx === currentStep ? (
                <div className="w-5 h-5 rounded-full bg-[#263C50] text-white flex items-center justify-center animate-pulse">
                  <span className="text-[10px] font-bold">{idx + 1}</span>
                </div>
              ) : (
                <div className="w-5 h-5 rounded-full bg-[#E7E5DF] text-[#737A83] flex items-center justify-center text-[10px]">
                  {idx + 1}
                </div>
              )}
              <span className={`font-medium ${idx === currentStep ? 'text-[#263C50] font-bold' : idx < currentStep ? 'text-[#66866E]' : 'text-[#737A83]'}`}>
                {st}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12 animate-fade-in font-sans">
      {/* Studio Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-white to-[#F0EFEA] p-6 sm:p-8 rounded-2xl border border-[#E7E5DF] shadow-subtle">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#66866E]" />
            <span className="text-xs font-semibold text-[#647F91] uppercase tracking-wider">
              Intelligent Document Studio
            </span>
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#263C50]">
            Create Professional Documents with AI.
          </h1>
          <p className="text-sm text-[#737A83]">
            Generate business-ready documents using your company&apos;s knowledge and approved templates.
          </p>
        </div>

        <button
          onClick={() => navigate('my-documents')}
          className="px-4 py-2.5 bg-white hover:bg-[#F7F6F2] border border-[#E7E5DF] text-[#252B33] text-xs sm:text-sm font-semibold rounded-xl transition-colors shadow-2xs flex items-center space-x-1.5"
        >
          <span>View My Documents</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {!isConfiguring ? (
        /* Step 1: Select Document Type (8 Cards) */
        <div className="space-y-4">
          <div>
            <h3 className="font-display font-bold text-lg text-[#263C50]">
              Select Document Type to Generate
            </h3>
            <p className="text-xs text-[#737A83]">
              Choose from 8 standardized operational templates calibrated for the vertical transportation sector.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {documentTypes.map((dt, idx) => (
              <div
                key={idx}
                onClick={() => handleSelectType(dt.type)}
                className="card-subtle p-5 cursor-pointer hover:-translate-y-1 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#F7F6F2] border border-[#E7E5DF] flex items-center justify-center mb-4 group-hover:bg-[#263C50] group-hover:text-white transition-colors">
                    {dt.icon}
                  </div>
                  <h4 className="font-display font-bold text-sm text-[#263C50] mb-1.5 group-hover:text-[#1C2E3E]">
                    {dt.type}
                  </h4>
                  <p className="text-xs text-[#737A83] leading-relaxed mb-3">
                    {dt.desc}
                  </p>
                </div>
                <div>
                  <div className="pt-3 border-t border-[#E7E5DF] text-[11px] text-[#647F91] font-medium flex items-center justify-between">
                    <span>Use Case: {dt.useCase.split('&')[0]}</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Step 2: Configure Generation Parameters Form */
        <div className="bg-white rounded-2xl border border-[#E7E5DF] p-6 sm:p-8 shadow-card space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E7E5DF]">
            <div>
              <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-[#263C50]/10 text-[#263C50] text-xs font-semibold mb-1">
                <FileText className="w-3.5 h-3.5" />
                <span>Configuring: {selectedType}</span>
              </div>
              <h3 className="font-display font-bold text-xl text-[#263C50]">
                Enter Project & Customer Specifications
              </h3>
            </div>
            <button
              onClick={() => setIsConfiguring(false)}
              className="text-xs text-[#737A83] hover:text-[#252B33] font-medium"
            >
              Choose different type
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Customer Information */}
            <div className="space-y-4">
              <h4 className="font-semibold text-xs text-[#737A83] uppercase tracking-wider">
                1. Customer & Account Information
              </h4>

              <div>
                <label className="block text-xs font-semibold text-[#252B33] mb-1">
                  Customer / Organization Name
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={e => setCustomerName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F6F2] border border-[#E7E5DF] focus:border-[#263C50] rounded-xl text-xs sm:text-sm text-[#252B33] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252B33] mb-1">
                  Contact Person & Title
                </label>
                <input
                  type="text"
                  value={contactPerson}
                  onChange={e => setContactPerson(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F6F2] border border-[#E7E5DF] focus:border-[#263C50] rounded-xl text-xs sm:text-sm text-[#252B33] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252B33] mb-1">
                  Contact Email
                </label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={e => setContactEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F6F2] border border-[#E7E5DF] focus:border-[#263C50] rounded-xl text-xs sm:text-sm text-[#252B33] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252B33] mb-1">
                  Project Location / Facility Address
                </label>
                <input
                  type="text"
                  value={projectLocation}
                  onChange={e => setProjectLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F6F2] border border-[#E7E5DF] focus:border-[#263C50] rounded-xl text-xs sm:text-sm text-[#252B33] outline-none"
                />
              </div>
            </div>

            {/* Project Details */}
            <div className="space-y-4">
              <h4 className="font-semibold text-xs text-[#737A83] uppercase tracking-wider">
                2. Project & Technical Scope
              </h4>

              <div>
                <label className="block text-xs font-semibold text-[#252B33] mb-1">
                  Project Name
                </label>
                <input
                  type="text"
                  value={projectName}
                  onChange={e => setProjectName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F6F2] border border-[#E7E5DF] focus:border-[#263C50] rounded-xl text-xs sm:text-sm text-[#252B33] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252B33] mb-1">
                  Existing Equipment & Condition
                </label>
                <input
                  type="text"
                  value={existingEquipment}
                  onChange={e => setExistingEquipment(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F6F2] border border-[#E7E5DF] focus:border-[#263C50] rounded-xl text-xs sm:text-sm text-[#252B33] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252B33] mb-1">
                  Scope Description
                </label>
                <textarea
                  rows={2}
                  value={scopeDescription}
                  onChange={e => setScopeDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F6F2] border border-[#E7E5DF] focus:border-[#263C50] rounded-xl text-xs sm:text-sm text-[#252B33] outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#252B33] mb-1">
                    Timeline Target
                  </label>
                  <input
                    type="text"
                    value={estimatedTimeline}
                    onChange={e => setEstimatedTimeline(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F2] border border-[#E7E5DF] focus:border-[#263C50] rounded-xl text-xs sm:text-sm text-[#252B33] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#252B33] mb-1">
                    Estimated Pricing
                  </label>
                  <input
                    type="text"
                    value={pricingInfo}
                    onChange={e => setPricingInfo(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F2] border border-[#E7E5DF] focus:border-[#263C50] rounded-xl text-xs sm:text-sm text-[#252B33] outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Knowledge Sources & Template Selection */}
          <div className="pt-4 border-t border-[#E7E5DF] space-y-4">
            <h4 className="font-semibold text-xs text-[#737A83] uppercase tracking-wider">
              3. Grounding Sources & Approved Template
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Select Sources */}
              <div>
                <label className="block text-xs font-semibold text-[#252B33] mb-2">
                  Select Grounding Knowledge Documents:
                </label>
                <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                  {documents.slice(0, 6).map(doc => {
                    const isSelected = selectedSources.includes(doc.filename);
                    return (
                      <div
                        key={doc.id}
                        onClick={() => handleToggleSource(doc.filename)}
                        className={`p-2.5 rounded-xl border text-xs cursor-pointer flex items-center justify-between transition-colors ${
                          isSelected
                            ? 'bg-[#263C50]/5 border-[#263C50] text-[#263C50] font-semibold'
                            : 'bg-[#F7F6F2] border-[#E7E5DF] text-[#737A83]'
                        }`}
                      >
                        <div className="flex items-center space-x-2 truncate">
                          <FileText className="w-3.5 h-3.5 text-[#647F91]" />
                          <span className="truncate">{doc.filename}</span>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-[#263C50]" />}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Select Template */}
              <div>
                <label className="block text-xs font-semibold text-[#252B33] mb-2">
                  Select Document Base Template:
                </label>
                <div className="space-y-1.5">
                  {templates.slice(0, 3).map(tpl => (
                    <div
                      key={tpl.id}
                      onClick={() => setSelectedTemplate(tpl.name)}
                      className={`p-2.5 rounded-xl border text-xs cursor-pointer flex items-center justify-between transition-colors ${
                        selectedTemplate === tpl.name
                          ? 'bg-[#263C50]/5 border-[#263C50] text-[#263C50] font-semibold'
                          : 'bg-[#F7F6F2] border-[#E7E5DF] text-[#737A83]'
                      }`}
                    >
                      <div className="flex items-center space-x-2 truncate">
                        <Layers className="w-3.5 h-3.5 text-[#B48C65]" />
                        <span className="truncate">{tpl.name}</span>
                      </div>
                      {selectedTemplate === tpl.name && <Check className="w-4 h-4 text-[#263C50]" />}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Primary Generation CTA */}
          <div className="pt-6 border-t border-[#E7E5DF] flex items-center justify-between">
            <span className="text-xs text-[#737A83]">
              Pre-configured with ASME A17.1 elevator safety boilerplate
            </span>
            <button
              onClick={handleGenerate}
              className="px-6 py-3.5 bg-[#263C50] hover:bg-[#1C2E3E] text-white font-semibold text-sm rounded-xl shadow-elevated transition-all flex items-center space-x-2 group cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#B48C65]" />
              <span>Generate Document</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
