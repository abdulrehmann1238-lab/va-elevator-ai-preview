import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { User, UserRole } from '../../types';
import {
  Users,
  UserPlus,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  Search,
  Shield,
  User as UserIcon,
  X,
  Check,
} from 'lucide-react';

export const UserManagementPage: React.FC = () => {
  const { users, addUser, updateUser, deleteUser, toggleUserStatus } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('Operations & Field');
  const [role, setRole] = useState<UserRole>('employee');
  const [title, setTitle] = useState('');

  const filteredUsers = users.filter(u => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.department.toLowerCase().includes(q) ||
      u.role.toLowerCase().includes(q)
    );
  });

  const handleOpenAdd = () => {
    setName('');
    setEmail('');
    setDepartment('Operations & Field');
    setRole('employee');
    setTitle('');
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (user: User) => {
    setEditingUser(user);
    setName(user.name);
    setEmail(user.email);
    setDepartment(user.department);
    setRole(user.role);
    setTitle(user.title || '');
  };

  const handleSaveAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    addUser({
      name: name.trim(),
      email: email.trim(),
      role,
      department,
      status: 'active',
      lastActive: 'Just now',
      title: title.trim() || 'Elevator Specialist',
    });

    setIsAddModalOpen(false);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser || !name.trim() || !email.trim()) return;

    updateUser(editingUser.id, {
      name: name.trim(),
      email: email.trim(),
      role,
      department,
      title: title.trim(),
    });

    setEditingUser(null);
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-[#E7E5DF] shadow-subtle">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#263C50]" />
            <span className="text-xs font-semibold text-[#647F91] uppercase tracking-wider">
              Access Control & Permissions
            </span>
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#263C50]">
            Employee Access Management
          </h1>
          <p className="text-sm text-[#737A83]">
            Provision and audit employee access to VA Elevator Intelligence.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 bg-[#263C50] hover:bg-[#1C2E3E] text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-colors flex items-center space-x-1.5 self-start sm:self-auto cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          <span>Add Employee</span>
        </button>
      </div>

      {/* Search and Table */}
      <div className="bg-white rounded-2xl border border-[#E7E5DF] shadow-card overflow-hidden">
        <div className="p-4 border-b border-[#E7E5DF] flex items-center justify-between">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#737A83] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name, email, department..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-[#F7F6F2] focus:bg-white border border-[#E7E5DF] focus:border-[#263C50] rounded-lg text-xs text-[#252B33] outline-none"
            />
          </div>
          <span className="text-xs text-[#737A83] font-medium">
            {filteredUsers.length} total users
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#F0EFEA] border-b border-[#E7E5DF] text-[#263C50] font-bold">
                <th className="py-3 px-4">Employee</th>
                <th className="py-3 px-4">Work Email</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Last Active</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E5DF]">
              {filteredUsers.map(user => (
                <tr key={user.id} className="hover:bg-[#F7F6F2] transition-colors group">
                  <td className="py-3.5 px-4 font-semibold text-[#252B33]">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-7 h-7 rounded-full bg-[#263C50] text-white flex items-center justify-center font-bold text-xs">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-[#252B33] leading-snug">{user.name}</p>
                        <p className="text-[10px] text-[#737A83]">{user.title}</p>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 text-[#737A83] font-mono">
                    {user.email}
                  </td>

                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center space-x-1 ${
                        user.role === 'admin'
                          ? 'bg-[#263C50] text-white'
                          : 'bg-[#647F91]/15 text-[#647F91]'
                      }`}
                    >
                      {user.role === 'admin' ? <Shield className="w-2.5 h-2.5 mr-1" /> : <UserIcon className="w-2.5 h-2.5 mr-1" />}
                      <span className="capitalize">{user.role}</span>
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-[#252B33] font-medium">
                    {user.department}
                  </td>

                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => toggleUserStatus(user.id)}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer transition-colors ${
                        user.status === 'active'
                          ? 'bg-[#66866E]/15 text-[#66866E] hover:bg-[#66866E]/25'
                          : 'bg-[#B96C65]/15 text-[#B96C65] hover:bg-[#B96C65]/25'
                      }`}
                    >
                      <span className="capitalize">{user.status}</span>
                    </button>
                  </td>

                  <td className="py-3.5 px-4 text-[#737A83]">
                    {user.lastActive}
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end space-x-1">
                      <button
                        onClick={() => handleOpenEdit(user)}
                        className="p-1.5 text-[#647F91] hover:text-[#263C50] hover:bg-white rounded-lg transition-colors"
                        title="Edit user"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      {users.length > 2 && (
                        <button
                          onClick={() => {
                            if (confirm(`Remove account for ${user.name}?`)) {
                              deleteUser(user.id);
                            }
                          }}
                          className="p-1.5 text-[#737A83] hover:text-[#B96C65] hover:bg-white rounded-lg transition-colors"
                          title="Remove user"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add User Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fade-in">
          <div
            className="w-full max-w-md bg-white rounded-2xl shadow-dropdown border border-[#E7E5DF] overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-[#E7E5DF] flex items-center justify-between bg-[#F7F6F2]">
              <h3 className="font-display font-bold text-base text-[#263C50]">
                Add Employee Account
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 text-[#737A83] hover:text-[#252B33] rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveAdd} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#252B33] mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. Thomas Wayne"
                  className="w-full px-3 py-2 bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl text-xs text-[#252B33] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252B33] mb-1">
                  Work Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="e.g. twayne@vaelevator.demo"
                  className="w-full px-3 py-2 bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl text-xs text-[#252B33] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252B33] mb-1">
                  Job Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="e.g. Master Elevator Technician"
                  className="w-full px-3 py-2 bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl text-xs text-[#252B33] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#252B33] mb-1">
                    Department
                  </label>
                  <select
                    value={department}
                    onChange={e => setDepartment(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl text-xs text-[#252B33] outline-none"
                  >
                    <option value="Operations & Field">Operations & Field</option>
                    <option value="Sales & Estimating">Sales & Estimating</option>
                    <option value="Project Management">Project Management</option>
                    <option value="Safety & Compliance">Safety & Compliance</option>
                    <option value="Government Contracting">Government Contracting</option>
                    <option value="Executive Management">Executive Management</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#252B33] mb-1">
                    Platform Role
                  </label>
                  <select
                    value={role}
                    onChange={e => setRole(e.target.value as UserRole)}
                    className="w-full px-3 py-2 bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl text-xs text-[#252B33] outline-none"
                  >
                    <option value="employee">Employee</option>
                    <option value="admin">Administrator</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E7E5DF] flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-3.5 py-1.5 text-xs text-[#737A83] font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#263C50] text-white text-xs font-semibold rounded-xl shadow-xs"
                >
                  Save Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fade-in">
          <div
            className="w-full max-w-md bg-white rounded-2xl shadow-dropdown border border-[#E7E5DF] overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-[#E7E5DF] flex items-center justify-between bg-[#F7F6F2]">
              <h3 className="font-display font-bold text-base text-[#263C50]">
                Edit Employee Details
              </h3>
              <button
                onClick={() => setEditingUser(null)}
                className="p-1 text-[#737A83] hover:text-[#252B33] rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#252B33] mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full px-3 py-2 bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl text-xs text-[#252B33] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252B33] mb-1">
                  Work Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl text-xs text-[#252B33] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252B33] mb-1">
                  Job Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl text-xs text-[#252B33] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#252B33] mb-1">
                    Department
                  </label>
                  <select
                    value={department}
                    onChange={e => setDepartment(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl text-xs text-[#252B33] outline-none"
                  >
                    <option value="Operations & Field">Operations & Field</option>
                    <option value="Sales & Estimating">Sales & Estimating</option>
                    <option value="Project Management">Project Management</option>
                    <option value="Safety & Compliance">Safety & Compliance</option>
                    <option value="Government Contracting">Government Contracting</option>
                    <option value="Executive Management">Executive Management</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#252B33] mb-1">
                    Platform Role
                  </label>
                  <select
                    value={role}
                    onChange={e => setRole(e.target.value as UserRole)}
                    className="w-full px-3 py-2 bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl text-xs text-[#252B33] outline-none"
                  >
                    <option value="employee">Employee</option>
                    <option value="admin">Administrator</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E7E5DF] flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="px-3.5 py-1.5 text-xs text-[#737A83] font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#263C50] text-white text-xs font-semibold rounded-xl shadow-xs"
                >
                  Update Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
