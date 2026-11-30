import React from 'react';
import { useApp } from '../../contexts/AppContext';
import {
  Users,
  FileText,
  Sparkles,
  BookOpen,
  FolderTree,
  Plus,
  ArrowRight,
  TrendingUp,
  Activity,
  Layers,
  Shield,
  UploadCloud,
  Clock,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
} from 'recharts';

export const AdminDashboardPage: React.FC = () => {
  const { navigate, activityLogs } = useApp();

  // Illustrative analytics data
  const queryTrends = [
    { name: 'Mon', queries: 142, generations: 18 },
    { name: 'Tue', queries: 189, generations: 24 },
    { name: 'Wed', queries: 234, generations: 31 },
    { name: 'Thu', queries: 278, generations: 28 },
    { name: 'Fri', queries: 245, generations: 19 },
    { name: 'Sat', queries: 92, generations: 4 },
    { name: 'Sun', queries: 104, generations: 3 },
  ];

  const categoryAccess = [
    { category: 'Ops & Procedures', views: 420 },
    { category: 'Pricing & Rates', views: 310 },
    { category: 'Safety & Codes', views: 280 },
    { category: 'Public Bids', views: 195 },
    { category: 'Templates', views: 160 },
  ];

  return (
    <div className="space-y-8 pb-12 animate-fade-in font-sans">
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-[#E7E5DF] shadow-subtle">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#263C50]" />
            <span className="text-xs font-semibold text-[#647F91] uppercase tracking-wider">
              Executive Governance
            </span>
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#263C50]">
            Platform Administration
          </h1>
          <p className="text-sm text-[#737A83]">
            Manage your company&apos;s knowledge environment, user permissions, and compliance activity.
          </p>
        </div>

        {/* Quick Admin Actions */}
        <div className="flex items-center space-x-2.5">
          <button
            onClick={() => navigate('user-management')}
            className="px-3.5 py-2 bg-[#263C50] hover:bg-[#1C2E3E] text-white text-xs font-semibold rounded-xl shadow-xs transition-colors flex items-center space-x-1.5"
          >
            <Users className="w-3.5 h-3.5" />
            <span>Add Employee</span>
          </button>
          <button
            onClick={() => navigate('knowledge-management')}
            className="px-3.5 py-2 bg-white hover:bg-[#F7F6F2] border border-[#E7E5DF] text-[#252B33] text-xs font-semibold rounded-xl transition-colors flex items-center space-x-1.5"
          >
            <UploadCloud className="w-3.5 h-3.5 text-[#647F91]" />
            <span>Upload Knowledge</span>
          </button>
        </div>
      </div>

      {/* 6 Analytics Metric Cards (PRD Figures) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="card-subtle p-4">
          <span className="text-[11px] text-[#737A83] block">Total Employees</span>
          <span className="font-display font-extrabold text-2xl text-[#263C50] mt-0.5 block">42</span>
          <span className="text-[10px] text-[#647F91] font-medium">Internal accounts</span>
        </div>
        <div className="card-subtle p-4">
          <span className="text-[11px] text-[#737A83] block">Active Users</span>
          <span className="font-display font-extrabold text-2xl text-[#66866E] mt-0.5 block">36</span>
          <span className="text-[10px] text-[#66866E] font-medium">Active today (85%)</span>
        </div>
        <div className="card-subtle p-4">
          <span className="text-[11px] text-[#737A83] block">Knowledge Docs</span>
          <span className="font-display font-extrabold text-2xl text-[#263C50] mt-0.5 block">248</span>
          <span className="text-[10px] text-[#647F91] font-medium">8 categories</span>
        </div>
        <div className="card-subtle p-4">
          <span className="text-[11px] text-[#737A83] block">Generated Docs</span>
          <span className="font-display font-extrabold text-2xl text-[#B48C65] mt-0.5 block">127</span>
          <span className="text-[10px] text-[#B48C65] font-medium">+12 this month</span>
        </div>
        <div className="card-subtle p-4">
          <span className="text-[11px] text-[#737A83] block">AI Queries</span>
          <span className="font-display font-extrabold text-2xl text-[#263C50] mt-0.5 block">1,284</span>
          <span className="text-[10px] text-[#66866E] font-medium">+24% vs last mo</span>
        </div>
        <div className="card-subtle p-4">
          <span className="text-[11px] text-[#737A83] block">Categories</span>
          <span className="font-display font-extrabold text-2xl text-[#647F91] mt-0.5 block">8</span>
          <span className="text-[10px] text-[#647F91] font-medium">Operational units</span>
        </div>
      </div>

      {/* Analytics Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chart 1: AI Queries & Document Generations over Time */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-[#E7E5DF] shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display font-bold text-base text-[#263C50]">
                AI Queries & Document Generation Trends
              </h3>
              <p className="text-xs text-[#737A83]">
                Daily employee interaction volume across the past 7 days
              </p>
            </div>
            <span className="text-xs font-semibold text-[#66866E] bg-[#66866E]/10 px-2.5 py-0.5 rounded-full">
              +18.4% Weekly Growth
            </span>
          </div>

          <div className="h-64 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={queryTrends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorQueries" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#263C50" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#263C50" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorGen" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#B48C65" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#B48C65" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#737A83' }} />
                <YAxis tick={{ fontSize: 11, fill: '#737A83' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FFFFFF', borderRadius: '12px', border: '1px solid #E7E5DF', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="queries" stroke="#263C50" strokeWidth={2} fillOpacity={1} fill="url(#colorQueries)" name="AI Queries" />
                <Area type="monotone" dataKey="generations" stroke="#B48C65" strokeWidth={2} fillOpacity={1} fill="url(#colorGen)" name="Documents Generated" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Most Accessed Knowledge Categories */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-[#E7E5DF] shadow-card space-y-4">
          <div>
            <h3 className="font-display font-bold text-base text-[#263C50]">
              Category Access Volume
            </h3>
            <p className="text-xs text-[#737A83]">
              Top 5 requested domains by field & office personnel
            </p>
          </div>

          <div className="h-64 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryAccess} layout="vertical" margin={{ top: 5, right: 20, left: 35, bottom: 5 }}>
                <XAxis type="number" tick={{ fontSize: 10, fill: '#737A83' }} />
                <YAxis type="category" dataKey="category" tick={{ fontSize: 10, fill: '#252B33' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FFFFFF', borderRadius: '12px', border: '1px solid #E7E5DF', fontSize: '12px' }}
                />
                <Bar dataKey="views" fill="#647F91" radius={[0, 6, 6, 0]} name="Access Count" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Admin Activity Feed & Quick Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 8 cols: Recent System Audit Feed */}
        <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-[#E7E5DF] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-base text-[#263C50]">
              Recent Administrative Activity
            </h3>
            <button
              onClick={() => navigate('activity-logs')}
              className="text-xs text-[#647F91] hover:underline"
            >
              View Full Audit Trail
            </button>
          </div>

          <div className="divide-y divide-[#E7E5DF]">
            {activityLogs.slice(0, 6).map(act => (
              <div key={act.id} className="py-3 flex items-start justify-between text-xs">
                <div>
                  <p className="font-semibold text-[#252B33]">{act.activity}</p>
                  <p className="text-[#737A83] text-[11px] mt-0.5">{act.resource}</p>
                </div>
                <div className="text-right">
                  <span className="text-[#737A83] text-[11px] block">{act.timestamp}</span>
                  <span className="text-[#263C50] font-medium text-[10px] block">{act.user}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 4 cols: Admin Control Links */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="font-display font-bold text-sm text-[#263C50]">
            Administrative Operations
          </h3>

          <div
            onClick={() => navigate('user-management')}
            className="p-4 rounded-xl bg-white border border-[#E7E5DF] hover:border-[#263C50] shadow-xs cursor-pointer group transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <Users className="w-4 h-4 text-[#263C50]" />
                <span className="font-semibold text-xs text-[#252B33]">User Management</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-[#737A83] group-hover:translate-x-0.5 transition-transform" />
            </div>
            <p className="text-[11px] text-[#737A83] mt-1.5">
              Provision accounts, adjust roles, and audit employee access.
            </p>
          </div>

          <div
            onClick={() => navigate('knowledge-management')}
            className="p-4 rounded-xl bg-white border border-[#E7E5DF] hover:border-[#263C50] shadow-xs cursor-pointer group transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <BookOpen className="w-4 h-4 text-[#647F91]" />
                <span className="font-semibold text-xs text-[#252B33]">Knowledge Management</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-[#737A83] group-hover:translate-x-0.5 transition-transform" />
            </div>
            <p className="text-[11px] text-[#737A83] mt-1.5">
              Simulate document re-indexing, upload manuals, and verify states.
            </p>
          </div>

          <div
            onClick={() => navigate('templates')}
            className="p-4 rounded-xl bg-white border border-[#E7E5DF] hover:border-[#263C50] shadow-xs cursor-pointer group transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <Layers className="w-4 h-4 text-[#B48C65]" />
                <span className="font-semibold text-xs text-[#252B33]">Template Studio</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-[#737A83] group-hover:translate-x-0.5 transition-transform" />
            </div>
            <p className="text-[11px] text-[#737A83] mt-1.5">
              Edit standard modernization proposal forms and service contracts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
