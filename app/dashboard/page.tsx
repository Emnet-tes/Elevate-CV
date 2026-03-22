'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit2, Download, Trash2, FileText, ArrowLeft, Loader2 } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { createClient } from '@/lib/supabase';
import { getTemplateById } from '@/lib/templates/registry';
import { TemplateRenderer } from '@/components/templates/template-renderer';
import { useReactToPrint } from 'react-to-print';
import { useRef } from 'react';

interface SavedCV {
  id: string | number;
  title: string;
  template_id: number;
  updated_at: string;
}

export default function DashboardPage() {
  const [cvs, setCvs] = useState<SavedCV[]>([]);
  const [loading, setLoading] = useState(true);
  const [downloadingId, setDownloadingId] = useState<string | number | null>(null);
  const [cvToPrint, setCvToPrint] = useState<{ cv_data: any, template: any } | null>(null);
  
  const router = useRouter();
  const supabase = createClient();
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: cvToPrint?.cv_data?.personalInfo?.fullName ? `${cvToPrint.cv_data.personalInfo.fullName} - CV` : 'My CV',
    onAfterPrint: () => setDownloadingId(null),
  }) as unknown as () => void;

  useEffect(() => {
    fetchCVs();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchCVs = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      router.push('/login');
      return;
    }

    const { data, error } = await supabase
      .from('cvs')
      .select('id, title, template_id, updated_at')
      .eq('user_id', session.user.id)
      .order('updated_at', { ascending: false });

    if (data && !error) {
      setCvs(data as SavedCV[]);
    }
    setLoading(false);
  };

  const handleDelete = async (id: string | number) => {
    if (confirm('Are you sure you want to delete this CV?')) {
      const { error } = await supabase.from('cvs').delete().eq('id', id);
      if (!error) {
        setCvs(cvs.filter(cv => cv.id !== id));
      } else {
        alert('Failed to delete CV!');
      }
    }
  };

  const handleDownload = async (id: string | number) => {
    setDownloadingId(id);
    const { data, error } = await supabase
      .from('cvs')
      .select('cv_data, template_id')
      .eq('id', id)
      .single();

    if (data && !error) {
      setCvToPrint({
        cv_data: data.cv_data,
        template: getTemplateById(data.template_id)
      });
      setTimeout(() => {
        if (handlePrint) handlePrint();
      }, 500);
    } else {
      alert('Failed to load CV data for download!');
      setDownloadingId(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#030712]">
        <Loader2 className="w-8 h-8 animate-spin text-[#4dbdb8]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Link href="/templates" className="text-slate-500 hover:text-[#4dbdb8] transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div>
                <Link href="/">
                  <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 hover:text-[#4dbdb8]">
                    Elevate CV
                  </h1>
                </Link>
                <p className="text-slate-600 dark:text-slate-400 mt-1">Manage your CVs</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/templates">
                <Button variant="ghost" className="text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                  Templates
                </Button>
              </Link>
              <Link href="/templates">
                <Button className="bg-[#4dbdb8] hover:bg-[#153d62] text-white hidden sm:flex cursor-pointer shadow-md shadow-[#4dbdb8]/20 transition-all">
                  <Plus className="w-4 h-4 mr-2" />
                  Create New
                </Button>
              </Link>
              <Button onClick={async () => { await supabase.auth.signOut(); router.push('/login'); }} variant="outline" className="border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 hidden sm:flex cursor-pointer">
                Sign Out
              </Button>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {cvs.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 rounded-lg shadow p-12 text-center border border-slate-200 dark:border-slate-800">
            <FileText className="w-16 h-16 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              No CVs yet
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Create your first CV using one of our professional templates.
            </p>
            <Link href="/templates">
              <Button className="bg-[#4dbdb8] hover:bg-[#153d62] text-white shadow-md shadow-[#4dbdb8]/20 transition-all">
                Get Started
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cvs.map((cv) => (
              <div key={cv.id} className="bg-white dark:bg-white/[0.02] rounded-2xl shadow-sm hover:shadow-xl hover:shadow-[#4dbdb8]/10 hover:border-[#4dbdb8]/50 hover:scale-[1.02] active:scale-[0.98] transition-all overflow-hidden border border-slate-200 dark:border-white/10 group cursor-pointer">
                <div className="aspect-video bg-gradient-to-br from-[#4dbdb8] to-[#153d62] flex items-center justify-center relative overflow-hidden">
                  <FileText className="w-12 h-12 text-white opacity-40 group-hover:scale-110 group-hover:opacity-100 transition-all duration-500" />
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-white/20 backdrop-blur-md text-white border-none shadow-sm">{getTemplateById(cv.template_id)?.name || 'Generic'}</Badge>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-1">
                    {cv.title}
                  </h3>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Updated {new Date(cv.updated_at).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/builder?cv=${cv.id}`} className="flex-1">
                      <Button size="sm" variant="outline" className="w-full border-slate-200 dark:border-white/10 hover:bg-[#4dbdb8]/10 hover:text-[#4dbdb8] dark:hover:bg-white/5 transition-colors">
                        <Edit2 className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                    </Link>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="border-slate-200 dark:border-white/10 hover:bg-[#4dbdb8]/10 hover:text-[#4dbdb8] dark:hover:bg-white/5 transition-colors"
                      onClick={() => handleDownload(cv.id)}
                      disabled={downloadingId === cv.id}
                    >
                      {downloadingId === cv.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                    </Button>
                    <button
                      onClick={() => handleDelete(cv.id)}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Hidden Print Container */}
      <div className="hidden">
        <div ref={printRef} className="print:m-0 print:p-0">
          {cvToPrint && cvToPrint.template && (
            <TemplateRenderer
              template={cvToPrint.template}
              data={cvToPrint.cv_data}
              preview={false}
            />
          )}
        </div>
      </div>
    </div>
  );
}
