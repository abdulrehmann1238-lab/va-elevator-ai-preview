export type UserRole = 'admin' | 'employee';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  status: 'active' | 'inactive';
  lastActive: string;
  avatarUrl?: string;
  title?: string;
}

export type DocumentCategory =
  | 'Company Policies'
  | 'Operations & Procedures'
  | 'Safety & Compliance'
  | 'Pricing & Estimating'
  | 'Proposals & Templates'
  | 'Government Contracting'
  | 'Employee Handbook'
  | 'Vendor Information';

export type FileFormat = 'pdf' | 'docx' | 'xlsx';

export interface KnowledgeDocument {
  id: string;
  title: string;
  filename: string;
  category: DocumentCategory;
  format: FileFormat;
  size: string;
  lastUpdated: string;
  version: string;
  indexingStatus: 'Indexed' | 'Processing' | 'Uploaded' | 'Needs Attention';
  description: string;
  excerpt?: string;
  sections?: { title: string; content: string }[];
  downloadUrl?: string;
  relevanceScore?: number;
}

export interface ChatSourceCitation {
  id: string;
  documentId: string;
  documentName: string;
  category: DocumentCategory;
  pageOrSection: string;
  relevantQuote: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  text: string;
  structuredData?: {
    type: 'pricing-table' | 'workflow-steps' | 'checklist' | 'general';
    headers?: string[];
    rows?: string[][];
    steps?: { step: string; detail: string }[];
    checklist?: string[];
    notice?: string;
  };
  sources?: ChatSourceCitation[];
  isThinking?: boolean;
}

export interface ChatConversation {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessage[];
}

export type DocumentType =
  | 'Customer Proposal'
  | 'Scope of Work'
  | 'Service Agreement'
  | 'Customer Correspondence'
  | 'Bid Response'
  | 'Internal Report'
  | 'Meeting Summary'
  | 'Safety Plan';

export interface GeneratedDocument {
  id: string;
  title: string;
  type: DocumentType;
  customerName?: string;
  projectName?: string;
  createdAt: string;
  updatedAt: string;
  status: 'Draft' | 'Finalized' | 'Approved' | 'Sent';
  content: string; // rich text or structured text
  referencedSources: string[];
  templateUsed: string;
  metadata?: {
    estimatedValue?: string;
    timeline?: string;
    location?: string;
    contactPerson?: string;
    contactEmail?: string;
  };
}

export interface DocumentTemplate {
  id: string;
  name: string;
  type: DocumentType;
  description: string;
  category: DocumentCategory;
  lastUpdated: string;
  contentTemplate: string;
  requiredFields: string[];
}

export interface ActivityLog {
  id: string;
  activity: string;
  user: string;
  department: string;
  resource: string;
  timestamp: string;
  status: 'Success' | 'Warning' | 'Info';
  ipAddress?: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'alert';
  linkTo?: string;
}

export type AppRoute =
  | 'landing'
  | 'login'
  | 'dashboard'
  | 'assistant'
  | 'library'
  | 'search'
  | 'generator'
  | 'my-documents'
  | 'categories'
  | 'admin-dashboard'
  | 'user-management'
  | 'knowledge-management'
  | 'activity-logs'
  | 'templates'
  | 'settings'
  | 'help';
