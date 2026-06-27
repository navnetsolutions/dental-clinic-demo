'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Heart, Key, Mail, AlertCircle } from 'lucide-react';
import api from '../../../utils/api';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // If already logged in, redirect directly
  useEffect(() => {
    const checkSession = async () => {
      try {
        await api.get('/auth/me');
        router.push('/admin/dashboard');
      } catch (err) {
        // Not logged in, stay here
      }
    };
    checkSession();
  }, [router]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!email || !password) {
      setError('Please enter both email and password.');
      setLoading(false);
      return;
    }

    try {
      await api.post('/auth/login', { email, password });
      router.push('/admin/dashboard');
    } catch (err) {
      setError(err.message || 'Invalid administrator credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4 py-12">
      {/* Background graphics */}
      <div className="absolute top-0 right-0 -z-10 translate-x-1/4 -translate-y-1/4 transform opacity-10">
        <div className="w-[500px] h-[500px] rounded-full bg-brand-teal blur-3xl" />
      </div>

      <div className="bg-slate-950 border border-slate-800/80 max-w-md w-full p-8 rounded-3xl shadow-2xl space-y-6 text-white relative">
        {/* Logo */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-teal text-white shadow-lg shadow-brand-teal/20 mb-2">
            <Heart className="w-7 h-7 fill-white" />
          </div>
          <h1 className="text-2xl font-black font-display uppercase tracking-tight">Krishna Dental</h1>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block">
            Enterprise CMS Portal
          </span>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          {error && (
            <div className="bg-red-950/40 text-red-400 p-3.5 rounded-xl text-xs flex items-center space-x-2 border border-red-900/50">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
              Admin Email *
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@krishnadental.com"
                required
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-brand-teal text-white"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
              Password *
            </label>
            <div className="relative">
              <Key className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-brand-teal text-white"
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-teal hover:bg-brand-deep text-white py-3.5 rounded-xl font-bold shadow-lg shadow-brand-teal/20 transition-all cursor-pointer flex items-center justify-center mt-6 disabled:opacity-50"
          >
            {loading ? 'Authenticating session...' : 'Sign In to Dashboard'}
          </button>
        </form>

        <div className="text-center text-[10px] text-slate-500 border-t border-slate-900 pt-4">
          🔐 Authorized clinic administrators access only. Logs IP.
        </div>
      </div>
    </div>
  );
}
