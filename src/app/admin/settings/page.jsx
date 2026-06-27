'use client';

import { useState, useEffect } from 'react';
import { Settings, Mail, RefreshCw, CheckCircle, AlertCircle, Save, MessageSquareCode } from 'lucide-react';
import api from '../../../utils/api';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saveLoading, setSaveLoading] = useState(false);
  const [syncLoading, setSyncLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  const fetchSettings = async () => {
    try {
      const res = await api.get('/settings');
      setSettings(res.data.data);
    } catch (err) {
      console.error('Failed to load settings:', err.message);
      setMessage({ text: 'Failed to retrieve configurations.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleChange = (section, field, value) => {
    setSettings((prev) => {
      if (section) {
        return {
          ...prev,
          [section]: {
            ...prev[section],
            [field]: value
          }
        };
      }
      return {
        ...prev,
        [field]: value
      };
    });
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSaveLoading(true);
    setMessage({ text: '', type: '' });
    try {
      const res = await api.put('/settings', settings);
      setSettings(res.data.data);
      setMessage({ text: 'System settings saved successfully.', type: 'success' });
    } catch (err) {
      setMessage({ text: err.message || 'Failed to save configurations.', type: 'error' });
    } finally {
      setSaveLoading(false);
    }
  };

  const handleSyncGoogleReviews = async () => {
    setSyncLoading(true);
    setMessage({ text: '', type: '' });
    try {
      const res = await api.post('/testimonials/sync');
      setMessage({ text: res.data.message || 'Reviews synced successfully.', type: 'success' });
    } catch (err) {
      setMessage({ text: err.message || 'Sync failed.', type: 'error' });
    } finally {
      setSyncLoading(false);
    }
  };

  if (loading || !settings) {
    return <div className="text-slate-500 text-center py-10">Retrieving system settings...</div>;
  }

  return (
    <div className="space-y-8 pb-10">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-black font-display text-white">Global CMS Settings</h1>
          <p className="text-xs text-slate-500">
            Configure GMB synchronization, SMTP email dispatchers, and clinical templates.
          </p>
        </div>
      </div>

      {message.text && (
        <div
          className={`p-4 rounded-xl text-xs flex items-center space-x-2 border ${
            message.type === 'success'
              ? 'bg-emerald-950/30 text-emerald-400 border-emerald-900/50'
              : 'bg-red-950/30 text-red-400 border-red-900/50'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      {/* Main Settings Form */}
      <form onSubmit={handleSaveSettings} className="space-y-8">
        
        {/* 1. Clinic General Details */}
        <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <h2 className="text-base font-bold text-white font-display border-b border-slate-900 pb-4">
            Clinic Contact Credentials
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">Clinic Name</label>
              <input
                type="text"
                value={settings.clinicName || ''}
                onChange={(e) => handleChange(null, 'clinicName', e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">Alerts Email Address</label>
              <input
                type="email"
                value={settings.email || ''}
                onChange={(e) => handleChange(null, 'email', e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">Phone Number</label>
              <input
                type="text"
                value={settings.phone || ''}
                onChange={(e) => handleChange(null, 'phone', e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">WhatsApp Mobile No.</label>
              <input
                type="text"
                value={settings.whatsappNumber || ''}
                onChange={(e) => handleChange(null, 'whatsappNumber', e.target.value)}
                placeholder="e.g. 918210508110"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">Clinic Address</label>
              <textarea
                value={settings.address || ''}
                onChange={(e) => handleChange(null, 'address', e.target.value)}
                rows="2"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* 2. GMB Reviews Sync Badge */}
        <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 max-w-lg">
            <h2 className="text-base font-bold text-white font-display">GMB Place Reviews Synchronization</h2>
            <p className="text-slate-500 text-xs leading-normal">
              Sync reviews for **Krishna Dental (Patna)** using unique Place IDs to prevent duplication, import them as approved, and update local testimonial sliders automatically.
            </p>
          </div>
          <button
            type="button"
            disabled={syncLoading}
            onClick={handleSyncGoogleReviews}
            className="bg-brand-teal hover:bg-brand-deep text-white font-bold py-3.5 px-6 rounded-xl flex items-center space-x-2 cursor-pointer disabled:opacity-50 shrink-0 text-xs"
          >
            <RefreshCw className={`w-4 h-4 ${syncLoading ? 'animate-spin' : ''}`} />
            <span>{syncLoading ? 'Syncing...' : 'Sync Reviews Now'}</span>
          </button>
        </div>

        {/* 3. SMTP Mail Configurations */}
        <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <h2 className="text-base font-bold text-white font-display border-b border-slate-900 pb-4">
            SMTP NodeMailer Credentials
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="sm:col-span-2">
              <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">SMTP Host Server</label>
              <input
                type="text"
                value={settings.smtp?.host || ''}
                onChange={(e) => handleChange('smtp', 'host', e.target.value)}
                placeholder="smtp.ethereal.email"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">Port</label>
              <input
                type="number"
                value={settings.smtp?.port || 587}
                onChange={(e) => handleChange('smtp', 'port', parseInt(e.target.value, 10))}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">SMTP Username</label>
              <input
                type="text"
                value={settings.smtp?.user || ''}
                onChange={(e) => handleChange('smtp', 'user', e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">Password</label>
              <input
                type="password"
                value={settings.smtp?.pass || ''}
                onChange={(e) => handleChange('smtp', 'pass', e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* 4. Email template editors */}
        <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <h2 className="text-base font-bold text-white font-display border-b border-slate-900 pb-4">
            SMTP HTML Template Editor
          </h2>
          <div className="space-y-4 text-xs">
            <div className="bg-slate-900 p-3.5 rounded-xl text-slate-500 border border-slate-850 leading-relaxed mb-2">
              💡 **Interpolation variables:** You can use token brackets like {"{{patientName}}"}, {"{{phone}}"}, {"{{treatment}}"}, {"{{preferredDate}}"}, {"{{preferredTimeSlot}}"} to auto-insert booking metrics in notification pings.
            </div>
            
            <div>
              <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">
                Admin Notification Alert HTML
              </label>
              <textarea
                value={settings.emailTemplates?.appointmentAdminNotification || ''}
                onChange={(e) => handleChange('emailTemplates', 'appointmentAdminNotification', e.target.value)}
                rows="4"
                className="w-full bg-slate-900 border border-slate-850 font-mono text-[11px] rounded-xl py-3 px-4 text-teal-400 focus:outline-none leading-relaxed"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">
                Patient Auto-Reply HTML
              </label>
              <textarea
                value={settings.emailTemplates?.appointmentClientAutoReply || ''}
                onChange={(e) => handleChange('emailTemplates', 'appointmentClientAutoReply', e.target.value)}
                rows="4"
                className="w-full bg-slate-900 border border-slate-850 font-mono text-[11px] rounded-xl py-3 px-4 text-teal-400 focus:outline-none leading-relaxed"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={saveLoading}
            className="bg-teal-600 hover:bg-teal-500 text-white font-extrabold py-4 px-10 rounded-xl flex items-center space-x-2 shadow-lg shadow-teal-600/20 cursor-pointer disabled:opacity-50 text-sm"
          >
            <Save className="w-5 h-5" />
            <span>{saveLoading ? 'Saving Configurations...' : 'Save All Settings'}</span>
          </button>
        </div>

      </form>
      
    </div>
  );
}
