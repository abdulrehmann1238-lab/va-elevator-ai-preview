import { ActivityLog } from '../types';

export const INITIAL_ACTIVITY_LOGS: ActivityLog[] = [
  {
    id: 'act-01',
    activity: 'Modernization Proposal generated',
    user: 'Sarah Mitchell',
    department: 'Sales & Estimating',
    resource: 'Fairfax Medical Pavilion — Modernization Scope.docx',
    timestamp: '10 minutes ago',
    status: 'Success',
    ipAddress: '192.168.10.42'
  },
  {
    id: 'act-02',
    activity: 'AI question submitted',
    user: 'James Carter',
    department: 'Project Management',
    resource: 'Modernization Project Procedure query',
    timestamp: '25 minutes ago',
    status: 'Info',
    ipAddress: '192.168.10.15'
  },
  {
    id: 'act-03',
    activity: 'Safety Manual accessed',
    user: 'Emily Parker',
    department: 'Safety & Compliance',
    resource: 'Technician Safety Manual.pdf',
    timestamp: '42 minutes ago',
    status: 'Success',
    ipAddress: '192.168.10.88'
  },
  {
    id: 'act-04',
    activity: 'Service Pricing searched',
    user: 'Daniel Brooks',
    department: 'Estimating & Tenders',
    resource: 'Service Pricing Schedule.xlsx',
    timestamp: '1 hour ago',
    status: 'Success',
    ipAddress: '192.168.10.29'
  },
  {
    id: 'act-05',
    activity: 'Knowledge document uploaded',
    user: 'Alex Morgan',
    department: 'Operations & Executive',
    resource: 'Approved Vendor Directory 2026.xlsx',
    timestamp: '2 hours ago',
    status: 'Success',
    ipAddress: '192.168.10.01'
  },
  {
    id: 'act-06',
    activity: 'Public Bid Procedure reviewed',
    user: 'Rachel Rivera',
    department: 'Government Contracting',
    resource: 'Public Bid Submission Procedure.pdf',
    timestamp: '3 hours ago',
    status: 'Success',
    ipAddress: '192.168.10.63'
  },
  {
    id: 'act-07',
    activity: 'User account updated',
    user: 'Alex Morgan',
    department: 'Administration',
    resource: 'Permissions granted to Marcus Vance',
    timestamp: '5 hours ago',
    status: 'Success',
    ipAddress: '192.168.10.01'
  },
  {
    id: 'act-08',
    activity: 'Maintenance Procedure accessed',
    user: 'Marcus Vance',
    department: 'Technical Operations',
    resource: 'Elevator Maintenance Procedure.docx',
    timestamp: '6 hours ago',
    status: 'Success',
    ipAddress: '192.168.10.19'
  },
  {
    id: 'act-09',
    activity: 'Template modified',
    user: 'Alex Morgan',
    department: 'Administration',
    resource: 'Standard Modernization Proposal template',
    timestamp: 'Yesterday',
    status: 'Info',
    ipAddress: '192.168.10.01'
  },
  {
    id: 'act-10',
    activity: 'AI question submitted',
    user: 'Sarah Mitchell',
    department: 'Sales & Estimating',
    resource: 'Standard service rates query',
    timestamp: 'Yesterday',
    status: 'Info',
    ipAddress: '192.168.10.42'
  }
];
