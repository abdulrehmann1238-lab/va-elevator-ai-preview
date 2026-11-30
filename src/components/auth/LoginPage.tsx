import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  Shield,
  User as UserIcon,
  ArrowRight,
  Sparkles,
  Building2,
  CheckCircle2,
  ArrowLeft,
} from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { login, navigate } = useApp();

  const [email, setEmail] = useState('admin@vaelevator.demo');
  const [password, setPassword] = useState('Demo123!');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password.trim()) {
      setError('Please enter both your work email and password.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const success = login(email, password);
      setIsLoading(false);
      if (!success) {
        setError('Invalid credentials. Use demo credentials shown below.');
      }
    }, 400);
  };

  const handleFillDemo = (type: 'admin' | 'employee') => {
    if (type === 'admin') {
      setEmail('admin@vaelevator.demo');
      setPassword('Demo123!');
    } else {
      setEmail('employee@vaelevator.demo');
      setPassword('Demo123!');
    }
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2] flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-dropdown border border-[#E7E5DF] overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[640px]">
        {/* Left Side: Brand Story & Elevator Visual */}
        <div className="lg:col-span-5 bg-[#263C50] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          {/* Subtle background elevator graphic effect */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#647F91]/20 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#B48C65]/10 rounded-full blur-2xl pointer-events-none -ml-20 -mb-20" />

          {/* Top Wordmark & Back Link */}
          <div>
            <button
              onClick={() => navigate('landing')}
              className="inline-flex items-center text-xs text-white/70 hover:text-white transition-colors mb-8 group"
            >
              <ArrowLeft className="w-3.5 h-3.5 mr-1 group-hover:-translate-x-1 transition-transform" />
              Back to Overview
            </button>

            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-white text-[#263C50] flex items-center justify-center font-display font-extrabold text-base shadow-sm">
                VA
              </div>
              <div>
                <span className="font-display font-bold text-xl tracking-tight text-white block">
                  VA ELEVATOR
                </span>
                <span className="text-[10px] uppercase font-semibold text-[#B48C65] tracking-widest block">
                  Intelligence
                </span>
              </div>
            </div>

            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight leading-snug mb-4">
              Internal Knowledge & Document Ecosystem
            </h2>

            <p className="text-sm text-white/80 leading-relaxed">
              Designed specifically for VA Elevator employees to access technical manuals, modernizing
              workflows, service rates, and automated proposal generation.
            </p>
          </div>

          {/* Middle Elevator Feature Highlights */}
          <div className="my-8 space-y-3.5">
            <div className="flex items-center space-x-3 text-xs text-white/90">
              <CheckCircle2 className="w-4 h-4 text-[#66866E] flex-shrink-0" />
              <span>ASME A17.1 & OSHA Safety Knowledge Base</span>
            </div>
            <div className="flex items-center space-x-3 text-xs text-white/90">
              <CheckCircle2 className="w-4 h-4 text-[#66866E] flex-shrink-0" />
              <span>Automated Proposal & SOW Generation Studio</span>
            </div>
            <div className="flex items-center space-x-3 text-xs text-white/90">
              <CheckCircle2 className="w-4 h-4 text-[#66866E] flex-shrink-0" />
              <span>Role-Based Operational Oversight & Auditing</span>
            </div>
          </div>

          {/* Bottom Badge */}
          <div className="pt-6 border-t border-white/10 flex items-center justify-between text-[11px] text-white/60">
            <span>VA Elevator Systems • Internal Portal</span>
            <span className="px-2 py-0.5 rounded bg-white/10 font-mono text-white/80">
              Demo Environment
            </span>
          </div>
        </div>

        {/* Right Side: Login Card */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between bg-white">
          <div className="max-w-md mx-auto w-full">
            <div className="mb-8">
              <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-[#F0EFEA] text-[11px] font-semibold text-[#263C50] mb-3">
                <Sparkles className="w-3 h-3 text-[#B48C65]" />
                <span>Enterprise Employee Sign-In</span>
              </div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#263C50] tracking-tight mb-2">
                Welcome Back.
              </h1>
              <p className="text-xs sm:text-sm text-[#737A83]">
                Sign in to access your company&apos;s intelligent knowledge workspace.
              </p>
            </div>

            {/* Error banner */}
            {error && (
              <div className="mb-5 p-3 rounded-xl bg-[#B96C65]/10 border border-[#B96C65]/20 text-[#B96C65] text-xs font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Work Email */}
              <div>
                <label className="block text-xs font-semibold text-[#252B33] mb-1.5">
                  Work Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#737A83] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    placeholder="name@vaelevator.demo"
                    className="w-full pl-10 pr-4 py-2.5 bg-[#F7F6F2] hover:bg-[#F0EFEA] focus:bg-white border border-[#E7E5DF] focus:border-[#263C50] rounded-xl text-sm text-[#252B33] outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-[#252B33]">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => alert('For this demonstration, use the demo credentials below: Demo123!')}
                    className="text-[11px] text-[#647F91] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#737A83] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 bg-[#F7F6F2] hover:bg-[#F0EFEA] focus:bg-white border border-[#E7E5DF] focus:border-[#263C50] rounded-xl text-sm text-[#252B33] outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="p-1 text-[#737A83] hover:text-[#252B33] absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember me */}
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center space-x-2 text-xs text-[#737A83] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={e => setRememberMe(e.target.checked)}
                    className="rounded border-[#E7E5DF] text-[#263C50] focus:ring-0"
                  />
                  <span>Remember this device</span>
                </label>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 rounded-xl bg-[#263C50] hover:bg-[#1C2E3E] text-white font-semibold text-sm shadow-subtle transition-all flex items-center justify-center space-x-2 disabled:opacity-70 cursor-pointer"
              >
                {isLoading ? (
                  <span>Verifying credentials...</span>
                ) : (
                  <>
                    <span>Sign In to VA Elevator Workspace</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Quick-Fill Demo Credentials (PRD Required) */}
            <div className="mt-8 pt-6 border-t border-[#E7E5DF]">
              <p className="text-[11px] font-semibold text-[#737A83] uppercase tracking-wider mb-3">
                Demo Accounts — Click to One-Tap Fill:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleFillDemo('admin')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    email === 'admin@vaelevator.demo'
                      ? 'bg-[#263C50]/5 border-[#263C50] text-[#263C50]'
                      : 'bg-[#F7F6F2] hover:bg-[#F0EFEA] border-[#E7E5DF] text-[#252B33]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-xs flex items-center">
                      <Shield className="w-3.5 h-3.5 mr-1 text-[#263C50]" />
                      Administrator
                    </span>
                    <span className="text-[10px] font-mono text-[#66866E] font-semibold">Ready</span>
                  </div>
                  <p className="text-[11px] text-[#737A83] truncate">admin@vaelevator.demo</p>
                  <p className="text-[10px] text-[#9DA4AD] mt-0.5">Password: Demo123!</p>
                </button>

                <button
                  type="button"
                  onClick={() => handleFillDemo('employee')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    email === 'employee@vaelevator.demo'
                      ? 'bg-[#263C50]/5 border-[#263C50] text-[#263C50]'
                      : 'bg-[#F7F6F2] hover:bg-[#F0EFEA] border-[#E7E5DF] text-[#252B33]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-xs flex items-center">
                      <UserIcon className="w-3.5 h-3.5 mr-1 text-[#647F91]" />
                      Standard Employee
                    </span>
                    <span className="text-[10px] font-mono text-[#66866E] font-semibold">Ready</span>
                  </div>
                  <p className="text-[11px] text-[#737A83] truncate">employee@vaelevator.demo</p>
                  <p className="text-[10px] text-[#9DA4AD] mt-0.5">Password: Demo123!</p>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center text-xs text-[#737A83]">
            Simulated frontend authentication • No live external credentials required
          </div>
        </div>
      </div>
    </div>
  );
};
