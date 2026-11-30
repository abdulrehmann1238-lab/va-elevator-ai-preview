import { User } from '../types';

export const INITIAL_USERS: User[] = [
  {
    id: 'user-01',
    name: 'Alex Morgan',
    email: 'admin@vaelevator.demo',
    role: 'admin',
    department: 'Operations & Executive',
    status: 'active',
    lastActive: 'Just now',
    title: 'Director of Field Operations',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'user-02',
    name: 'Sarah Mitchell',
    email: 'employee@vaelevator.demo',
    role: 'employee',
    department: 'Sales & Estimating',
    status: 'active',
    lastActive: '12 mins ago',
    title: 'Senior Account Executive',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'user-03',
    name: 'James Carter',
    email: 'jcarter@vaelevator.demo',
    role: 'employee',
    department: 'Project Management',
    status: 'active',
    lastActive: '1 hour ago',
    title: 'Modernization Project Manager',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'user-04',
    name: 'Emily Parker',
    email: 'eparker@vaelevator.demo',
    role: 'employee',
    department: 'Safety & Compliance',
    status: 'active',
    lastActive: '2 hours ago',
    title: 'Field Safety Officer',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'user-05',
    name: 'Daniel Brooks',
    email: 'dbrooks@vaelevator.demo',
    role: 'employee',
    department: 'Estimating & Tenders',
    status: 'active',
    lastActive: 'Yesterday',
    title: 'Senior Estimator',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'user-06',
    name: 'Marcus Vance',
    email: 'mvance@vaelevator.demo',
    role: 'employee',
    department: 'Technical Operations',
    status: 'active',
    lastActive: '3 hours ago',
    title: 'Master Elevator Technician',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'user-07',
    name: 'Rachel Rivera',
    email: 'rrivera@vaelevator.demo',
    role: 'employee',
    department: 'Government Contracting',
    status: 'active',
    lastActive: '5 hours ago',
    title: 'Procurement Specialist',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'user-08',
    name: 'Thomas Wayne',
    email: 'twayne@vaelevator.demo',
    role: 'employee',
    department: 'Field Maintenance',
    status: 'inactive',
    lastActive: '3 days ago',
    title: 'Service Route Mechanic',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80'
  }
];
