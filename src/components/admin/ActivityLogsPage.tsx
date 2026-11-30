import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import {
  Clock,
  Search,
  Filter,
  CheckCircle2,
  Info,
  AlertTriangle,
  ArrowUpDown,
  Download,
} from 'lucide-react';

export const ActivityLogsPage: React.FC = () => {
  const { activityLogs, showToast } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterDept, setFilterDept] = useState('All');

  const filteredLogs = activityLogs.filter(log => {
    if (filterType !== 'All' && log.status !== filterType) return false;
    if (filterDept !== 'All' && !log.department.toLowerCase().includes(filterDept.toLowerCase())) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        log.activity.toLowerCase().includes(q) ||
        log.user.toLowerCase().includes(q) ||
        log.resource.toLowerCase().includes(q) ||
        log.department.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleExportAudit = () => {
    showToast('Exporting system audit activity log (.csv)...', 'info');
    setTimeout(() => {
      showToast('System audit log downloaded successfully.');
    }, 600);
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-[#E7E5DF] shadow-subtle">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#263C50]" />
            <span className="text-xs font-semibold text-[#647F91] uppercase tracking-wider">
              Governance & Compliance
            </span>
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#263C50]">
            System Activity & Audit Logs
          </h1>
          <p className="text-sm text-[#737A83]">
            Real-time record of all queries, document generations, and employee security events.
          </p>
        </div>

        <button
          onClick={handleExportAudit}
          className="px-4 py-2.5 bg-[#263C50] hover:bg-[#1C2E3E] text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-colors flex items-center space-x-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Export Audit Log</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-[#E7E5DF] shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#737A83] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by action, employee, resource, IP address..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-[#F7F6F2] focus:bg-white border border-[#E7E5DF] focus:border-[#263C50] rounded-lg text-xs text-[#252B33] outline-none"
          />
        </div>

        <div className="flex items-center space-x-2">
          <select
            value={filterType}
            onChange={e => setFilterType(e.target.value)}
            className="px-3 py-1.5 bg-[#F7F6F2] border border-[#E7E5DF] rounded-lg text-xs text-[#252B33] outline-none font-medium"
          >
            <option value="All">All Statuses</option>
            <option value="Success">Success</option>
            <option value="Info">Info</option>
            <option value="Warning">Warning</option>
          </select>

          <select
            value={filterDept}
            onChange={e => setFilterDept(e.target.value)}
            className="px-3 py-1.5 bg-[#F7F6F2] border border-[#E7E5DF] rounded-lg text-xs text-[#252B33] outline-none font-medium"
          >
            <option value="All">All Departments</option>
            <option value="Operations">Operations</option>
            <option value="Sales">Sales & Estimating</option>
            <option value="Safety">Safety & Compliance</option>
            <option value="Government">Government</option>
            <option value="Administration">Administration</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-[#E7E5DF] shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#F0EFEA] border-b border-[#E7E5DF] text-[#263C50] font-bold">
                <th className="py-3 px-4">Activity Description</th>
                <th className="py-3 px-4">User</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Target Resource</th>
                <th className="py-3 px-4">IP Address</th>
                <th className="py-3 px-4">Time</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E5DF]">
              {filteredLogs.map(log => (
                <tr key={log.id} className="hover:bg-[#F7F6F2] transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-[#252B33]">
                    {log.activity}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-[#263C50]">
                    {log.user}
                  </td>
                  <td className="py-3.5 px-4 text-[#737A83]">
                    {log.department}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[11px] text-[#252B33] truncate max-w-xs">
                    {log.resource}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[10px] text-[#737A83]">
                    {log.ipAddress || '192.168.10.42'}
                  </td>
                  <td className="py-3.5 px-4 text-[#737A83] font-mono whitespace-nowrap">
                    {log.timestamp}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center ${
                        log.status === 'Success'
                          ? 'bg-[#66866E]/15 text-[#66866E]'
                          : log.status === 'Warning'
                          ? 'bg-[#B96C65]/15 text-[#B96C65]'
                          : 'bg-[#647F91]/15 text-[#647F91]'
                      }`}
                    >
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
