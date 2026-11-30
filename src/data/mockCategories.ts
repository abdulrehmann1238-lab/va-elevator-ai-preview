import { DocumentCategory } from '../types';

export interface KnowledgeCategoryInfo {
  id: string;
  name: DocumentCategory;
  description: string;
  documentCount: number;
  recentDoc: string;
  iconName: string;
  color: string;
}

export const KNOWLEDGE_CATEGORIES: KnowledgeCategoryInfo[] = [
  {
    id: 'cat-ops',
    name: 'Operations & Procedures',
    description: 'Standard operating procedures for modernization, maintenance, service dispatch, and emergency repairs.',
    documentCount: 64,
    recentDoc: 'Modernization Project Procedure.pdf',
    iconName: 'Wrench',
    color: '#263C50'
  },
  {
    id: 'cat-pricing',
    name: 'Pricing & Estimating',
    description: 'Labor rates, service agreement matrices, modernization estimating guides, and volume discount structures.',
    documentCount: 32,
    recentDoc: 'Service Pricing Schedule.xlsx',
    iconName: 'Calculator',
    color: '#B48C65'
  },
  {
    id: 'cat-safety',
    name: 'Safety & Compliance',
    description: 'OSHA regulations, ASME A17.1 codes, technician safety manuals, LOTO guidelines, and pit entry protocols.',
    documentCount: 48,
    recentDoc: 'Technician Safety Manual.pdf',
    iconName: 'ShieldCheck',
    color: '#66866E'
  },
  {
    id: 'cat-prop',
    name: 'Proposals & Templates',
    description: 'Standard client modernization proposals, scopes of work, preventive maintenance contracts, and bids.',
    documentCount: 28,
    recentDoc: 'Standard Modernization Proposal.docx',
    iconName: 'FileText',
    color: '#647F91'
  },
  {
    id: 'cat-gov',
    name: 'Government Contracting',
    description: 'Public bid submission procedures, Virginia eVA guides, Davis-Bacon prevailing wage rules, and bonding checklists.',
    documentCount: 24,
    recentDoc: 'Public Bid Submission Procedure.pdf',
    iconName: 'Landmark',
    color: '#819487'
  },
  {
    id: 'cat-pol',
    name: 'Company Policies',
    description: 'Corporate operating guidelines, vehicle fleet safety, document retention, and administrative policies.',
    documentCount: 20,
    recentDoc: 'Company Operating Policies.docx',
    iconName: 'Building2',
    color: '#4F6676'
  },
  {
    id: 'cat-handbook',
    name: 'Employee Handbook',
    description: 'Employee benefits, field tool allowances, uniform allocations, career development, and code of conduct.',
    documentCount: 16,
    recentDoc: 'Employee Handbook.pdf',
    iconName: 'Users',
    color: '#C69A5C'
  },
  {
    id: 'cat-vendor',
    name: 'Vendor Information',
    description: 'Approved OEM suppliers (GAL, Hollister-Whitney, Smartrise, MCE), parts catalogs, and lead times.',
    documentCount: 16,
    recentDoc: 'Approved Vendor Directory.xlsx',
    iconName: 'Truck',
    color: '#737A83'
  }
];
