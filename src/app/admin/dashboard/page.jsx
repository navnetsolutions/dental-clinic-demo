'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Users, ClipboardList, CheckCircle2, Star, Calendar, ArrowRight, ShieldCheck, HeartPulse } from 'lucide-react';
import api from '../../../utils/api';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    totalLeads: 0,
    pendingLeads: 0,
    confirmedLeads: 0,
    treatmentsCount: 0,
  });
  const [recentLeads, setRecentLeads] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch appointments paginated list
        const leadsRes = await api.get('/appointments?limit=5');
        setRecentLeads(leadsRes.data.data);

        // Fetch treatments list count
        const treatRes = await api.get('/treatments');
        const treatCount = treatRes.data.count;

        // Fetch logs
        const logsRes = await api.get('/settings/logs?limit=5').catch(() => ({ data: { data: [] } }));
        setLogs(logsRes.data.data);

        // Run full stats calculations from current appointments
        const statsRes = await api.get('/appointments?limit=1000');
        const appointmentsList = statsRes.data.data;

        const total = statsRes.data.pagination.total || appointmentsList.length;
        const pending = appointmentsList.filter(app => app.status === 'Pending').length;
        const confirmed = appointmentsList.filter(app => app.status === 'Confirmed').length;

        setStats({
          totalLeads: total,
          pendingLeads: pending,
          confirmedLeads: confirmed,
          treatmentsCount: treatCount
        });
      } catch (err) {
        console.error('Failed to load dashboard metrics:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const metricCards = [
    {
      name: 'Total Leads',
      value: stats.totalLeads,
      icon: <Users className="w-6 h-6 text-blue-500" />,
      bg: 'bg-blue-500/10 border-blue-500/20'
    },
    {
      name: 'Pending Leads',
      value: stats.pendingLeads,
      icon: <ClipboardList className="w-6 h-6 text-amber-500" />,
      bg: 'bg-amber-500/10 border-amber-500/20'
    },
    {
      name: 'Confirmed Leads',
      value: stats.confirmedLeads,
      icon: <CheckCircle2 className="w-6 h-6 text-emerald-500" />,
      bg: 'bg-emerald-500/10 border-emerald-500/20'
    },
    {
      name: 'Active Treatments',
      value: stats.treatmentsCount,
      icon: <HeartPulse className="w-6 h-6 text-teal-500" />,
      bg: 'bg-teal-500/10 border-teal-500/20'
    }
  ];

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-black font-display text-white">Dashboard Summary</h1>
          <p className="text-xs text-slate-500">
            Real-time metric evaluations for appointments booking flow and lead registrations.
          </p>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metricCards.map((card, i) => (
          <div
            key={i}
            className={`border rounded-2xl p-5 flex items-center justify-between bg-slate-950 ${card.bg}`}
          >
            <div className="space-y-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                {card.name}
              </span>
              <span className="text-2xl font-extrabold text-white block font-display">
                {loading ? '...' : card.value}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
              {card.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Recent Leads Panel */}
        <div className="lg:col-span-8 bg-slate-950 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-900 pb-4">
            <h2 className="text-base font-bold text-white font-display">Recent Appointment Requests</h2>
            <Link
              href="/admin/leads"
              className="text-xs font-bold text-brand-teal hover:underline flex items-center space-x-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-[10px] text-slate-500 uppercase tracking-wider border-b border-slate-900">
                <tr>
                  <th className="pb-3 font-semibold">Patient Name</th>
                  <th className="pb-3 font-semibold">Phone</th>
                  <th className="pb-3 font-semibold">Treatment</th>
                  <th className="pb-3 font-semibold">Date & Slot</th>
                  <th className="pb-3 font-semibold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900/40">
                {loading ? (
                  <tr>
                    <td colSpan="5" className="py-4 text-center text-slate-500">Loading leads...</td>
                  </tr>
                ) : recentLeads.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="py-4 text-center text-slate-500">No leads recorded.</td>
                  </tr>
                ) : (
                  recentLeads.map((lead) => (
                    <tr key={lead._id} className="text-slate-300">
                      <td className="py-4 font-bold text-white">{lead.patientName}</td>
                      <td className="py-4">{lead.phone}</td>
                      <td className="py-4 text-slate-400">{lead.treatment?.name || 'General'}</td>
                      <td className="py-4 text-slate-400">
                        {new Date(lead.preferredDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} | {lead.preferredTimeSlot.split(' ')[0]}
                      </td>
                      <td className="py-4 text-right">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wide ${
                            lead.status === 'Confirmed'
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              : lead.status === 'Cancelled'
                              ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                              : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          }`}
                        >
                          {lead.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Audit Log Panel */}
        <div className="lg:col-span-4 bg-slate-950 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
          <div className="border-b border-slate-900 pb-4">
            <h2 className="text-base font-bold text-white font-display">System Activity Logs</h2>
          </div>

          <div className="space-y-4 text-xs">
            {loading ? (
              <span className="text-slate-500 block text-center">Loading logs...</span>
            ) : logs.length === 0 ? (
              <span className="text-slate-500 block text-center">No system logs registered.</span>
            ) : (
              logs.map((log) => (
                <div key={log._id} className="space-y-1 bg-slate-900/60 p-3 rounded-xl border border-slate-900">
                  <p className="text-slate-200 leading-normal font-medium">{log.action}</p>
                  <div className="flex items-center justify-between text-[9px] text-slate-500 pt-1">
                    <span className="font-semibold text-brand-teal">{log.user?.name || 'Admin'}</span>
                    <span>{new Date(log.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
