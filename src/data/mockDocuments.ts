import { KnowledgeDocument } from '../types';

export const INITIAL_KNOWLEDGE_DOCUMENTS: KnowledgeDocument[] = [
  // Operations & Procedures
  {
    id: 'doc-ops-01',
    title: 'Modernization Project Procedure',
    filename: 'Modernization Project Procedure.pdf',
    category: 'Operations & Procedures',
    format: 'pdf',
    size: '2.4 MB',
    lastUpdated: '2026-10-14',
    version: 'v4.2',
    indexingStatus: 'Indexed',
    description: 'End-to-end standard operating procedure for commercial and residential elevator modernization projects, including initial site assessment, scope definition, safety compliance, and commissioning.',
    excerpt: 'The modernization workflow encompasses: 1) Initial Site Assessment, 2) Modernization Scope Development, 3) Proposal and Estimating, 4) Project Planning & Logistics, 5) Execution & Rigging, 6) Testing and State Inspection Handover.',
    sections: [
      {
        title: '1. Initial Site Assessment & Hoistway Audit',
        content: 'Prior to developing any modernization quote, technicians must inspect machine room clearance, overhead height, pit depth, guide rail alignment, and incoming 3-phase electrical supply. Document all existing motor-generator (MG) sets or legacy relay-based controllers.'
      },
      {
        title: '2. Scope of Work & Equipment Specification',
        content: 'Identify modernization packages: VVVF regenerative drive upgrades, microprocessor dispatch controllers, closed-loop door operators, safety gear, car operating panels (COP), and ADA-compliant hall fixtures.'
      },
      {
        title: '3. Proposal and Estimating Coordination',
        content: 'Generate formal scope of work aligning with ASME A17.1 / CSA B44 safety codes. Calculate labor hours based on elevator bank configuration (geared traction vs hydraulic).'
      },
      {
        title: '4. Project Execution & Hoistway Safety',
        content: 'Enforce lockout/tagout, hoistway barricades at every landing, top-of-car inspection controls, and secondary fall protection during cab refurbishment and rope replacement.'
      },
      {
        title: '5. Inspection & Final Turnover',
        content: 'Conduct full-load buffer tests, emergency terminal stopping device tests, firefighters emergency operation (Phase I and Phase II), and coordinate state/municipal inspector acceptance.'
      }
    ]
  },
  {
    id: 'doc-ops-02',
    title: 'Elevator Maintenance Procedure',
    filename: 'Elevator Maintenance Procedure.docx',
    category: 'Operations & Procedures',
    format: 'docx',
    size: '1.8 MB',
    lastUpdated: '2026-10-28',
    version: 'v3.1',
    indexingStatus: 'Indexed',
    description: 'Monthly and quarterly preventive maintenance check routines for hydraulic, geared traction, and gearless traction passenger elevators.',
    excerpt: 'Covers hydraulic cylinder seals, valve manifold calibration, traction machine lubrication, governor tensioners, wire rope strand inspections, and door detector safety edges.',
    sections: [
      {
        title: 'Monthly Inspection Routines',
        content: 'Test infrared light curtains, door reversal mechanisms, leveling accuracy within +/- 1/4 inch, emergency car lighting, and alarm bell interlocks.'
      },
      {
        title: 'Quarterly Machine Room Maintenance',
        content: 'Check machine brake air gap, inspect brake lining wear, measure motor brush length, test thermal overloads, and analyze hydraulic oil cleanliness and operating temperature.'
      }
    ]
  },
  {
    id: 'doc-ops-03',
    title: 'Service Call Workflow & Dispatch SOP',
    filename: 'Service Call Workflow.pdf',
    category: 'Operations & Procedures',
    format: 'pdf',
    size: '1.1 MB',
    lastUpdated: '2026-11-02',
    version: 'v2.8',
    indexingStatus: 'Indexed',
    description: 'Protocol for logging customer trouble calls, dispatching on-call field technicians, entrapment prioritization, and digital work order sign-off.',
    excerpt: 'Passenger entrapments must receive Level 1 Emergency dispatch priority with guaranteed technician site arrival within 45 minutes.',
    sections: [
      {
        title: 'Priority Classifications',
        content: 'Level 1: Passenger Entrapment (Immediate dispatch, <45 min arrival). Level 2: Entire Bank Down / Hospital Service (<90 min). Level 3: Single Car in Multi-Car Bank (<3 hours). Level 4: Cosmetic or Non-Critical Noise (Next business day).'
      }
    ]
  },
  {
    id: 'doc-ops-04',
    title: 'Emergency Repair Procedure & Entrapment Protocol',
    filename: 'Emergency Repair Procedure.pdf',
    category: 'Operations & Procedures',
    format: 'pdf',
    size: '3.1 MB',
    lastUpdated: '2026-09-18',
    version: 'v5.0',
    indexingStatus: 'Indexed',
    description: 'Authorized technical protocol for safely extracting passengers from stalled elevators, manual brake release on traction machines, and hydraulic lowering valve operations.',
    excerpt: 'Technicians must establish direct verbal contact with passengers before attempting manual machine brake release or hydraulic lowering.'
  },
  {
    id: 'doc-ops-05',
    title: 'Project Execution Checklist',
    filename: 'Project Execution Checklist.docx',
    category: 'Operations & Procedures',
    format: 'docx',
    size: '850 KB',
    lastUpdated: '2026-10-05',
    version: 'v2.2',
    indexingStatus: 'Indexed',
    description: 'Field checklist covering pre-construction staging, machine room disconnect verification, crane rigging coordination, and punch list sign-offs.',
    excerpt: 'Verification checkpoints for site delivery, hoistway ventilation, fire alarm interface testing, and key switch compliance.'
  },

  // Pricing & Estimating
  {
    id: 'doc-price-01',
    title: 'Service Pricing Schedule',
    filename: 'Service Pricing Schedule.xlsx',
    category: 'Pricing & Estimating',
    format: 'xlsx',
    size: '720 KB',
    lastUpdated: '2026-11-15',
    version: 'v2026.4',
    indexingStatus: 'Indexed',
    description: 'Current standard field labor rates, diagnostic travel fees, after-hours emergency surcharges, and preventive maintenance contract tiers.',
    excerpt: 'Standard Service Visit: $185/hr; Diagnostic Inspection: $225/hr; After-Hours & Weekend Emergency: $325/hr; Preventive Maintenance: $165/hr. Illustrative demo pricing — verify against approved company pricing documents.',
    sections: [
      {
        title: 'Standard Commercial Hourly Rates (Demo)',
        content: 'Standard Business Hours (M-F 8am-5pm): $185.00/hr. Diagnostic & Expert Troubleshooting: $225.00/hr. Overtime (Weekdays outside 8am-5pm & Saturdays): $275.00/hr. Sunday & Statutory Holidays: $325.00/hr.'
      },
      {
        title: 'Preventive Maintenance Service Tiers',
        content: 'Tier 1 Lubrication & Examination (Oil & Grease): $165/unit/mo. Tier 2 Full Maintenance (Parts & Labor, standard hours): $340/unit/mo. Tier 3 Comprehensive 24/7 (All-inclusive including after-hours emergency calls): $520/unit/mo.'
      }
    ]
  },
  {
    id: 'doc-price-02',
    title: 'Modernization Estimating Guide',
    filename: 'Modernization Estimating Guide.xlsx',
    category: 'Pricing & Estimating',
    format: 'xlsx',
    size: '1.4 MB',
    lastUpdated: '2026-10-30',
    version: 'v3.3',
    indexingStatus: 'Indexed',
    description: 'Cost estimation workbook for cab modernization, controller replacement, door operator retrofits, hydraulic power unit overhauls, and hoist cable replacement.',
    excerpt: 'Provides standard labor hour formulas per landing and car speed for traction and hydraulic installations.'
  },
  {
    id: 'doc-price-03',
    title: 'Maintenance Contract Pricing Matrix',
    filename: 'Maintenance Contract Pricing.xlsx',
    category: 'Pricing & Estimating',
    format: 'xlsx',
    size: '940 KB',
    lastUpdated: '2026-11-01',
    version: 'v2.9',
    indexingStatus: 'Indexed',
    description: 'Discount structures for multi-car building complexes, commercial property management portfolios, and educational campus contracts.',
    excerpt: 'Volume discounts: 2-4 units (5% discount), 5-9 units (10% discount), 10+ units (15% portfolio discount).'
  },

  // Safety & Compliance
  {
    id: 'doc-safe-01',
    title: 'Technician Safety Manual',
    filename: 'Technician Safety Manual.pdf',
    category: 'Safety & Compliance',
    format: 'pdf',
    size: '4.8 MB',
    lastUpdated: '2026-09-01',
    version: 'v6.0',
    indexingStatus: 'Indexed',
    description: 'Mandatory OSHA and ASME A17.1 elevator safety rules, arc flash requirements, pit entry protocols, top-of-car safety, and personal protective equipment standards.',
    excerpt: 'Mandatory technician requirements: Site hazard assessment, Class 2 high-visibility apparel, steel-toe EH-rated boots, hard hat, safety glasses with side shields, LOTO compliance, and fall arrest harnesses whenever working on car tops.',
    sections: [
      {
        title: 'Pit Entry and Safety Procedures',
        content: '1. Key the bottom landing door open with designated hoistway door unlock key. 2. Verify pit stop switch operates by flipping switch to STOP before entering. 3. Engage pit inspection lighting. 4. Position pit safety prop if car bottom clearance is below required threshold.'
      },
      {
        title: 'Top-of-Car Work Procedures',
        content: 'Always actuate top-of-car stop switch and switch car to INSPECTION before stepping onto car roof. Verify run buttons only function under dual-hand operation. Wear full-body safety harness tethered to certified crosshead anchor points.'
      },
      {
        title: 'Arc Flash & Electrical Safety',
        content: 'Follow NFPA 70E guidelines when probing live controllers exceeding 50V AC/DC. Ensure safety probes are CAT IV 600V rated.'
      }
    ]
  },
  {
    id: 'doc-safe-02',
    title: 'Lockout Tagout Procedure (LOTO)',
    filename: 'Lockout Tagout Procedure.pdf',
    category: 'Safety & Compliance',
    format: 'pdf',
    size: '1.2 MB',
    lastUpdated: '2026-08-20',
    version: 'v4.0',
    indexingStatus: 'Indexed',
    description: 'Detailed instructions for isolating mainline circuit breakers, car light 120V circuits, battery lowering systems, and residual hydraulic pressure bleed-down.',
    excerpt: 'Zero Energy State must be verified with calibrated digital multimeter prior to touching any power terminal.'
  },
  {
    id: 'doc-safe-03',
    title: 'Site Safety Inspection Checklist',
    filename: 'Site Safety Inspection Checklist.docx',
    category: 'Safety & Compliance',
    format: 'docx',
    size: '640 KB',
    lastUpdated: '2026-10-18',
    version: 'v3.0',
    indexingStatus: 'Indexed',
    description: 'Daily and weekly field job safety analysis (JSA) checklist for job foremen and service supervisors.'
  },

  // Proposals & Templates
  {
    id: 'doc-prop-01',
    title: 'Standard Modernization Proposal',
    filename: 'Standard Modernization Proposal.docx',
    category: 'Proposals & Templates',
    format: 'docx',
    size: '1.6 MB',
    lastUpdated: '2026-11-10',
    version: 'v5.1',
    indexingStatus: 'Indexed',
    description: 'Approved customer-facing proposal template for commercial elevator modernization projects, including warranty terms, payment schedule, and code compliance clauses.',
    excerpt: 'Standard boilerplates for executive summary, scope of modernization, exclusions (structural shaft work, electrical feeders), and acceptance terms.'
  },
  {
    id: 'doc-prop-02',
    title: 'Proposal Template - Modernization',
    filename: 'Proposal Template - Modernization.docx',
    category: 'Proposals & Templates',
    format: 'docx',
    size: '1.3 MB',
    lastUpdated: '2026-10-15',
    version: 'v4.4',
    indexingStatus: 'Indexed',
    description: 'Componentized proposal layout with customizable itemized pricing tables for mechanical, electrical, and aesthetic upgrades.'
  },
  {
    id: 'doc-prop-03',
    title: 'Service Agreement Template',
    filename: 'Service Agreement Template.docx',
    category: 'Proposals & Templates',
    format: 'docx',
    size: '1.1 MB',
    lastUpdated: '2026-10-02',
    version: 'v3.5',
    indexingStatus: 'Indexed',
    description: 'Standard 3-year and 5-year full maintenance service contracts with annual escalation clauses and emergency call coverage terms.'
  },
  {
    id: 'doc-prop-04',
    title: 'Scope of Work Template',
    filename: 'Scope of Work Template.docx',
    category: 'Proposals & Templates',
    format: 'docx',
    size: '890 KB',
    lastUpdated: '2026-09-25',
    version: 'v2.7',
    indexingStatus: 'Indexed',
    description: 'Comprehensive Scope of Work specification document for subcontracting and client sign-offs.'
  },

  // Government Contracting
  {
    id: 'doc-gov-01',
    title: 'Public Bid Submission Procedure',
    filename: 'Public Bid Submission Procedure.pdf',
    category: 'Government Contracting',
    format: 'pdf',
    size: '2.9 MB',
    lastUpdated: '2026-10-22',
    version: 'v3.2',
    indexingStatus: 'Indexed',
    description: 'Step-by-step guide for responding to municipal, state, and federal elevator maintenance and modernization solicitations.',
    excerpt: 'Mandatory bid checklist: 1. Complete solicitation documents and amendments, 2. Company registration (eVA, SAM.gov), 3. Certificates of Insurance naming client as additional insured, 4. State Master Elevator Mechanic licensing, 5. Technical proposal and equipment cut sheets, 6. Sealed pricing schedule, 7. Prevailing wage / Davis-Bacon compliance certification, 8. On-time electronic submission verification.',
    sections: [
      {
        title: 'Virginia eVA & State Procurement Checklist',
        content: 'Ensure active eVA vendor portal status. Verify SWaM designation if applicable. All bids must include signed W-9, certificate of good standing with State Corporation Commission (SCC), and proof of Class A Contractor license with ELE specialty code.'
      },
      {
        title: 'Bonding and Insurance Prerequisites',
        content: 'Public bids exceeding $100,000 require 5% Bid Bond, 100% Performance Bond, and 100% Payment Bond from an approved surety listed in Circular 570.'
      }
    ]
  },
  {
    id: 'doc-gov-02',
    title: 'eVA Registration Guide',
    filename: 'eVA Registration Guide.pdf',
    category: 'Government Contracting',
    format: 'pdf',
    size: '1.7 MB',
    lastUpdated: '2026-08-15',
    version: 'v2.0',
    indexingStatus: 'Indexed',
    description: 'Instructions for maintaining active vendor standing on the Commonwealth of Virginia electronic procurement portal.',
    excerpt: 'Detailed instructions on commodity code NIGP 295-70 (Elevator Installation, Maintenance and Repair) configuration.'
  },
  {
    id: 'doc-gov-03',
    title: 'Government Vendor Registration Checklist',
    filename: 'Government Vendor Registration Checklist.docx',
    category: 'Government Contracting',
    format: 'docx',
    size: '780 KB',
    lastUpdated: '2026-09-12',
    version: 'v1.9',
    indexingStatus: 'Indexed',
    description: 'Checklist of SAM.gov UEI numbers, CAGE codes, state licenses, and bonding capacity statements for municipal tenders.'
  },

  // Company Policies
  {
    id: 'doc-pol-01',
    title: 'Company Operating Policies',
    filename: 'Company Operating Policies.docx',
    category: 'Company Policies',
    format: 'docx',
    size: '2.1 MB',
    lastUpdated: '2026-07-20',
    version: 'v4.0',
    indexingStatus: 'Indexed',
    description: 'General administrative, vehicle fleet safety, expense reimbursement, and operational conduct policies for all VA Elevator employees.'
  },
  {
    id: 'doc-pol-02',
    title: 'Document Retention Policy',
    filename: 'Document Retention Policy.pdf',
    category: 'Company Policies',
    format: 'pdf',
    size: '890 KB',
    lastUpdated: '2026-06-11',
    version: 'v2.1',
    indexingStatus: 'Indexed',
    description: 'Compliance policy for retaining state inspection certificates, hydraulic pressure test logs, maintenance logbooks, and customer billing records.'
  },

  // Employee Handbook
  {
    id: 'doc-hb-01',
    title: 'Employee Handbook',
    filename: 'Employee Handbook.pdf',
    category: 'Employee Handbook',
    format: 'pdf',
    size: '3.6 MB',
    lastUpdated: '2026-09-05',
    version: 'v5.2',
    indexingStatus: 'Indexed',
    description: 'Comprehensive guidelines on company culture, benefits, paid time off, tool allowance for apprentice and journeyman mechanics, and safety commitments.'
  },
  {
    id: 'doc-hb-02',
    title: 'Field Technician Tool & Uniform Allowance Policy',
    filename: 'Field Technician Tool Policy.pdf',
    category: 'Employee Handbook',
    format: 'pdf',
    size: '950 KB',
    lastUpdated: '2026-10-10',
    version: 'v1.5',
    indexingStatus: 'Indexed',
    description: 'Annual $1,200 specialized tooling stipend and uniform allotment guidelines for licensed mechanics.'
  },

  // Vendor Information
  {
    id: 'doc-ven-01',
    title: 'Approved Vendor Directory',
    filename: 'Approved Vendor Directory.xlsx',
    category: 'Vendor Information',
    format: 'xlsx',
    size: '1.2 MB',
    lastUpdated: '2026-11-20',
    version: 'v2026.8',
    indexingStatus: 'Indexed',
    description: 'Contact directory, discount terms, and order lead times for major elevator component OEMs (Hollister-Whitney, GAL Manufacturing, Smartrise Engineering, Motion Control Engineering, Draka Cable).'
  },
  {
    id: 'doc-ven-02',
    title: 'Equipment Supplier Information & Tech Bulletins',
    filename: 'Equipment Supplier Information.pdf',
    category: 'Vendor Information',
    format: 'pdf',
    size: '4.2 MB',
    lastUpdated: '2026-10-01',
    version: 'v3.7',
    indexingStatus: 'Indexed',
    description: 'OEM warranty submission workflows, replacement part return authorization (RMA) procedures, and priority emergency parts shipping.'
  }
];

export const TOTAL_DOCUMENTS_COUNT = 248;
export const TOTAL_TEMPLATES_COUNT = 18;
export const TOTAL_SEARCHES_COUNT = 36;
export const TOTAL_GENERATED_COUNT = 12;
