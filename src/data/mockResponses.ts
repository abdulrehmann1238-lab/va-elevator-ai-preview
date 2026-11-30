import { ChatMessage, ChatSourceCitation } from '../types';

export interface PredefinedAnswer {
  keywords: string[];
  title: string;
  response: string;
  structuredData?: ChatMessage['structuredData'];
  sources: ChatSourceCitation[];
}

export const PREDEFINED_KNOWLEDGE_ANSWERS: PredefinedAnswer[] = [
  // Example Question 1: Modernization Process
  {
    keywords: ['modernization', 'modernize', 'modernizing', 'process for elevator modernization', 'modernization workflow', 'scope development'],
    title: 'Elevator Modernization Process Workflow',
    response: `Our elevator modernization process follows a structured project workflow designed to ensure proper assessment, planning, execution and handover.

The typical workflow includes:

1. Initial Site Assessment & Hoistway Audit
Review the existing elevator equipment, building electrical infrastructure, machine room conditions, customer operational requirements and accessibility constraints.

2. Modernization Scope Development
Identify required equipment upgrades, controller improvements (e.g. microprocessor / VVVF regenerative drives), safety gear enhancements, door operator retrofits, and applicable ASME A17.1 modernization requirements.

3. Proposal and Estimating
Prepare the project scope, itemized pricing breakdown, exclusions, estimated schedule and formal customer proposal.

4. Project Planning & Coordination
Coordinate equipment lead times, certified elevator mechanics, crane/rigging permits, building access, and project documentation.

5. Execution & Rigging
Perform the approved modernization work while strictly enforcing lockout/tagout, hoistway safety barricades, and top-of-car inspection controls.

6. Testing and Handover
Complete full-load buffer tests, fire alarm Phase I/II integration, state and municipal elevator inspector sign-off, customer walkthrough and project closeout.

For the detailed workflow, consult the Modernization Project Procedure.`,
    structuredData: {
      type: 'workflow-steps',
      steps: [
        { step: '1. Site Assessment', detail: 'Evaluate existing hoistway, machine room, electrical supply, and travel rails.' },
        { step: '2. Scope Development', detail: 'Specify controller, drive, door operator, car fixtures, and code compliance needs.' },
        { step: '3. Proposal & Estimating', detail: 'Assemble itemized pricing, labor schedule, equipment specs, and customer quote.' },
        { step: '4. Project Logistics', detail: 'Order long-lead OEM equipment, schedule mechanics, and secure municipal permits.' },
        { step: '5. Technical Execution', detail: 'Safe mechanical/electrical installation following strict LOTO and hoistway safety.' },
        { step: '6. Testing & Handover', detail: 'State safety inspection, full-load tests, emergency recall, and client turnover.' }
      ],
      notice: 'Based on 3 company sources — Consult project management for site-specific variations.'
    },
    sources: [
      {
        id: 'cit-1',
        documentId: 'doc-ops-01',
        documentName: 'Modernization Project Procedure.pdf',
        category: 'Operations & Procedures',
        pageOrSection: 'Section 2 & 4 (pp. 4-8)',
        relevantQuote: 'Prior to developing any modernization quote, technicians must inspect machine room clearance, overhead height, pit depth, and incoming 3-phase electrical supply.'
      },
      {
        id: 'cit-2',
        documentId: 'doc-ops-05',
        documentName: 'Project Execution Checklist.docx',
        category: 'Operations & Procedures',
        pageOrSection: 'Phases 1-3 Checkpoints',
        relevantQuote: 'Verification checkpoints for site delivery, hoistway ventilation, fire alarm interface testing, and key switch compliance.'
      },
      {
        id: 'cit-3',
        documentId: 'doc-prop-02',
        documentName: 'Proposal Template - Modernization.docx',
        category: 'Proposals & Templates',
        pageOrSection: 'Modernization Scope Rider',
        relevantQuote: 'Componentized proposal layout with customizable itemized pricing tables for mechanical, electrical, and aesthetic upgrades.'
      }
    ]
  },

  // Example Question 2: Standard Service Rates
  {
    keywords: ['rate', 'rates', 'pricing', 'service rate', 'service rates', 'standard service rates', 'hourly', 'cost', 'how much'],
    title: 'Standard Commercial Service Rates Schedule',
    response: `VA Elevator maintains structured standard hourly service rates and preventive maintenance tiers for commercial and residential accounts.

Standard Commercial Field Rates (Demo):
• Standard Service Visit (Regular Hours M-F 8am-5pm): $185.00 / hr
• Diagnostic Inspection & Specialized Troubleshooting: $225.00 / hr
• After-Hours & Emergency Weekend Service: $325.00 / hr
• Preventive Maintenance Tier Base Rate: $165.00 / unit / mo

Preventive Maintenance Service Agreements are billed monthly or quarterly and include 24/7 priority emergency dispatch and scheduled safety checks.`,
    structuredData: {
      type: 'pricing-table',
      headers: ['Service Type', 'Demo Rate', 'Billing Basis', 'Coverage Window'],
      rows: [
        ['Standard Service Visit', '$185', 'Per Hour (1 hr min)', 'Mon-Fri 8:00 AM – 5:00 PM'],
        ['Diagnostic Inspection', '$225', 'Per Hour (2 hr min)', 'Specialized mechanic & test tools'],
        ['After-Hours Emergency Service', '$325', 'Per Hour (2 hr min)', 'Nights, Weekends & Statutory Holidays'],
        ['Preventive Maintenance Base', '$165', 'Per Unit / Month', 'Scheduled monthly check & lubrication']
      ],
      notice: 'Illustrative demo pricing — verify against approved company pricing documents.'
    },
    sources: [
      {
        id: 'cit-price-1',
        documentId: 'doc-price-01',
        documentName: 'Service Pricing Schedule.xlsx',
        category: 'Pricing & Estimating',
        pageOrSection: 'Tab 1: Commercial Labor Rates 2026',
        relevantQuote: 'Standard Business Hours: $185.00/hr. Diagnostic: $225.00/hr. Overtime & Emergency: $325.00/hr. Illustrative demo pricing.'
      },
      {
        id: 'cit-price-2',
        documentId: 'doc-price-03',
        documentName: 'Maintenance Contract Pricing.xlsx',
        category: 'Pricing & Estimating',
        pageOrSection: 'Volume Discount Schedules',
        relevantQuote: 'Volume discounts applicable for multi-car building complexes: 2-4 units (5%), 5-9 units (10%), 10+ units (15%).'
      }
    ]
  },

  // Example Question 3: Public Bid Submission Requirements
  {
    keywords: ['public bid', 'bid submission', 'public bid submission', 'eva', 'solicitation', 'rfp', 'tenders', 'government bid', 'municipal'],
    title: 'Public Bid & Government Solicitation Requirements',
    response: `Responding to public tenders and municipal government solicitations requires complete pre-qualification and strict adherence to Commonwealth of Virginia procurement standards.

A compliant public bid submission requires:

1. Complete Solicitation Documents: Fully executed IFB/RFP forms, addenda acknowledgments, and certified bid forms.
2. Active Vendor Registration: Active profile on Virginia eVA procurement portal (NIGP 295-70) and SAM.gov Unique Entity Identifier (UEI).
3. Certificates of Insurance (COI): Comprehensive General Liability ($2M/$5M aggregate), Workers Comp statutory limits, and Automobile Fleet Liability naming the procuring agency as additional insured.
4. Licensing Documentation: Virginia Class A Contractor license with Elevator (ELE) specialty code, plus Master Elevator Mechanic license numbers for assigned supervisors.
5. Technical Proposal & Equipment Cut Sheets: Manufacturer specifications, maintenance plan, response time commitments, and staffing plan.
6. Sealed Pricing & Prevailing Wage Compliance: Fully completed pricing schedule including Davis-Bacon or state prevailing wage compliance affidavits.
7. Surety & Bonding: 5% Bid Bond, 100% Performance Bond, and 100% Payment Bond where contract value exceeds $100,000.
8. Submission Deadline Verification: Timely electronic submission via eVA or stamped physical delivery prior to deadline.`,
    structuredData: {
      type: 'checklist',
      checklist: [
        'Executed Solicitation forms & signed addenda acknowledgments',
        'Active Virginia eVA & SAM.gov registration (NIGP 295-70)',
        'Class A Contractor License (ELE Specialty) & Master Mechanic credentials',
        'Certificates of Insurance ($5M umbrella / general liability)',
        'Surety Bid Bond (5%) and Performance/Payment bond commitments',
        'Technical methodology, staffing plan & emergency response metrics',
        'Sealed pricing sheet with certified prevailing wage affidavits',
        'Electronic submission verification prior to deadline'
      ],
      notice: 'Based on Public Bid Submission Procedure.pdf & Virginia Procurement Act Guidelines.'
    },
    sources: [
      {
        id: 'cit-gov-1',
        documentId: 'doc-gov-01',
        documentName: 'Public Bid Submission Procedure.pdf',
        category: 'Government Contracting',
        pageOrSection: 'Section 3: Mandatory Submission Package',
        relevantQuote: 'Public bids exceeding $100,000 require 5% Bid Bond, 100% Performance Bond, Class A Contractor license with ELE code, and active eVA registration.'
      },
      {
        id: 'cit-gov-2',
        documentId: 'doc-gov-02',
        documentName: 'eVA Registration Guide.pdf',
        category: 'Government Contracting',
        pageOrSection: 'Vendor Commodity Codes (NIGP 295-70)',
        relevantQuote: 'Instructions on maintaining active vendor standing on the Commonwealth of Virginia electronic procurement portal.'
      }
    ]
  },

  // Example Question 4: Technician Safety Requirements
  {
    keywords: ['safety', 'safety requirements', 'technician safety', 'ppe', 'lockout', 'tagout', 'loto', 'hazard', 'pit safety', 'top of car'],
    title: 'Technician Safety & Hoistway Compliance Protocol',
    response: `Safety is VA Elevator's highest operational priority. All field technicians, apprentices, and subcontractors must adhere to the following mandatory safety protocols before and during any service, inspection, or repair:

1. Pre-Task Job Safety Analysis (JSA):
Complete a dynamic site hazard assessment evaluating lighting, floor conditions, live electrical exposure, and public traffic around landings.

2. Personal Protective Equipment (PPE):
• ANSI-approved hard hat with chin strap for hoistway operations
• Impact-resistant safety glasses with side shields (ANSI Z87.1)
• Class 2 high-visibility safety vest
• EH-rated steel-toe safety boots (ASTM F2413)
• Cut-resistant Level 3+ work gloves (removed when working near rotating sheaves)
• Full-body safety harness with shock-absorbing lanyard tied off to rated crosshead anchors

3. Lockout / Tagout (LOTO) Compliance:
Isolate mainline 3-phase disconnect, lock out 120V car lighting circuits, disconnect emergency battery lowering packs, and verify Zero Energy State with a calibrated digital multimeter before servicing mechanical drives.

4. Safe Pit Entry Protocol:
Key open hoistway door, immediately flip pit emergency stop switch to STOP, engage pit lighting, and place safety prop if clearance is less than code minimum.

5. Top-of-Car Inspection Controls:
Actuate car-top emergency stop and place selector switch into INSPECTION before boarding. Ensure dual-hand run buttons function properly and test door operator interlocks.`,
    structuredData: {
      type: 'checklist',
      checklist: [
        'Mandatory dynamic Job Safety Analysis (JSA) before opening doors',
        'Required PPE: Hard hat, Z87.1 safety glasses, EH boots, Class 2 vest',
        'Full-body fall arrest harness anchored to approved car crosshead points',
        'Strict Lockout/Tagout (LOTO) with multimeter Zero Energy verification',
        'Pit entry protocol: Pit stop switch engaged, lighting on, prop in place',
        'Top-of-car inspection run station test with dual-hand actuation',
        'Hoistway landing safety barricades installed at every open landing'
      ],
      notice: 'Mandatory OSHA & ASME A17.1 Compliance — Fictional demo safety records for training simulation.'
    },
    sources: [
      {
        id: 'cit-safe-1',
        documentId: 'doc-safe-01',
        documentName: 'Technician Safety Manual.pdf',
        category: 'Safety & Compliance',
        pageOrSection: 'Chapter 4: Hoistway Safety & Top-of-Car Work',
        relevantQuote: 'Always actuate top-of-car stop switch and switch car to INSPECTION before stepping onto car roof. Wear full-body safety harness tethered to certified crosshead anchor points.'
      },
      {
        id: 'cit-safe-2',
        documentId: 'doc-safe-02',
        documentName: 'Lockout Tagout Procedure.pdf',
        category: 'Safety & Compliance',
        pageOrSection: 'Section 2: Zero Energy State Verification',
        relevantQuote: 'Zero Energy State must be verified with calibrated digital multimeter prior to touching any power terminal.'
      }
    ]
  },

  // Example Question 5: Standard Modernization Proposal Language
  {
    keywords: ['proposal language', 'modernization proposal language', 'proposal template', 'standard proposal language', 'modernization proposal', 'scope of work language'],
    title: 'Standard Modernization Proposal Language & Clauses',
    response: `VA Elevator's standard modernization proposal format features approved legal, technical, and commercial language structured as follows:

1. Executive Summary & Project Objectives:
"VA Elevator is pleased to submit this proposal to modernize the vertical transportation systems at [Building Name]. Our objective is to dramatically enhance elevator ride quality, passenger safety, energy efficiency, and operational dispatching through state-of-the-art non-proprietary control technology."

2. Standard Scope of Work Clause:
"Contractor shall furnish and install a complete microprocessor-based elevator controller with regenerative variable voltage variable frequency (VVVF) drive system, heavy-duty closed-loop solid-state door operator, high-efficiency machine room wiring, and ADA-compliant LED car and hall fixtures."

3. Standard Exclusions & Owner Responsibilities:
"The following items are excluded from contractor's scope and remain the responsibility of owner: 1) Structural modification of hoistway walls or machine room slabs; 2) Dedicated 3-phase power feeders and fused disconnect switches with auxiliary contacts; 3) Hoistway HVAC to maintain machine room between 55°F and 90°F; 4) Fire alarm initiating devices in hoistway and machine rooms."

4. Warranty & Preventative Maintenance Guarantee:
"All newly installed equipment is warranted against defects in material and workmanship for a period of twelve (12) months following final acceptance, supported by complimentary 90-day preventive maintenance."`,
    sources: [
      {
        id: 'cit-prop-1',
        documentId: 'doc-prop-01',
        documentName: 'Standard Modernization Proposal.docx',
        category: 'Proposals & Templates',
        pageOrSection: 'Articles 1-5: Terms and Conditions',
        relevantQuote: 'All newly installed equipment is warranted against defects in material and workmanship for twelve (12) months following final acceptance.'
      },
      {
        id: 'cit-prop-2',
        documentId: 'doc-ops-01',
        documentName: 'Modernization Project Procedure.pdf',
        category: 'Operations & Procedures',
        pageOrSection: 'Section 3: Proposal and Estimating Coordination',
        relevantQuote: 'Generate formal scope of work aligning with ASME A17.1 / CSA B44 safety codes.'
      }
    ]
  },

  // Preventive Maintenance Procedures
  {
    keywords: ['maintenance', 'preventive maintenance', 'routine maintenance', 'inspection routine', 'hydraulic maintenance', 'traction maintenance'],
    title: 'Elevator Preventive Maintenance Routine Procedures',
    response: `Preventive maintenance at VA Elevator follows a comprehensive checklist tailored for geared traction, gearless, and hydraulic passenger elevators.

Monthly Maintenance Routine:
• Inspect door interlocks, door clutch roller clearance, and infrared door detector curtains.
• Test car floor leveling accuracy across all landings (must remain within ±1/4 inch).
• Verify emergency telephone operation, alarm bell, and battery-backed emergency cab lighting.
• Clean car sill tracks, inspect hoistway door pick-up rollers, and lubricate car gibs.

Quarterly Machine Room Routine:
• Check traction machine brake air gap, brake shoe lining wear, and clean brake plunger.
• Test motor controller contactor tips, inspect solid-state drive fans, and blow dust with clean dry air.
• Inspect hydraulic power unit for fluid leaks, verify valve manifold temperature, and inspect cylinder packing.
• Measure governor cable tension and check rope lubricator reservoirs.`,
    sources: [
      {
        id: 'cit-maint-1',
        documentId: 'doc-ops-02',
        documentName: 'Elevator Maintenance Procedure.docx',
        category: 'Operations & Procedures',
        pageOrSection: 'Monthly & Quarterly Checklists (pp. 3-7)',
        relevantQuote: 'Test infrared light curtains, door reversal mechanisms, leveling accuracy within +/- 1/4 inch, emergency car lighting, and alarm bell interlocks.'
      }
    ]
  },

  // Emergency Entrapment
  {
    keywords: ['entrapment', 'stalled', 'trapped', 'emergency entrapment', 'passenger trapped', 'emergency repair'],
    title: 'Emergency Passenger Entrapment & Extraction Protocol',
    response: `When passengers are reported trapped inside a stalled elevator car, technicians must treat the event as a Level 1 Emergency with guaranteed arrival within 45 minutes.

Mandatory Extraction Steps:
1. Establish verbal communication: Reassure passengers from outside the landing door. Confirm the number of occupants and that medical distress is absent.
2. Hoistway Isolation: Lock out the mainline disconnect switch in the machine room to prevent unexpected car motion.
3. Car Location Verification: Determine whether the car sill is within the landing door unlocking zone (±7 inches of floor level).
4. Unlocking Zone Extraction: If car is in the door zone, use the approved hoistway release key to manually open the outer landing doors and assist passengers out.
5. Outside Door Zone (Traction): In machine room, if equipped with manual brake release, carefully release the brake with two qualified mechanics until car drifts to nearest landing floor level. Never allow uncontrolled runaway.
6. Hydraulic Unit: Use manual lowering valve to gently lower car down to lowest floor landing.
7. Post-Incident Inspection: Keep car out of service until cause of stall is identified and rectified.`,
    sources: [
      {
        id: 'cit-em-1',
        documentId: 'doc-ops-04',
        documentName: 'Emergency Repair Procedure.pdf',
        category: 'Operations & Procedures',
        pageOrSection: 'Section 4: Passenger Entrapment Response',
        relevantQuote: 'Technicians must establish direct verbal contact with passengers before attempting manual machine brake release or hydraulic lowering.'
      }
    ]
  }
];

