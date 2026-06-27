'use client';

import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, CheckCircle, AlertCircle, Save, PlusCircle, Trash, ListCollapse } from 'lucide-react';
import api from '../../../utils/api';

export default function AdminTreatmentsPage() {
  const [treatments, setTreatments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Modal editor states
  const [editorOpen, setEditorOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null); // null means "Create Mode"
  const [formData, setFormData] = useState({
    name: '',
    shortDescription: '',
    fullContent: '',
    estimatedPrice: '',
    duration: '',
    icon: 'tooth',
    coverImage: '',
    status: 'Draft',
    seo: { title: '', description: '', keywords: '', schemaMarkup: '' },
    faqs: []
  });
  const [faqInput, setFaqInput] = useState({ question: '', answer: '' });
  const [saveLoading, setSaveLoading] = useState(false);

  const fetchTreatments = async () => {
    setLoading(true);
    try {
      const res = await api.get('/treatments');
      setTreatments(res.data.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch treatments.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTreatments();
  }, []);

  const handleOpenCreate = () => {
    setSelectedId(null);
    setFormData({
      name: '',
      shortDescription: '',
      fullContent: '',
      estimatedPrice: 'On Consultation',
      duration: '45 Mins',
      icon: 'tooth',
      coverImage: '',
      status: 'Draft',
      seo: { title: '', description: '', keywords: '', schemaMarkup: '' },
      faqs: []
    });
    setEditorOpen(true);
  };

  const handleOpenEdit = (t) => {
    setSelectedId(t._id);
    setFormData({
      name: t.name,
      shortDescription: t.shortDescription,
      fullContent: t.fullContent,
      estimatedPrice: t.estimatedPrice || 'On Consultation',
      duration: t.duration || '45 Mins',
      icon: t.icon || 'tooth',
      coverImage: t.coverImage || '',
      status: t.status || 'Draft',
      seo: {
        title: t.seo?.title || '',
        description: t.seo?.description || '',
        keywords: t.seo?.keywords?.join(', ') || '',
        schemaMarkup: t.seo?.schemaMarkup || ''
      },
      faqs: t.faqs || []
    });
    setEditorOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this treatment?')) return;
    try {
      await api.delete(`/treatments/${id}`);
      setTreatments(treatments.filter(t => t._id !== id));
    } catch (err) {
      alert(err.message || 'Failed to delete treatment.');
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSeoChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      seo: { ...prev.seo, [name]: value }
    }));
  };

  const handleAddFaq = () => {
    if (!faqInput.question || !faqInput.answer) return;
    setFormData(prev => ({
      ...prev,
      faqs: [...prev.faqs, faqInput]
    }));
    setFaqInput({ question: '', answer: '' });
  };

  const handleRemoveFaq = (index) => {
    setFormData(prev => ({
      ...prev,
      faqs: prev.faqs.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaveLoading(true);
    setError('');

    // Format keywords string back into array
    const seoFormatted = {
      ...formData.seo,
      keywords: formData.seo.keywords ? formData.seo.keywords.split(',').map(k => k.trim()) : []
    };

    const payload = {
      ...formData,
      seo: seoFormatted
    };

    try {
      if (selectedId) {
        // Update Mode
        const res = await api.put(`/treatments/${selectedId}`, payload);
        setTreatments(treatments.map(t => t._id === selectedId ? res.data.data : t));
      } else {
        // Create Mode
        const res = await api.post('/treatments', payload);
        setTreatments([...treatments, res.data.data]);
      }
      setEditorOpen(false);
    } catch (err) {
      setError(err.message || 'Failed to save treatment.');
    } finally {
      setSaveLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-black font-display text-white">Treatments Directory</h1>
          <p className="text-xs text-slate-500">
            CRUD manager for services. Add descriptions, FAQs, prices, and configure custom schema tags.
          </p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="bg-brand-teal hover:bg-brand-deep text-white font-bold py-2.5 px-4 rounded-xl flex items-center space-x-2 text-xs cursor-pointer shadow-md shadow-brand-teal/10 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Treatment</span>
        </button>
      </div>

      {/* Grid List */}
      <div className="bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="text-[10px] text-slate-500 uppercase tracking-wider border-b border-slate-900 bg-slate-950">
              <tr>
                <th className="p-4 sm:p-5 font-semibold">Treatment Name</th>
                <th className="p-4 sm:p-5 font-semibold">URL Slug</th>
                <th className="p-4 sm:p-5 font-semibold">Cost Estimate</th>
                <th className="p-4 sm:p-5 font-semibold">Status</th>
                <th className="p-4 sm:p-5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/40">
              {loading ? (
                <tr>
                  <td colSpan="5" className="p-5 text-center text-slate-500">Loading catalog...</td>
                </tr>
              ) : treatments.length === 0 ? (
                <tr>
                  <td colSpan="5" className="p-5 text-center text-slate-500">No treatments registered.</td>
                </tr>
              ) : (
                treatments.map((t) => (
                  <tr key={t._id} className="text-slate-300 hover:bg-slate-900/30 transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-white flex items-center space-x-2">
                      <ListCollapse className="w-4 h-4 text-brand-teal shrink-0" />
                      <span>{t.name}</span>
                    </td>
                    <td className="p-4 sm:p-5 font-mono text-slate-500">/treatments/{t.slug}</td>
                    <td className="p-4 sm:p-5 text-slate-400 font-semibold">{t.estimatedPrice}</td>
                    <td className="p-4 sm:p-5">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wide ${
                          t.status === 'Published'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-slate-800 text-slate-400 border border-slate-700'
                        }`}
                      >
                        {t.status}
                      </span>
                    </td>
                    <td className="p-4 sm:p-5 text-right space-x-2">
                      <button
                        onClick={() => handleOpenEdit(t)}
                        className="bg-slate-900 hover:bg-slate-800 border border-slate-800 p-2 rounded-lg text-slate-400 hover:text-white transition-all cursor-pointer"
                        title="Edit treatment"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(t._id)}
                        className="bg-slate-900 hover:bg-red-950/20 border border-slate-800 hover:border-red-900/50 p-2 rounded-lg text-slate-400 hover:text-red-400 transition-all cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Treatment Editor Dialog Overlay */}
      {editorOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs" onClick={() => setEditorOpen(false)} />
          
          <div className="relative bg-slate-950 border border-slate-800 max-w-2xl w-full p-6 sm:p-8 rounded-3xl shadow-2xl z-10 space-y-6 overflow-y-auto max-h-[90vh]">
            
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-900">
              <h2 className="text-lg font-bold font-display text-white">
                {selectedId ? 'Edit Treatment details' : 'Add New Treatment'}
              </h2>
              <button onClick={() => setEditorOpen(false)} className="text-slate-500 hover:text-white cursor-pointer">✕</button>
            </div>

            {error && (
              <div className="bg-red-950/30 text-red-400 p-3 rounded-xl text-xs border border-red-900/50">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6 text-xs">
              
              {/* Basic Meta */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">Treatment Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    required
                    placeholder="e.g. Tooth Extraction"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">Publication Status *</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleFormChange}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none appearance-none cursor-pointer"
                  >
                    <option value="Draft">Draft</option>
                    <option value="Published">Published</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">Pricing Estimate</label>
                  <input
                    type="text"
                    name="estimatedPrice"
                    value={formData.estimatedPrice}
                    onChange={handleFormChange}
                    placeholder="e.g. ₹1,500 - ₹3,000"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">Duration</label>
                  <input
                    type="text"
                    name="duration"
                    value={formData.duration}
                    onChange={handleFormChange}
                    placeholder="e.g. 45 Mins"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Descriptions */}
              <div>
                <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">Short Summary *</label>
                <textarea
                  name="shortDescription"
                  value={formData.shortDescription}
                  onChange={handleFormChange}
                  rows="2"
                  required
                  placeholder="Enter short snippet text for main catalog grids..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">Full Procedure Guide *</label>
                <textarea
                  name="fullContent"
                  value={formData.fullContent}
                  onChange={handleFormChange}
                  rows="5"
                  required
                  placeholder="Write full detailed paragraphs. Use '### Subheader' to split sections."
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none"
                />
              </div>

              {/* SEO Fields */}
              <div className="border-t border-slate-900 pt-6 space-y-4">
                <h3 className="text-sm font-bold text-white font-display">SEO & Search Optimization</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">Meta Title</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.seo.title}
                      onChange={handleSeoChange}
                      placeholder="Title tag for search engine browser"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">Meta Keywords</label>
                    <input
                      type="text"
                      name="keywords"
                      value={formData.seo.keywords}
                      onChange={handleSeoChange}
                      placeholder="dental, implants, cost, patna"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">Meta Description</label>
                    <textarea
                      name="description"
                      value={formData.seo.description}
                      onChange={handleSeoChange}
                      rows="2"
                      placeholder="Snippet description shown in Google search results page..."
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Dynamic FAQ list */}
              <div className="border-t border-slate-900 pt-6 space-y-4">
                <h3 className="text-sm font-bold text-white font-display">Frequently Asked Questions ({formData.faqs.length})</h3>
                
                {formData.faqs.length > 0 && (
                  <div className="space-y-2 bg-slate-900/50 p-4 rounded-2xl border border-slate-900">
                    {formData.faqs.map((faq, index) => (
                      <div key={index} className="flex justify-between items-start gap-4 p-2 border-b border-slate-850 last:border-b-0">
                        <div className="space-y-0.5">
                          <span className="font-bold text-slate-200 block">Q: {faq.question}</span>
                          <span className="text-slate-400 block">A: {faq.answer}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveFaq(index)}
                          className="text-slate-500 hover:text-red-400 cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* FAQ inputs */}
                <div className="bg-slate-900 p-4 rounded-2xl border border-slate-900 grid grid-cols-1 gap-3">
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Question</label>
                    <input
                      type="text"
                      value={faqInput.question}
                      onChange={(e) => setFaqInput(p => ({ ...p, question: e.target.value }))}
                      placeholder="Ask question..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Answer</label>
                    <textarea
                      value={faqInput.answer}
                      onChange={(e) => setFaqInput(p => ({ ...p, answer: e.target.value }))}
                      placeholder="Answer..."
                      rows="2"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white focus:outline-none"
                    />
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleAddFaq}
                      className="bg-slate-800 hover:bg-slate-700 text-slate-200 py-1.5 px-4 rounded-xl font-bold flex items-center space-x-1 cursor-pointer"
                    >
                      <PlusCircle className="w-3.5 h-3.5" />
                      <span>Add FAQ Item</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Submit panel */}
              <div className="border-t border-slate-900 pt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="bg-slate-900 border border-slate-800 hover:border-slate-700 py-3 px-6 rounded-xl font-bold text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saveLoading}
                  className="bg-brand-teal hover:bg-brand-deep text-white py-3 px-8 rounded-xl font-bold flex items-center space-x-2 cursor-pointer shadow-lg shadow-brand-teal/10"
                >
                  <Save className="w-4.5 h-4.5" />
                  <span>{saveLoading ? 'Saving...' : 'Save Treatment'}</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
