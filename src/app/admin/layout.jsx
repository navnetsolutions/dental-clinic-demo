'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { LayoutDashboard, Users, FileText, Settings, LogOut, ShieldCheck, ListCollapse, Menu, Heart } from 'lucide-react';
import api from '../../utils/api';

export default function AdminLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mobileSidebar, setMobileSidebar] = useState(false);

  useEffect(() => {
    // Skip verification check if we are on the login page
    if (pathname === '/admin/login') {
      setLoading(false);
      return;
    }

    const checkAuth = async () => {
      try {
        const res = await api.get('/auth/me');
        setAdmin(res.data.data);
      } catch (err) {
        console.warn('Session expired or unauthorized, redirecting to admin login:', err.message);
        router.push('/admin/login');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [pathname, router]);

  const handleLogout = async () => {
    try {
      await api.get('/auth/logout');
      router.push('/admin/login');
    } catch (err) {
      console.error('Logout failed:', err.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-400">
        <div className="text-center space-y-4">
          <svg className="animate-spin h-8 w-8 text-brand-teal mx-auto" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span className="block text-xs font-semibold uppercase tracking-widest text-slate-500">
            Authorizing session details...
          </span>
        </div>
      </div>
    );
  }

  // If on login, do not wrap in sidebar layout
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  const sidebarLinks = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { name: 'Leads (Appointments)', path: '/admin/leads', icon: <Users className="w-5 h-5" /> },
    { name: 'Treatments CRUD', path: '/admin/treatments', icon: <ListCollapse className="w-5 h-5" /> },
    { name: 'Blogs CMS', path: '/admin/blogs', icon: <FileText className="w-5 h-5" /> },
    { name: 'Global Settings', path: '/admin/settings', icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col md:flex-row">
      
      {/* Mobile Top Navbar */}
      <div className="md:hidden bg-slate-950 border-b border-slate-800 p-4 flex items-center justify-between z-30">
        <Link href="/admin/dashboard" className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-brand-teal flex items-center justify-center text-white">
            <Heart className="w-5 h-5 fill-white" />
          </div>
          <span className="font-extrabold text-sm tracking-tight text-white font-display">
            KD ADMIN
          </span>
        </Link>
        <button onClick={() => setMobileSidebar(!mobileSidebar)} className="text-slate-400">
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Sidebar Nav (Desktop & Mobile drawer toggle) */}
      <aside
        className={`w-64 bg-slate-950 border-r border-slate-800 flex flex-col justify-between shrink-0 p-6 z-20 transition-transform duration-300 md:translate-x-0 ${
          mobileSidebar ? 'fixed inset-y-0 left-0 translate-x-0' : 'hidden md:flex'
        }`}
      >
        <div className="space-y-8">
          
          {/* Brand header */}
          <div className="flex items-center space-x-2">
            <div className="w-9 h-9 rounded-xl bg-brand-teal flex items-center justify-center text-white">
              <Heart className="w-5.5 h-5.5 fill-white" />
            </div>
            <div>
              <span className="text-sm font-black tracking-tight text-white font-display block leading-none">
                KRISHNA DENTAL
              </span>
              <span className="text-[10px] text-teal-400 font-semibold uppercase tracking-widest block mt-0.5 font-sans">
                Management Panel
              </span>
            </div>
          </div>

          {/* Links menu */}
          <nav className="flex flex-col space-y-2">
            {sidebarLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.name}
                  href={link.path}
                  onClick={() => setMobileSidebar(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-brand-teal text-white shadow-md shadow-brand-teal/10'
                      : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  {link.icon}
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer profile & Signout */}
        <div className="pt-6 border-t border-slate-900 space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-sm font-bold text-white uppercase">
              {admin?.name?.charAt(0) || 'A'}
            </div>
            <div className="min-w-0">
              <span className="block text-xs font-bold text-white truncate">{admin?.name || 'Admin'}</span>
              <span className="block text-[10px] text-teal-400 font-semibold tracking-wider uppercase">
                {admin?.role || 'SuperAdmin'}
              </span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full bg-slate-900 hover:bg-slate-800/80 text-slate-400 hover:text-red-400 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center justify-center space-x-2 border border-slate-800 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow p-6 sm:p-10 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>

    </div>
  );
}
