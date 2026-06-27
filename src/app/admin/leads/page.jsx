'use client';

import { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, Check, X, ShieldAlert, FileEdit, Trash2, Eye, Calendar } from 'lucide-react';
import api from '../../../utils/api';

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Selected Lead for Drawer detail edit
  const [selectedLead, setSelectedLead] = useState(null);
  const [editStatus, setEditStatus] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [saveLoading, setSaveLoading] = useState(false);
  const [leadError, setLeadError] = useState('');

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await api.get('/appointments', {
        params: {
          page,
          limit: 10,
          search,
          status: statusFilter,
        }
      });
      setLeads(res.data.data);
      setTotalPages(res.data.pagination.totalPages || 1);
    } catch (err) {
      console.error('Failed to load leads list:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, [page, statusFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchLeads();
  };

  const handleSelectLead = (lead) => {
    setSelectedLead(lead);
    setEditStatus(lead.status);
    setEditNotes(lead.adminNotes || '');
    setLeadError('');
  };

  const handleSaveLeadChanges = async () => {
    setSaveLoading(true);
    setLeadError('');
    try {
      const res = await api.put(`/appointments/${selectedLead._id}`, {
        status: editStatus,
        adminNotes: editNotes
      });
      
      // Update leads list in place
      setLeads(leads.map(l => l._id === selectedLead._id ? res.data.data : l));
      setSelectedLead(null);
    } catch (err) {
      setLeadError(err.message || 'Failed to save changes.');
    } finally {
      setSaveLoading(false);
    }
  };

  const handleDeleteLead = async (id) => {
    if (!window.confirm('WARNING: Are you sure you want to permanently delete this lead? This action is only permitted for SuperAdmins.')) return;
    try {
      await api.delete(`/appointments/${id}`);
      setLeads(leads.filter(l => l._id !== id));
      setSelectedLead(null);
    } catch (err) {
      alert(err.message || 'Failed to delete lead. Check your user permissions.');
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-800 pb-5 gap-4">
        <div>
          <h1 className="text-2xl font-black font-display text-white">Appointment Leads</h1>
          <p className="text-xs text-slate-500">
            View, track, and update appointment booking details and confirm slots for patients.
          </p>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-slate-950 border border-slate-850 p-5 rounded-2xl flex flex-col sm:flex-row gap-4 items-center justify-between shadow-lg">
        
        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search by name or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-xs focus:outline-none focus:border-brand-teal text-white"
          />
          <button type="submit" className="hidden" />
        </form>

        {/* Status Filter */}
        <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
          <SlidersHorizontal className="w-4 h-4 text-slate-500 shrink-0" />
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="bg-slate-900 border border-slate-800 rounded-xl py-2.5 px-4 text-xs text-slate-300 focus:outline-none focus:border-brand-teal appearance-none cursor-pointer min-w-[140px]"
          >
            <option value="">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

      </div>

      {/* Leads Table */}
      <div className="bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="text-[10px] text-slate-500 uppercase tracking-wider border-b border-slate-900 bg-slate-950">
              <tr>
                <th className="p-4 sm:p-5 font-semibold">Patient Name</th>
                <th className="p-4 sm:p-5 font-semibold">Phone</th>
                <th className="p-4 sm:p-5 font-semibold">Required Treatment</th>
                <th className="p-4 sm:p-5 font-semibold">Date & Slot</th>
                <th className="p-4 sm:p-5 font-semibold">Status</th>
                <th className="p-4 sm:p-5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/60">
              {loading ? (
                <tr>
                  <td colSpan="6" className="p-5 text-center text-slate-500">Retrieving leads...</td>
                </tr>
              ) : leads.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-5 text-center text-slate-500">No leads match the query.</td>
                </tr>
              ) : (
                leads.map((lead) => (
                  <tr key={lead._id} className="text-slate-300 hover:bg-slate-900/30 transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-white">{lead.patientName}</td>
                    <td className="p-4 sm:p-5">{lead.phone}</td>
                    <td className="p-4 sm:p-5 text-slate-400 font-semibold">
                      {lead.treatment?.name || 'General Care'}
                    </td>
                    <td className="p-4 sm:p-5 text-slate-400">
                      {new Date(lead.preferredDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} <br />
                      <span className="text-[10px] text-slate-500">{lead.preferredTimeSlot}</span>
                    </td>
                    <td className="p-4 sm:p-5">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wide ${
                          lead.status === 'Confirmed'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : lead.status === 'Cancelled'
                            ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                            : lead.status === 'Completed'
                            ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                            : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        }`}
                      >
                        {lead.status}
                      </span>
                    </td>
                    <td className="p-4 sm:p-5 text-right space-x-2">
                      <button
                        onClick={() => handleSelectLead(lead)}
                        className="bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 p-2 rounded-lg text-slate-400 hover:text-white transition-all cursor-pointer"
                        title="Edit status"
                      >
                        <FileEdit className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="bg-slate-950 border-t border-slate-900 p-4 flex items-center justify-between text-xs text-slate-500">
            <span>Page {page} of {totalPages}</span>
            <div className="flex space-x-2">
              <button
                disabled={page <= 1}
                onClick={() => setPage(p => Math.max(1, p - 1))}
                className="bg-slate-900 border border-slate-800 hover:border-slate-700 py-1.5 px-3 rounded-lg hover:text-white disabled:opacity-30 cursor-pointer"
              >
                Previous
              </button>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                className="bg-slate-900 border border-slate-800 hover:border-slate-700 py-1.5 px-3 rounded-lg hover:text-white disabled:opacity-30 cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Edit Drawer Modal */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-end p-4">
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs" onClick={() => setSelectedLead(null)} />
          
          <div className="relative bg-slate-950 border-l border-slate-800 max-w-md w-full h-screen p-6 sm:p-8 shadow-2xl z-10 flex flex-col justify-between overflow-y-auto">
            
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-900">
                <h2 className="text-lg font-bold font-display text-white">Edit Lead Status</h2>
                <button onClick={() => setSelectedLead(null)} className="text-slate-500 hover:text-white cursor-pointer">✕</button>
              </div>

              {leadError && (
                <div className="bg-red-950/30 text-red-400 p-3 rounded-xl text-xs border border-red-900/50">
                  {leadError}
                </div>
              )}

              {/* Patient Snapshot */}
              <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-900 text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Patient:</span>
                  <span className="font-bold text-white">{selectedLead.patientName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Phone:</span>
                  <span className="text-white font-mono">{selectedLead.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Email:</span>
                  <span className="text-white">{selectedLead.email || 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Treatment:</span>
                  <span className="text-brand-teal font-semibold">{selectedLead.treatment?.name || 'General'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Preferred Slot:</span>
                  <span className="text-white">
                    {new Date(selectedLead.preferredDate).toLocaleDateString('en-IN')} | {selectedLead.preferredTimeSlot}
                  </span>
                </div>
                {selectedLead.notes && (
                  <div className="pt-2 border-t border-slate-850/60 mt-1">
                    <span className="text-slate-500 block mb-1">Patient Comments:</span>
                    <p className="text-slate-400 leading-relaxed bg-slate-950 p-2 rounded-lg">{selectedLead.notes}</p>
                  </div>
                )}
              </div>

              {/* Status Edit Select */}
              <div className="space-y-2">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Lead Status *
                </label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-brand-teal appearance-none cursor-pointer"
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              {/* Admin notes */}
              <div className="space-y-2">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Receptionist Notes
                </label>
                <textarea
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  rows="4"
                  placeholder="Record call responses, dentist assignment, or patient requests..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-brand-teal"
                />
              </div>

            </div>

            {/* Actions */}
            <div className="border-t border-slate-900 pt-6 space-y-3">
              <button
                onClick={handleSaveLeadChanges}
                disabled={saveLoading}
                className="w-full bg-brand-teal hover:bg-brand-deep text-white py-3.5 rounded-xl font-bold transition-all flex items-center justify-center cursor-pointer disabled:opacity-50 text-xs"
              >
                {saveLoading ? 'Saving...' : 'Save Status Changes'}
              </button>
              
              <button
                onClick={() => handleDeleteLead(selectedLead._id)}
                className="w-full bg-slate-900 hover:bg-red-950/20 hover:text-red-400 text-slate-400 py-3.5 rounded-xl font-bold transition-all border border-slate-800 hover:border-red-900/50 flex items-center justify-center space-x-2 cursor-pointer text-xs"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete Lead Record</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
