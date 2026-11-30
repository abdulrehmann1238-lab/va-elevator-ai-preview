import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import {
  Settings as SettingsIcon,
  User,
  Shield,
  Bell,
  HardDrive,
  Check,
  Building2,
  Lock,
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { currentUser, showToast } = useApp();

  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [department, setDepartment] = useState(currentUser.department);
  const [theme, setTheme] = useState('Warm Neutral (Default)');
  const [docFormat, setDocFormat] = useState('docx');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [indexingNotifs, setIndexingNotifs] = useState(true);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    currentUser.name = name;
    currentUser.email = email;
    currentUser.department = department;
    showToast('Profile preferences updated.');
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Password simulated update: Demo password remains active.');
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in font-sans max-w-4xl">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-[#E7E5DF] shadow-subtle space-y-1">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-[#263C50]" />
          <span className="text-xs font-semibold text-[#647F91] uppercase tracking-wider">
            Workspace Configuration
          </span>
        </div>
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#263C50]">
          Settings & Preferences
        </h1>
        <p className="text-sm text-[#737A83]">
          Manage your account profile, notification settings, and document generation defaults.
        </p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-2xl border border-[#E7E5DF] p-6 shadow-xs space-y-5">
        <div className="flex items-center space-x-3 pb-3 border-b border-[#E7E5DF]">
          <div className="w-12 h-12 rounded-full bg-[#263C50] text-white flex items-center justify-center font-bold text-base">
            {currentUser.name.charAt(0)}
          </div>
          <div>
            <h3 className="font-display font-bold text-base text-[#263C50]">
              {currentUser.name}
            </h3>
            <p className="text-xs text-[#737A83]">
              Role: <span className="font-semibold capitalize text-[#263C50]">{currentUser.role}</span> • {currentUser.title}
            </p>
          </div>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#252B33] mb-1">
                Display Name
              </label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full px-3.5 py-2 bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl text-xs text-[#252B33] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#252B33] mb-1">
                Work Email
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-3.5 py-2 bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl text-xs text-[#252B33] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#252B33] mb-1">
              Operational Department
            </label>
            <input
              type="text"
              value={department}
              onChange={e => setDepartment(e.target.value)}
              className="w-full px-3.5 py-2 bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl text-xs text-[#252B33] outline-none"
            />
          </div>

          <button
            type="submit"
            className="px-4 py-2 bg-[#263C50] text-white text-xs font-semibold rounded-xl shadow-xs hover:bg-[#1C2E3E] transition-colors"
          >
            Save Profile
          </button>
        </form>
      </div>

      {/* Preferences Card */}
      <div className="bg-white rounded-2xl border border-[#E7E5DF] p-6 shadow-xs space-y-4">
        <h3 className="font-display font-bold text-base text-[#263C50] pb-2 border-b border-[#E7E5DF]">
          Interface & Document Preferences
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#252B33] mb-1">
              Color Palette
            </label>
            <select
              value={theme}
              onChange={e => setTheme(e.target.value)}
              className="w-full px-3.5 py-2 bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl text-xs text-[#252B33] outline-none font-medium"
            >
              <option value="Warm Neutral (Default)">Warm Neutral (#F7F6F2 & Navy #263C50)</option>
              <option value="High Contrast">High Contrast Enterprise</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#252B33] mb-1">
              Default Export Format
            </label>
            <select
              value={docFormat}
              onChange={e => setDocFormat(e.target.value)}
              className="w-full px-3.5 py-2 bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl text-xs text-[#252B33] outline-none font-medium"
            >
              <option value="docx">Microsoft Word (.docx)</option>
              <option value="pdf">Adobe PDF (.pdf)</option>
            </select>
          </div>
        </div>

        <div className="space-y-2 pt-2">
          <label className="flex items-center space-x-2 text-xs text-[#252B33] cursor-pointer">
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={e => setEmailAlerts(e.target.checked)}
              className="rounded border-[#E7E5DF] text-[#263C50]"
            />
            <span>Receive notification when new safety compliance directives are indexed</span>
          </label>
          <label className="flex items-center space-x-2 text-xs text-[#252B33] cursor-pointer">
            <input
              type="checkbox"
              checked={indexingNotifs}
              onChange={e => setIndexingNotifs(e.target.checked)}
              className="rounded border-[#E7E5DF] text-[#263C50]"
            />
            <span>Alert upon completion of simulated document re-indexing</span>
          </label>
        </div>
      </div>

      {/* Security Credentials Simulation */}
      <div className="bg-white rounded-2xl border border-[#E7E5DF] p-6 shadow-xs space-y-4">
        <h3 className="font-display font-bold text-base text-[#263C50] pb-2 border-b border-[#E7E5DF]">
          Security & Password
        </h3>

        <form onSubmit={handlePasswordChange} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#252B33] mb-1">
                Current Password
              </label>
              <input
                type="password"
                defaultValue="Demo123!"
                className="w-full px-3.5 py-2 bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl text-xs text-[#252B33] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#252B33] mb-1">
                New Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-3.5 py-2 bg-[#F7F6F2] border border-[#E7E5DF] rounded-xl text-xs text-[#252B33] outline-none"
              />
            </div>
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-[#F0EFEA] hover:bg-[#E7E5DF] text-[#263C50] text-xs font-semibold rounded-xl transition-colors"
          >
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
};
