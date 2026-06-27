'use client';

import Link from 'next/link';
import { ShieldAlert, Home, ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 text-center">
      <div className="bg-white border border-slate-100 max-w-md w-full p-8 rounded-3xl shadow-xl space-y-6">
        
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-50 text-amber-500 border border-amber-100 shadow-sm">
          <ShieldAlert className="w-9 h-9" />
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-black text-slate-900 font-display">Page Not Found</h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            The page you are looking for has been relocated or doesn’t exist. Check the URL path or click below to return.
          </p>
        </div>

        <div className="pt-2 flex flex-col space-y-3">
          <Link
            href="/"
            className="w-full bg-brand-teal hover:bg-brand-deep text-white py-3 rounded-xl font-bold shadow-lg shadow-brand-teal/20 transition-all flex items-center justify-center space-x-2"
          >
            <Home className="w-4.5 h-4.5" />
            <span>Go to Homepage</span>
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-xl font-bold transition-all flex items-center justify-center space-x-2 cursor-pointer"
          >
            <ArrowLeft className="w-4.5 h-4.5" />
            <span>Go Back</span>
          </button>
        </div>

      </div>
    </div>
  );
}
