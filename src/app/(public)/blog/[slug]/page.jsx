'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Clock, Tag, Calendar, User, ArrowLeft } from 'lucide-react';
import api from '@/utils/api';
import Link from 'next/link';
import { motion } from 'framer-motion';
import ScrollReveal from '@/components/shared/ScrollReveal';

export default function BlogDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug;

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!slug) return;

    const fetchBlog = async () => {
      try {
        const res = await api.get(`/blogs/${slug}`);
        setBlog(res.data.data);
      } catch (err) {
        console.error('Failed to load blog details:', err.message);
        setError('We could not retrieve this blog post.');
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <svg className="animate-spin h-8 w-8 text-brand-teal" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span className="text-slate-500 font-medium">Loading blog content...</span>
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-800">Article Not Found</h1>
        <p className="text-slate-500">{error || 'The requested article does not exist.'}</p>
        <div className="pt-4">
          <Link href="/blog" className="bg-brand-teal text-white px-6 py-2.5 rounded-xl font-semibold shadow-md inline-block">
            Back to Blogs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Back Button */}
      <Link href="/blog" className="inline-flex items-center text-slate-500 hover:text-brand-teal transition-colors text-sm font-semibold group premium-link">
        <ArrowLeft className="w-4 h-4 mr-1.5 transition-transform group-hover:-translate-x-1" />
        <span>All Articles</span>
      </Link>

      {/* Blog Article header */}
      <ScrollReveal y={20}>
        <article className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-10 shadow-sm space-y-8">
          
          <div className="space-y-4">
            {/* Tags */}
            <div className="flex items-center space-x-2">
              {blog.tags?.map((tag) => (
                <span key={tag} className="bg-teal-50 text-brand-teal text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 font-display leading-tight">
              {blog.title}
            </h1>

            {/* Author/Date Info */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 border-b border-slate-100 pb-6 pt-2">
              <div className="flex items-center space-x-1.5">
                <User className="w-4 h-4 text-slate-300" />
                <span className="font-semibold text-slate-700">{blog.author?.name || 'Dr. Rahul Kumar'}</span>
              </div>
              
              <div className="flex items-center space-x-1.5">
                <Calendar className="w-4 h-4 text-slate-300" />
                <span>
                  {blog.publishedAt
                    ? new Date(blog.publishedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
                    : 'Published recently'
                  }
                </span>
              </div>
            </div>
          </div>

          {/* Blog content */}
          <div className="prose max-w-none text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            {blog.content.split('\n\n').map((para, index) => {
              if (para.startsWith('###')) {
                return (
                  <h3 key={index} className="text-xl font-bold text-slate-900 font-display pt-4">
                    {para.replace('###', '').trim()}
                  </h3>
                );
              }
              if (para.startsWith('##')) {
                return (
                  <h2 key={index} className="text-2xl font-bold text-slate-900 font-display pt-6 border-b border-slate-100 pb-2">
                    {para.replace('##', '').trim()}
                  </h2>
                );
              }
              if (para.startsWith('-')) {
                return (
                  <ul key={index} className="list-disc pl-5 space-y-2">
                    {para.split('\n').map((item, i) => (
                      <li key={i}>{item.replace('-', '').trim()}</li>
                    ))}
                  </ul>
                );
              }
              return <p key={index}>{para}</p>;
            })}
          </div>

        </article>
      </ScrollReveal>

      {/* Share / Read Alert */}
      <ScrollReveal delay={0.15}>
        <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 text-center text-xs text-slate-400">
          📢 **Medical Disclaimer:** The information published in this blog is for educational purposes only and should not serve as a substitute for professional clinical diagnosis.
        </div>
      </ScrollReveal>
      
    </div>
  );
}
