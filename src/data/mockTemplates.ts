import { DocumentTemplate } from '../types';

export const INITIAL_TEMPLATES: DocumentTemplate[] = [
  {
    id: 'tpl-01',
    name: 'Standard Modernization Proposal',
    type: 'Customer Proposal',
    description: 'Turnkey proposal document for upgrading controllers, drives, cab interiors, and landing fixtures with complete commercial warranties.',
    category: 'Proposals & Templates',
    lastUpdated: '2026-11-10',
    requiredFields: ['Customer / Organization Name', 'Contact Person', 'Project Location', 'Existing Equipment Type', 'Scope Description', 'Target Timeline'],
    contentTemplate: `ELEVATOR MODERNIZATION PROPOSAL
VA ELEVATOR SERVICES & SYSTEMS

Prepared for: {{customerName}}
Attention: {{contactPerson}}
Project Location: {{projectLocation}}
Date: {{date}}
Reference: PROP-MOD-{{refId}}

1. EXECUTIVE SUMMARY & STATEMENT OF WORK
VA Elevator is pleased to submit this modernization proposal for the vertical transportation equipment located at {{projectLocation}}. Our proposed upgrades will transform elevator reliability, ride comfort, energy efficiency, and passenger accessibility while bringing the system into complete compliance with ASME A17.1 / CSA B44 elevator safety standards.

2. EXISTING EQUIPMENT ANALYSIS
• Existing Installation: {{existingEquipment}}
• Drive / Machine Type: Geared traction machine with legacy relay controller
• Hoistway & Cab Configuration: Standard commercial passenger cab
• Key Deficiencies Addressed: Obsolete controller replacement parts, leveling inconsistencies, high energy consumption, and aged door operator linkage.

3. PROPOSED SCOPE OF MODERNIZATION
VA Elevator shall supply all certified labor, engineering, equipment, and testing required to perform:
a) Controller Replacement: Non-proprietary microprocessor dispatch controller with solid-state variable voltage variable frequency (VVVF) regenerative motor drive.
b) Door Operator Retrofit: Heavy-duty closed-loop solid-state door operator with infrared 3D curtain of light detector to prevent door strikes.
c) Car & Hall Fixtures: Premium vandal-resistant brushed stainless steel car operating panel (COP) with LED floor indicators, braille ADA tags, and digital arrival chimes.
d) Safety & Hoistway: Refurbish car safeties, replace governor cable, inspect traveling cables, and install auxiliary battery lowering system for power outage safety.

4. ESTIMATED PROJECT TIMELINE
• Engineering & Submittals: 3 Weeks
• Equipment Manufacturing & Delivery: 6 Weeks
• Hoistway Installation & Rigging: 3-4 Weeks per car
• Inspection & State Handover: 1 Week
Target Completion: {{timeline}}

5. COMMERCIAL TERMS & INVESTMENT SUMMARY
Total Modernization Investment: {{estimatedValue}}
Payment Milestones:
• 30% Upon contract execution and engineering release
• 40% Upon delivery of major drive & controller equipment to site
• 20% Upon mechanical and electrical completion
• 10% Upon final municipal certificate of operation and owner sign-off

6. STANDARD EXCLUSIONS
• Provision of dedicated 3-phase incoming power feeders to machine room disconnect.
• Machine room HVAC to maintain ambient temperature between 55°F and 90°F.
• Structural hoistway shaft alterations or architectural enclosure work.

7. ACCEPTANCE & AUTHORIZATION
Accepted by authorized representative of {{customerName}}:
Signature: __________________________  Date: ______________
Print Name: ________________________  Title: ______________`
  },
  {
    id: 'tpl-02',
    name: 'Scope of Work (SOW)',
    type: 'Scope of Work',
    description: 'Detailed technical specification outlining contractor deliverables, staging, safety protocols, and acceptance criteria.',
    category: 'Proposals & Templates',
    lastUpdated: '2026-10-25',
    requiredFields: ['Project Name', 'Location', 'Detailed Technical Scope', 'Safety Prerequisites'],
    contentTemplate: `SCOPE OF WORK SPECIFICATION
Project: {{projectName}}
Customer: {{customerName}}
Location: {{projectLocation}}

1. PURPOSE & BOUNDARIES
This Scope of Work (SOW) defines the technical responsibilities and operational boundaries for elevator maintenance and equipment overhaul at {{projectLocation}}.

2. TECHNICAL DELIVERABLES
Contractor shall perform precision hoistway alignment, hydraulic power unit rebuild, packing seal replacement, and digital emergency telephone wiring.

3. SAFETY PREREQUISITES
Work shall strictly adhere to the VA Elevator Technician Safety Manual and OSHA 29 CFR 1926 regulations. Zero Energy State LOTO verification required at all times.`
  },
  {
    id: 'tpl-03',
    name: 'Preventive Maintenance Service Agreement',
    type: 'Service Agreement',
    description: 'Standard 3-year commercial elevator preventive maintenance contract with 24/7 priority emergency dispatch.',
    category: 'Proposals & Templates',
    lastUpdated: '2026-10-18',
    requiredFields: ['Customer Name', 'Billing Address', 'Number of Units', 'Service Tier'],
    contentTemplate: `PREVENTIVE MAINTENANCE SERVICE AGREEMENT
VA Elevator Services

Between VA Elevator and {{customerName}}.
Location: {{projectLocation}}
Agreement Term: 36 Months

1. ROUTINE EXAMINATION & LUBRICATION
VA Elevator certified mechanics will conduct monthly systematic examinations, cleaning, and lubrication of car guide rails, machine bearings, governor sheaves, and door equipment.

2. 24/7 PRIORITY CALL-BACK SERVICE
Emergency entrapment response guaranteed within 45 minutes of dispatch notification.`
  },
  {
    id: 'tpl-04',
    name: 'Public Bid Response Memorandum',
    type: 'Bid Response',
    description: 'Government contracting formal tender response including licensing, bonding statement, and technical execution narrative.',
    category: 'Government Contracting',
    lastUpdated: '2026-10-22',
    requiredFields: ['Solicitation Number', 'Procuring Agency', 'Pricing Schedule', 'Bonding Information'],
    contentTemplate: `COMMONWEALTH OF VIRGINIA
PUBLIC SOLICITATION RESPONSE MEMORANDUM
Solicitation Ref: {{projectName}}
Vendor: VA Elevator (eVA Registered, Class A ELE License #2705-184920)

1. VENDOR QUALIFICATIONS & CERTIFICATIONS
VA Elevator certifies full compliance with Commonwealth of Virginia procurement laws, maintaining active eVA vendor status under commodity code NIGP 295-70.

2. BONDING & INSURANCE
Enclosed is 5% Bid Bond issued by Travelers Casualty and Surety Company of America, with letter of commitment for 100% Performance and Payment Bonds.`
  },
  {
    id: 'tpl-05',
    name: 'Site Specific Safety Plan (SSSP)',
    type: 'Safety Plan',
    description: 'Field safety compliance document for major commercial construction and high-rise hoistway access.',
    category: 'Safety & Compliance',
    lastUpdated: '2026-09-30',
    requiredFields: ['Job Site Name', 'Site Supervisor', 'Emergency Contact', 'Identified Hazards'],
    contentTemplate: `SITE SPECIFIC ELEVATOR SAFETY PLAN (SSSP)
Job Site: {{projectName}}
Prepared by: VA Elevator Field Safety Division

1. EMERGENCY CONTACTS & PROCEDURES
Primary Field Safety Coordinator: Emily Parker (Safety Officer)
Emergency Dispatch: 24/7 Control Center

2. HOISTWAY & OVERHEAD HAZARD MITIGATION
Full-body fall arrest harness required for car top work. Overhead netting and landing barriers strictly enforced.`
  },
  {
    id: 'tpl-06',
    name: 'Customer Service & Inspection Correspondence',
    type: 'Customer Correspondence',
    description: 'Professional letter communicating state safety inspection findings, required corrective repairs, and timeline.',
    category: 'Company Policies',
    lastUpdated: '2026-11-05',
    requiredFields: ['Customer Name', 'Building Name', 'Inspection Date', 'Corrective Recommendations'],
    contentTemplate: `CUSTOMER SERVICE MEMORANDUM
To: {{contactPerson}}, {{customerName}}
Subject: Annual State Elevator Inspection Follow-Up — {{projectLocation}}

Dear {{contactPerson}},

Our certified mechanics have completed the preliminary review following the recent municipal elevator inspection conducted at your property. We have prepared an itemized action plan to address all safety recommendations.`
  }
];