export function findMatchingAnswer(query: string): PredefinedAnswer | null {
  const cleanQuery = query.toLowerCase().trim();
  if (!cleanQuery) return null;

  // Check direct keyword match
  for (const item of PREDEFINED_KNOWLEDGE_ANSWERS) {
    if (item.keywords.some(k => cleanQuery.includes(k))) {
      return item;
    }
  }

  // Token similarity search
  const queryTokens = cleanQuery.split(/\s+/).filter(t => t.length > 2);
  let bestScore = 0;
  let bestAnswer: PredefinedAnswer | null = null;

  for (const item of PREDEFINED_KNOWLEDGE_ANSWERS) {
    let matches = 0;
    for (const kw of item.keywords) {
      for (const token of queryTokens) {
        if (kw.includes(token)) {
          matches++;
        }
      }
    }
    if (matches > bestScore) {
      bestScore = matches;
      bestAnswer = item;
    }
  }

  if (bestScore >= 2 && bestAnswer) {
    return bestAnswer;
  }

  return null;
}

export function generateFallbackAnswer(query: string): ChatMessage {
  return {
    id: 'msg-' + Date.now(),
    sender: 'assistant',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    text: `I searched across VA Elevator's 248 indexed documents for **"${query}"**, but could not find an exact match in our primary procedures.

Here are suggested knowledge categories you can explore:
• **Operations & Procedures** — Standard workflows for modernization, maintenance, and emergency service calls.
• **Pricing & Estimating** — Hourly labor schedules, modernization cost models, and service agreement pricing.
• **Safety & Compliance** — OSHA guidelines, Technician Safety Manual, LOTO rules, and pit entry requirements.
• **Government Contracting** — Public bid procedures, eVA portal requirements, and municipal compliance checklist.
• **Proposals & Templates** — Standard modernization proposals and service agreements.

Would you like me to look into one of these specific areas or help you draft a document in the Document Studio?`,
    structuredData: {
      type: 'general',
      notice: 'AI Knowledge Retrieval — Try rephrasing with elevator-specific terms such as "modernization", "service rates", "safety", or "public bid".'
    },
    sources: [
      {
        id: 'cit-fb-1',
        documentId: 'doc-ops-01',
        documentName: 'Modernization Project Procedure.pdf',
        category: 'Operations & Procedures',
        pageOrSection: 'Operational Directory',
        relevantQuote: 'Consult the operations department index for specific procedure codes.'
      },
      {
        id: 'cit-fb-2',
        documentId: 'doc-price-01',
        documentName: 'Service Pricing Schedule.xlsx',
        category: 'Pricing & Estimating',
        pageOrSection: 'Rate Schedules',
        relevantQuote: 'Approved labor rates for standard and after-hours service.'
      }
    ]
  };
}
