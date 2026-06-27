'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Clock, Tag } from 'lucide-react';
import api from '@/utils/api';
import { motion } from 'framer-motion';
import ScrollReveal from '@/components/shared/ScrollReveal';

export default function BlogListingPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await api.get('/blogs?status=Published');
        setBlogs(res.data.data);
      } catch (err) {
        console.error('Failed to load blogs:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const activeBlogs = blogs.length > 0 ? blogs : [
    {
      _id: 'b1',
      title: '5 Essential Tips for Healthy Teeth & Gums',
      slug: '5-tips-for-healthy-teeth-gums',
      summary: 'Discover basic oral hygiene rules to prevent tooth decay, bleeding gums, and bad breath. Tips straight from Dr. Rahul Kumar.',
      tags: ['Oral Health', 'Prevention'],
      publishedAt: '2026-06-20T00:00:00Z',
    },
    {
      _id: 'b2',
      title: 'Dental Implants vs Bridges: Which is Better?',
      slug: 'dental-implants-vs-bridges-better',
      summary: 'Learn the primary clinical differences, cost implications, and longevity comparison between implants and traditional bridges.',
      tags: ['Dental Implants', 'Restoration'],
      publishedAt: '2026-06-25T00:00:00Z',
    }
  ];

  return (
    <div className="py-12 space-y-16">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <ScrollReveal>
          <span className="text-xs font-bold tracking-widest text-brand-teal uppercase block">
            Oral Education
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 font-display">
            Dental Health & Care Blogs
          </h1>
          <p className="text-slate-500 max-w-xl mx-auto text-sm">
            Educate yourself on dental treatments, preventative oral hygiene habits, and expert guidelines from Dr. Rahul Kumar.
          </p>
        </ScrollReveal>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {activeBlogs.map((b, index) => (
            <ScrollReveal key={b._id} delay={index * 0.1} y={15}>
              <div
                className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-xl hover:border-brand-teal/20 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group h-full"
              >
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    {b.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="bg-teal-50 text-brand-teal text-[10px] font-bold px-2.5 py-1 rounded-full uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h2 className="text-2xl font-bold text-slate-900 font-display leading-tight transition-colors group-hover:text-brand-teal">
                    {b.title}
                  </h2>
                  
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {b.summary}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-50 flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center space-x-1.5">
                    <Clock className="w-4 h-4 text-slate-300" />
                    <span>
                      {b.publishedAt 
                        ? new Date(b.publishedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
                        : 'Recently published'
                      }
                    </span>
                  </div>
                  
                  <Link
                    href={`/blog/${b.slug}`}
                    className="text-sm font-bold text-brand-teal hover:text-brand-deep flex items-center space-x-1 premium-link"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>

              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
      
    </div>
  );
}
