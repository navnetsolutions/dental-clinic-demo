'use client';

import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, FileText, ArrowRight } from 'lucide-react';
import api from '../../../utils/api';

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Modal editor states
  const [editorOpen, setEditorOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null); // null means "Create Mode"
  const [formData, setFormData] = useState({
    title: '',
    summary: '',
    content: '',
    coverImage: '',
    tags: '',
    status: 'Draft',
    seo: { title: '', description: '' }
  });
  const [saveLoading, setSaveLoading] = useState(false);

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const res = await api.get('/blogs');
      setBlogs(res.data.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch blogs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleOpenCreate = () => {
    setSelectedId(null);
    setFormData({
      title: '',
      summary: '',
      content: '',
      coverImage: '',
      tags: 'Oral Health, Dental Care',
      status: 'Draft',
      seo: { title: '', description: '' }
    });
    setEditorOpen(true);
  };

  const handleOpenEdit = (b) => {
    setSelectedId(b._id);
    setFormData({
      title: b.title,
      summary: b.summary,
      content: b.content,
      coverImage: b.coverImage || '',
      tags: b.tags?.join(', ') || '',
      status: b.status || 'Draft',
      seo: {
        title: b.seo?.title || '',
        description: b.seo?.description || ''
      }
    });
    setEditorOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog post?')) return;
    try {
      await api.delete(`/blogs/${id}`);
      setBlogs(blogs.filter(b => b._id !== id));
    } catch (err) {
      alert(err.message || 'Failed to delete blog.');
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaveLoading(true);
    setError('');

    const payload = {
      ...formData,
      tags: formData.tags ? formData.tags.split(',').map(t => t.trim()) : [],
    };

    try {
      if (selectedId) {
        // Update Mode
        const res = await api.put(`/blogs/${selectedId}`, payload);
        setBlogs(blogs.map(b => b._id === selectedId ? res.data.data : b));
      } else {
        // Create Mode
        const res = await api.post('/blogs', payload);
        setBlogs([...blogs, res.data.data]);
      }
      setEditorOpen(false);
    } catch (err) {
      setError(err.message || 'Failed to save blog.');
    } finally {
      setSaveLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-black font-display text-white">Dental Blogs Editor</h1>
          <p className="text-xs text-slate-500">
            CRUD manager for educational blogs. Publish reviews, preventative guidelines, and tips for patients.
          </p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="bg-brand-teal hover:bg-brand-deep text-white font-bold py-2.5 px-4 rounded-xl flex items-center space-x-2 text-xs cursor-pointer shadow-md shadow-brand-teal/10 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Write Blog Post</span>
        </button>
      </div>

      {/* List */}
      <div className="bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="text-[10px] text-slate-500 uppercase tracking-wider border-b border-slate-900 bg-slate-950">
              <tr>
                <th className="p-4 sm:p-5 font-semibold">Article Title</th>
                <th className="p-4 sm:p-5 font-semibold">Author</th>
                <th className="p-4 sm:p-5 font-semibold">Date Published</th>
                <th className="p-4 sm:p-5 font-semibold">Status</th>
                <th className="p-4 sm:p-5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/40">
              {loading ? (
                <tr>
                  <td colSpan="5" className="p-5 text-center text-slate-500">Loading articles...</td>
                </tr>
              ) : blogs.length === 0 ? (
                <tr>
                  <td colSpan="5" className="p-5 text-center text-slate-500">No blog posts found.</td>
                </tr>
              ) : (
                blogs.map((b) => (
                  <tr key={b._id} className="text-slate-300 hover:bg-slate-900/30 transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-white flex items-center space-x-2">
                      <FileText className="w-4 h-4 text-brand-teal shrink-0" />
                      <span>{b.title}</span>
                    </td>
                    <td className="p-4 sm:p-5 text-slate-400">{b.author?.name || 'Dr. Rahul Kumar'}</td>
                    <td className="p-4 sm:p-5 text-slate-500">
                      {b.publishedAt 
                        ? new Date(b.publishedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
                        : 'Draft state'
                      }
                    </td>
                    <td className="p-4 sm:p-5">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wide ${
                          b.status === 'Published'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-slate-800 text-slate-400 border border-slate-700'
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="p-4 sm:p-5 text-right space-x-2">
                      <button
                        onClick={() => handleOpenEdit(b)}
                        className="bg-slate-900 hover:bg-slate-800 border border-slate-800 p-2 rounded-lg text-slate-400 hover:text-white transition-all cursor-pointer"
                        title="Edit post"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(b._id)}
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

      {/* Editor Modal */}
      {editorOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs" onClick={() => setEditorOpen(false)} />
          
          <div className="relative bg-slate-950 border border-slate-800 max-w-2xl w-full p-6 sm:p-8 rounded-3xl shadow-2xl z-10 space-y-6 overflow-y-auto max-h-[90vh]">
            
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-900">
              <h2 className="text-lg font-bold font-display text-white">
                {selectedId ? 'Edit Blog Post' : 'Write New Blog Article'}
              </h2>
              <button onClick={() => setEditorOpen(false)} className="text-slate-500 hover:text-white cursor-pointer">✕</button>
            </div>

            {error && (
              <div className="bg-red-950/30 text-red-400 p-3 rounded-xl text-xs border border-red-900/50">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6 text-xs">
              
              {/* Title & Status */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">Article Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleFormChange}
                    required
                    placeholder="e.g. 5 Tips to prevent cavity decay"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">Status *</label>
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
              </div>

              {/* Tags & cover image */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">Tags (Comma-separated)</label>
                  <input
                    type="text"
                    name="tags"
                    value={formData.tags}
                    onChange={handleFormChange}
                    placeholder="e.g. Tooth Hygiene, Prevention"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">Cover Image Cloudinary URL</label>
                  <input
                    type="text"
                    name="coverImage"
                    value={formData.coverImage}
                    onChange={handleFormChange}
                    placeholder="https://res.cloudinary.com/..."
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Summary */}
              <div>
                <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">Short Summary *</label>
                <textarea
                  name="summary"
                  value={formData.summary}
                  onChange={handleFormChange}
                  rows="2"
                  required
                  placeholder="Provide a 2-sentence summary snippet for listing pages..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none"
                />
              </div>

              {/* Content */}
              <div>
                <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">Blog Markdown Content *</label>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleFormChange}
                  rows="6"
                  required
                  placeholder="Write full article body. Use '## Header' for main headings and '-' for bullets."
                  className="w-full bg-slate-900 border border-slate-850 font-mono text-[11px] rounded-xl py-3 px-4 text-white focus:outline-none leading-relaxed"
                />
              </div>

              {/* SEO Block */}
              <div className="border-t border-slate-900 pt-6 space-y-4">
                <h3 className="text-sm font-bold text-white font-display">Meta SEO settings</h3>
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">SEO Title Tag</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.seo.title}
                      onChange={handleSeoChange}
                      placeholder="Title tag shown in search engine tabs"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1.5">SEO Description Tag</label>
                    <textarea
                      name="description"
                      value={formData.seo.description}
                      onChange={handleSeoChange}
                      rows="2"
                      placeholder="Summary snippet displayed in search result listings..."
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Action buttons */}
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
                  <span>{saveLoading ? 'Publishing...' : 'Save Blog Post'}</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
