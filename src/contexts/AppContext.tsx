import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  UserRole,
  AppRoute,
  KnowledgeDocument,
  ChatConversation,
  ChatMessage,
  GeneratedDocument,
  DocumentTemplate,
  ActivityLog,
  AppNotification,
} from '../types';
import { INITIAL_KNOWLEDGE_DOCUMENTS } from '../data/mockDocuments';
import { INITIAL_USERS } from '../data/mockUsers';
import { INITIAL_ACTIVITY_LOGS } from '../data/mockActivities';
import { INITIAL_TEMPLATES } from '../data/mockTemplates';
import { findMatchingAnswer, generateFallbackAnswer } from '../data/mockResponses';

interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface AppContextType {
  // Auth & Session
  currentUser: User;
  isAuthenticated: boolean;
  login: (email: string, pass: string) => boolean;
  logout: () => void;
  switchRole: (role: UserRole) => void;

  // Routing
  currentRoute: AppRoute;
  navigate: (route: AppRoute, queryParam?: string) => void;
  routeQueryParam: string | null;

  // Loading
  isAppLoading: boolean;
  finishLoading: () => void;

  // Global Search
  isGlobalSearchOpen: boolean;
  openGlobalSearch: () => void;
  closeGlobalSearch: () => void;

  // Preview Document Modal
  previewDocument: KnowledgeDocument | null;
  openDocumentPreview: (doc: KnowledgeDocument | string) => void;
  closeDocumentPreview: () => void;

  // Documents Library
  documents: KnowledgeDocument[];
  addDocument: (doc: Omit<KnowledgeDocument, 'id'>) => void;
  deleteDocument: (id: string) => void;
  reindexDocument: (id: string) => void;

  // AI Assistant Chat
  conversations: ChatConversation[];
  activeConversationId: string;
  activeConversation: ChatConversation | undefined;
  createConversation: (initialQuestion?: string) => void;
  sendMessage: (text: string) => Promise<void>;
  deleteConversation: (id: string) => void;
  renameConversation: (id: string, newTitle: string) => void;
  isGeneratingResponse: boolean;

  // Generated Documents Studio
  generatedDocuments: GeneratedDocument[];
  saveGeneratedDocument: (doc: GeneratedDocument) => void;
  updateGeneratedDocument: (doc: GeneratedDocument) => void;
  deleteGeneratedDocument: (id: string) => void;
  duplicateGeneratedDocument: (id: string) => void;
  activeEditingDocument: GeneratedDocument | null;
  setActiveEditingDocument: (doc: GeneratedDocument | null) => void;

  // Admin Management
  users: User[];
  addUser: (userData: Omit<User, 'id'>) => void;
  updateUser: (id: string, userData: Partial<User>) => void;
  deleteUser: (id: string) => void;
  toggleUserStatus: (id: string) => void;

  // Templates
  templates: DocumentTemplate[];
  addTemplate: (tpl: Omit<DocumentTemplate, 'id'>) => void;
  updateTemplate: (id: string, tpl: Partial<DocumentTemplate>) => void;
  deleteTemplate: (id: string) => void;

  // Activity Logs
  activityLogs: ActivityLog[];
  logActivity: (activity: string, resource: string, status?: 'Success' | 'Warning' | 'Info') => void;

  // Notifications
  notifications: AppNotification[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  clearNotifications: () => void;

  // Toasts
  toasts: ToastItem[];
  showToast: (message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const INITIAL_GENERATED_DOCS: GeneratedDocument[] = [
  {
    id: 'gen-01',
    title: 'Fairfax Medical Pavilion — Modernization Scope',
    type: 'Customer Proposal',
    customerName: 'Fairfax Health Systems',
    projectName: 'Elevator Modernization — Cars 1 & 2',
    createdAt: '2026-11-28',
    updatedAt: '2026-11-28',
    status: 'Finalized',
    referencedSources: ['Modernization Project Procedure.pdf', 'Service Pricing Schedule.xlsx'],
    templateUsed: 'Standard Modernization Proposal',
    metadata: {
      location: 'Fairfax Medical Pavilion, VA',
      contactPerson: 'Dr. Gregory Vance',
      estimatedValue: '$148,500.00',
      timeline: '12-14 Weeks'
    },
    content: `ELEVATOR MODERNIZATION PROPOSAL
VA ELEVATOR SERVICES & SYSTEMS

Prepared for: Fairfax Health Systems
Attention: Dr. Gregory Vance, VP Facilities
Project Location: 8400 Arlington Blvd, Fairfax, VA 22031
Date: November 28, 2026
Reference: PROP-MOD-VA-2026-089

1. EXECUTIVE SUMMARY & STATEMENT OF WORK
VA Elevator is pleased to submit this comprehensive modernization proposal for the two (2) passenger elevators serving the Fairfax Medical Pavilion. The primary objective is to eliminate chronic call-dispatch delays, ensure 100% code compliance under ASME A17.1, enhance ride comfort with smooth S-curve acceleration, and install medical emergency priority features.

2. EXISTING EQUIPMENT ANALYSIS
• Units: Two (2) Overhead Geared Traction Passenger Elevators (Capacity 3,500 lbs, 350 FPM, 8 Landings).
• Existing Controller: 1994 Relay-logic electromechanical controller with discontinued circuit components.
• Power Unit: Motor-Generator (MG) sets with excessive thermal output and energy draw.
• Key Challenges: Parts obsolescence, rough leveling (+/- 3/4 inch), and aged door clutches resulting in intermittent door reversals.

3. PROPOSED SCOPE OF MODERNIZATION
VA Elevator shall furnish and install the following turnkey modernization package:
a) Controller Replacement: Non-proprietary microprocessor duplex dispatch controllers with variable-frequency regenerative solid-state drives (VVVF).
b) Closed-Loop Door Operators: Heavy-duty high-speed door operators with infrared multi-beam light curtains.
c) Cab Refurbishment & Fixtures: Brushed 304 stainless steel car operating panels with high-contrast LED position indicators, hands-free emergency intercom, and braille ADA markings.
d) Medical Emergency Recall: Integrated Hospital Code Blue priority key switches on landing 1 and inside both cabs.
e) Hoistway Equipment: New governor cables, roller guides, limit switches, and traveler cables with shielded fiber-optic pairs.

4. ESTIMATED TIMELINE
• Engineering & Submittals: 3 Weeks
• Equipment Delivery: 6 Weeks
• Car 1 Modernization: 3 Weeks
• Car 2 Modernization: 3 Weeks
• State Acceptance Testing: 1 Week
Target Turnover: February 2027

5. COMMERCIAL INVESTMENT & PAYMENT TERMS
Total Turnkey Modernization Price: $148,500.00
Payment Schedule:
• 30% ($44,550.00) Upon contract execution & equipment release
• 40% ($59,400.00) Upon delivery of controllers & drives to site
• 20% ($29,700.00) Upon mechanical completion of both cars
• 10% ($14,850.00) Upon final municipal certificate of operation

6. WARRANTY & PREVENTIVE MAINTENANCE
Includes twelve (12) months comprehensive warranty on all newly installed parts and labor, plus complimentary quarterly preventive maintenance checks.`
  },
  {
    id: 'gen-02',
    title: 'Dominion Tower — 3-Year Preventive Maintenance Agreement',
    type: 'Service Agreement',
    customerName: 'Dominion Commercial Realty',
    projectName: 'Commercial Portfolio Maintenance',
    createdAt: '2026-11-20',
    updatedAt: '2026-11-20',
    status: 'Approved',
    referencedSources: ['Service Pricing Schedule.xlsx', 'Elevator Maintenance Procedure.docx'],
    templateUsed: 'Preventive Maintenance Service Agreement',
    metadata: {
      location: 'Dominion Tower, Richmond, VA',
      contactPerson: 'Mark Hendrick',
      estimatedValue: '$38,400.00 / yr',
      timeline: '36 Months'
    },
    content: `PREVENTIVE MAINTENANCE SERVICE AGREEMENT
VA ELEVATOR

Client: Dominion Commercial Realty
Location: Dominion Tower, Richmond, VA
Term: 36 Months

1. SCOPE OF SERVICES
VA Elevator will provide scheduled monthly preventive maintenance for four (4) gearless passenger elevators and one (1) freight elevator. Services include examination, lubrication of hoist cables and sheaves, brake adjustment, door interlock testing, and emergency phone checks.

2. RESPONSE TIME GUARANTEE
• Level 1 Emergency (Passenger Entrapment): Guaranteed on-site within 45 minutes.
• Level 2 Service Interruptions: Within 90 minutes.

3. ANNUAL CONTRACT VALUE
$38,400.00 billed quarterly in advance ($9,600.00/quarter).`
  }
];

const INITIAL_CONVERSATION: ChatConversation = {
  id: 'conv-01',
  title: 'Elevator Modernization Process',
  createdAt: '2026-11-30 09:15',
  updatedAt: '2026-11-30 09:16',
  messages: [
    {
      id: 'm1',
      sender: 'user',
      timestamp: '09:15 AM',
      text: 'What is our process for elevator modernization projects?'
    },
    {
      id: 'm2',
      sender: 'assistant',
      timestamp: '09:16 AM',
      text: `Our elevator modernization process follows a structured project workflow designed to ensure proper assessment, planning, execution and handover.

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
    }
  ]
};

const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'New Company Safety Document Added',
    message: 'Technician Safety Manual v6.0 with updated NFPA 70E arc flash protocols has been indexed.',
    timestamp: '25 mins ago',
    read: false,
    type: 'success',
    linkTo: 'library'
  },
  {
    id: 'notif-2',
    title: 'Modernization Proposal Generated',
    message: 'Fairfax Medical Pavilion proposal is ready for review in My Documents.',
    timestamp: '1 hour ago',
    read: false,
    type: 'info',
    linkTo: 'my-documents'
  },
  {
    id: 'notif-3',
    title: 'Knowledge Library Updated',
    message: 'Approved Vendor Directory 2026.xlsx re-indexing completed successfully.',
    timestamp: '3 hours ago',
    read: true,
    type: 'info',
    linkTo: 'library'
  },
  {
    id: 'notif-4',
    title: 'New Document Template Available',
    message: 'Public Bid Response Memorandum template updated for Virginia eVA solicitations.',
    timestamp: 'Yesterday',
    read: true,
    type: 'warning',
    linkTo: 'templates'
  }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Loading State (1.2s branded intro)
  const [isAppLoading, setIsAppLoading] = useState<boolean>(true);

  // Auth State
  const [currentUser, setCurrentUser] = useState<User>(() => {
    const saved = localStorage.getItem('va_user');
    return saved ? JSON.parse(saved) : INITIAL_USERS[0]; // Alex Morgan (Admin) by default
  });
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    const saved = localStorage.getItem('va_auth');
    return saved ? JSON.parse(saved) : true;
  });

  // Routing
  const [currentRoute, setCurrentRoute] = useState<AppRoute>('landing');
  const [routeQueryParam, setRouteQueryParam] = useState<string | null>(null);

  // Global Search
  const [isGlobalSearchOpen, setIsGlobalSearchOpen] = useState<boolean>(false);

  // Document Preview Modal
  const [previewDocument, setPreviewDocument] = useState<KnowledgeDocument | null>(null);

  // Documents Library
  const [documents, setDocuments] = useState<KnowledgeDocument[]>(() => {
    const saved = localStorage.getItem('va_documents');
    return saved ? JSON.parse(saved) : INITIAL_KNOWLEDGE_DOCUMENTS;
  });

  // Conversations
  const [conversations, setConversations] = useState<ChatConversation[]>(() => {
    const saved = localStorage.getItem('va_conversations');
    return saved ? JSON.parse(saved) : [INITIAL_CONVERSATION];
  });
  const [activeConversationId, setActiveConversationId] = useState<string>(() => {
    return conversations[0]?.id || 'conv-01';
  });
  const [isGeneratingResponse, setIsGeneratingResponse] = useState<boolean>(false);

  // Generated Documents
  const [generatedDocuments, setGeneratedDocuments] = useState<GeneratedDocument[]>(() => {
    const saved = localStorage.getItem('va_generated_docs');
    return saved ? JSON.parse(saved) : INITIAL_GENERATED_DOCS;
  });
  const [activeEditingDocument, setActiveEditingDocument] = useState<GeneratedDocument | null>(null);

  // Admin Users
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('va_users_list');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  // Templates
  const [templates, setTemplates] = useState<DocumentTemplate[]>(() => {
    const saved = localStorage.getItem('va_templates');
    return saved ? JSON.parse(saved) : INITIAL_TEMPLATES;
  });

  // Activity Logs
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(() => {
    const saved = localStorage.getItem('va_activity_logs');
    return saved ? JSON.parse(saved) : INITIAL_ACTIVITY_LOGS;
  });

  // Notifications
  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('va_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  // Toasts
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Startup timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAppLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('va_user', JSON.stringify(currentUser));
    localStorage.setItem('va_auth', JSON.stringify(isAuthenticated));
  }, [currentUser, isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('va_documents', JSON.stringify(documents));
  }, [documents]);

  useEffect(() => {
    localStorage.setItem('va_conversations', JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    localStorage.setItem('va_generated_docs', JSON.stringify(generatedDocuments));
  }, [generatedDocuments]);

  useEffect(() => {
    localStorage.setItem('va_users_list', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('va_templates', JSON.stringify(templates));
  }, [templates]);

  useEffect(() => {
    localStorage.setItem('va_activity_logs', JSON.stringify(activityLogs));
  }, [activityLogs]);

  useEffect(() => {
    localStorage.setItem('va_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Keyboard shortcut for Global Search (Ctrl+K / Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsGlobalSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Toast helper
  const showToast = (message: string, type: ToastItem['type'] = 'success') => {
    const id = 'toast-' + Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Activity logger
  const logActivity = (activity: string, resource: string, status: 'Success' | 'Warning' | 'Info' = 'Success') => {
    const newLog: ActivityLog = {
      id: 'act-' + Date.now(),
      activity,
      user: currentUser.name,
      department: currentUser.department,
      resource,
      timestamp: 'Just now',
      status,
      ipAddress: '192.168.10.' + Math.floor(Math.random() * 80 + 10)
    };
    setActivityLogs(prev => [newLog, ...prev]);
  };

  // Navigation
  const navigate = (route: AppRoute, queryParam?: string) => {
    setCurrentRoute(route);
    setRouteQueryParam(queryParam || null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Auth methods
  const login = (email: string, pass: string): boolean => {
    const trimmedEmail = email.toLowerCase().trim();
    if (trimmedEmail === 'admin@vaelevator.demo' && pass === 'Demo123!') {
      const adminUser = users.find(u => u.role === 'admin') || INITIAL_USERS[0];
      setCurrentUser(adminUser);
      setIsAuthenticated(true);
      setCurrentRoute('dashboard');
      showToast(`Welcome back, ${adminUser.name}! Signed in as Administrator.`);
      logActivity('Admin signed in', 'Authentication Portal');
      return true;
    }

    if (trimmedEmail === 'employee@vaelevator.demo' && pass === 'Demo123!') {
      const empUser = users.find(u => u.role === 'employee') || INITIAL_USERS[1];
      setCurrentUser(empUser);
      setIsAuthenticated(true);
      setCurrentRoute('dashboard');
      showToast(`Welcome back, ${empUser.name}! Signed in as Employee.`);
      logActivity('Employee signed in', 'Authentication Portal');
      return true;
    }

    // Generic match
    const foundUser = users.find(u => u.email.toLowerCase() === trimmedEmail);
    if (foundUser && pass === 'Demo123!') {
      setCurrentUser(foundUser);
      setIsAuthenticated(true);
      setCurrentRoute('dashboard');
      showToast(`Welcome back, ${foundUser.name}!`);
      logActivity('User signed in', 'Authentication Portal');
      return true;
    }

    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setCurrentRoute('landing');
    showToast('Signed out successfully.', 'info');
  };

  const switchRole = (newRole: UserRole) => {
    const targetUser = users.find(u => u.role === newRole) || (newRole === 'admin' ? INITIAL_USERS[0] : INITIAL_USERS[1]);
    setCurrentUser(targetUser);
    showToast(`Switched role to ${newRole === 'admin' ? 'Administrator' : 'Standard Employee'}.`, 'info');
  };

  // Preview Modal
  const openDocumentPreview = (docOrName: KnowledgeDocument | string) => {
    if (typeof docOrName === 'string') {
      const doc = documents.find(d => d.filename.toLowerCase() === docOrName.toLowerCase() || d.title.toLowerCase() === docOrName.toLowerCase());
      if (doc) {
        setPreviewDocument(doc);
        logActivity('Document previewed', doc.filename);
      } else {
        // Fallback document mockup
        const fallbackDoc: KnowledgeDocument = {
          id: 'doc-auto-' + Date.now(),
          title: docOrName,
          filename: docOrName,
          category: 'Operations & Procedures',
          format: docOrName.endsWith('.xlsx') ? 'xlsx' : docOrName.endsWith('.docx') ? 'docx' : 'pdf',
          size: '1.5 MB',
          lastUpdated: '2026-11-15',
          version: 'v2.0',
          indexingStatus: 'Indexed',
          description: `Internal reference document for ${docOrName}.`,
          sections: [
            {
              title: 'Overview & Scope',
              content: `This document sets forth company standards, requirements, and compliance guidelines governing ${docOrName} within VA Elevator operations.`
            },
            {
              title: 'Operating Procedures',
              content: 'Ensure certified technicians comply with OSHA 1926 and ASME A17.1 specifications. Always log inspections in field work orders.'
            }
          ]
        };
        setPreviewDocument(fallbackDoc);
      }
    } else {
      setPreviewDocument(docOrName);
      logActivity('Document previewed', docOrName.filename);
    }
  };

  const closeDocumentPreview = () => setPreviewDocument(null);

  // Documents
  const addDocument = (docData: Omit<KnowledgeDocument, 'id'>) => {
    const newDoc: KnowledgeDocument = {
      ...docData,
      id: 'doc-' + Date.now(),
    };
    setDocuments(prev => [newDoc, ...prev]);
    showToast(`Document "${newDoc.filename}" uploaded & simulated indexing complete.`);
    logActivity('Knowledge document uploaded', newDoc.filename);
  };

  const deleteDocument = (id: string) => {
    const doc = documents.find(d => d.id === id);
    setDocuments(prev => prev.filter(d => d.id !== id));
    showToast(`Document "${doc?.title || id}" removed.`, 'warning');
    if (doc) logActivity('Document removed', doc.filename, 'Warning');
  };

  const reindexDocument = (id: string) => {
    setDocuments(prev =>
      prev.map(d => (d.id === id ? { ...d, indexingStatus: 'Processing' } : d))
    );
    showToast('Re-indexing simulated. Analyzing document embeddings...', 'info');

    setTimeout(() => {
      setDocuments(prev =>
        prev.map(d => (d.id === id ? { ...d, indexingStatus: 'Indexed', lastUpdated: new Date().toISOString().split('T')[0] } : d))
      );
      showToast('Document re-indexed successfully.', 'success');
      logActivity('Document re-indexed', id);
    }, 1500);
  };

  // AI Assistant Chat
  const activeConversation = conversations.find(c => c.id === activeConversationId) || conversations[0];

  const createConversation = (initialQuestion?: string) => {
    const newConv: ChatConversation = {
      id: 'conv-' + Date.now(),
      title: initialQuestion ? (initialQuestion.length > 32 ? initialQuestion.substring(0, 32) + '...' : initialQuestion) : 'New Conversation',
      createdAt: new Date().toLocaleString([], { dateStyle: 'short', timeStyle: 'short' }),
      updatedAt: new Date().toLocaleString([], { dateStyle: 'short', timeStyle: 'short' }),
      messages: []
    };

    setConversations(prev => [newConv, ...prev]);
    setActiveConversationId(newConv.id);
    navigate('assistant');

    if (initialQuestion) {
      setTimeout(() => {
        executeMessageInConv(newConv.id, initialQuestion);
      }, 100);
    }
  };

  const executeMessageInConv = async (convId: string, text: string) => {
    const userMsg: ChatMessage = {
      id: 'msg-u-' + Date.now(),
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text
    };

    // Add user message immediately
    setConversations(prev =>
      prev.map(c => {
        if (c.id === convId) {
          const isFirst = c.messages.length === 0;
          return {
            ...c,
            title: isFirst ? (text.length > 32 ? text.substring(0, 32) + '...' : text) : c.title,
            updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            messages: [...c.messages, userMsg]
          };
        }
        return c;
      })
    );

    setIsGeneratingResponse(true);
    logActivity('AI question submitted', text.length > 35 ? text.substring(0, 35) + '...' : text, 'Info');

    // Simulate realistic AI generation with thinking
    await new Promise(res => setTimeout(res, 850));

    const matched = findMatchingAnswer(text);
    let assistantMsg: ChatMessage;

    if (matched) {
      assistantMsg = {
        id: 'msg-a-' + Date.now(),
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: matched.response,
        structuredData: matched.structuredData,
        sources: matched.sources
      };
    } else {
      assistantMsg = generateFallbackAnswer(text);
    }

    setConversations(prev =>
      prev.map(c => (c.id === convId ? { ...c, messages: [...c.messages, assistantMsg] } : c))
    );
    setIsGeneratingResponse(false);
  };

  const sendMessage = async (text: string) => {
    if (!text.trim() || isGeneratingResponse) return;
    await executeMessageInConv(activeConversationId, text.trim());
  };

  const deleteConversation = (id: string) => {
    setConversations(prev => {
      const filtered = prev.filter(c => c.id !== id);
      if (filtered.length > 0 && activeConversationId === id) {
        setActiveConversationId(filtered[0].id);
      }
      return filtered;
    });
    showToast('Conversation deleted.', 'info');
  };

  const renameConversation = (id: string, newTitle: string) => {
    if (!newTitle.trim()) return;
    setConversations(prev =>
      prev.map(c => (c.id === id ? { ...c, title: newTitle.trim() } : c))
    );
    showToast('Conversation renamed.');
  };

  // Generated Documents
  const saveGeneratedDocument = (doc: GeneratedDocument) => {
    setGeneratedDocuments(prev => [doc, ...prev]);
    showToast(`Document "${doc.title}" saved to My Documents.`);
    logActivity('Document generated', doc.title);
  };

  const updateGeneratedDocument = (updatedDoc: GeneratedDocument) => {
    setGeneratedDocuments(prev =>
      prev.map(d => (d.id === updatedDoc.id ? updatedDoc : d))
    );
    showToast(`Document "${updatedDoc.title}" updated.`);
  };

  const deleteGeneratedDocument = (id: string) => {
    const doc = generatedDocuments.find(d => d.id === id);
    setGeneratedDocuments(prev => prev.filter(d => d.id !== id));
    showToast(`Document "${doc?.title || id}" deleted.`, 'warning');
    if (doc) logActivity('Document deleted', doc.title, 'Warning');
  };

  const duplicateGeneratedDocument = (id: string) => {
    const target = generatedDocuments.find(d => d.id === id);
    if (!target) return;
    const duplicated: GeneratedDocument = {
      ...target,
      id: 'gen-' + Date.now(),
      title: `${target.title} (Copy)`,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      status: 'Draft'
    };
    setGeneratedDocuments(prev => [duplicated, ...prev]);
    showToast(`Created duplicate: "${duplicated.title}".`);
  };

  // Admin Users
  const addUser = (userData: Omit<User, 'id'>) => {
    const newUser: User = {
      ...userData,
      id: 'user-' + Date.now(),
      lastActive: 'Just added'
    };
    setUsers(prev => [newUser, ...prev]);
    showToast(`Employee "${newUser.name}" added successfully.`);
    logActivity('Employee account created', newUser.email);
  };

  const updateUser = (id: string, userData: Partial<User>) => {
    setUsers(prev =>
      prev.map(u => (u.id === id ? { ...u, ...userData } : u))
    );
    showToast('Employee details updated.');
    logActivity('User account updated', id);
  };

  const deleteUser = (id: string) => {
    const user = users.find(u => u.id === id);
    setUsers(prev => prev.filter(u => u.id !== id));
    showToast(`Employee "${user?.name || id}" removed.`, 'warning');
    if (user) logActivity('User account removed', user.email, 'Warning');
  };

  const toggleUserStatus = (id: string) => {
    setUsers(prev =>
      prev.map(u => {
        if (u.id === id) {
          const nextStatus = u.status === 'active' ? 'inactive' : 'active';
          showToast(`Account status set to ${nextStatus}.`);
          return { ...u, status: nextStatus };
        }
        return u;
      })
    );
  };

  // Templates
  const addTemplate = (tplData: Omit<DocumentTemplate, 'id'>) => {
    const newTpl: DocumentTemplate = {
      ...tplData,
      id: 'tpl-' + Date.now(),
    };
    setTemplates(prev => [newTpl, ...prev]);
    showToast(`Template "${newTpl.name}" created.`);
    logActivity('Template created', newTpl.name);
  };

  const updateTemplate = (id: string, tplData: Partial<DocumentTemplate>) => {
    setTemplates(prev =>
      prev.map(t => (t.id === id ? { ...t, ...tplData } : t))
    );
    showToast('Template updated.');
    logActivity('Template modified', id);
  };

  const deleteTemplate = (id: string) => {
    const tpl = templates.find(t => t.id === id);
    setTemplates(prev => prev.filter(t => t.id !== id));
    showToast(`Template "${tpl?.name || id}" deleted.`, 'warning');
  };

  // Notifications
  const markNotificationRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    showToast('All notifications marked as read.');
  };

  const clearNotifications = () => {
    setNotifications([]);
    showToast('Notification center cleared.');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        isAuthenticated,
        login,
        logout,
        switchRole,
        currentRoute,
        navigate,
        routeQueryParam,
        isAppLoading,
        finishLoading: () => setIsAppLoading(false),
        isGlobalSearchOpen,
        openGlobalSearch: () => setIsGlobalSearchOpen(true),
        closeGlobalSearch: () => setIsGlobalSearchOpen(false),
        previewDocument,
        openDocumentPreview,
        closeDocumentPreview,
        documents,
        addDocument,
        deleteDocument,
        reindexDocument,
        conversations,
        activeConversationId,
        activeConversation,
        createConversation,
        sendMessage,
        deleteConversation,
        renameConversation,
        isGeneratingResponse,
        generatedDocuments,
        saveGeneratedDocument,
        updateGeneratedDocument,
        deleteGeneratedDocument,
        duplicateGeneratedDocument,
        activeEditingDocument,
        setActiveEditingDocument,
        users,
        addUser,
        updateUser,
        deleteUser,
        toggleUserStatus,
        templates,
        addTemplate,
        updateTemplate,
        deleteTemplate,
        activityLogs,
        logActivity,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        clearNotifications,
        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
